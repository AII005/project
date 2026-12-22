// EVENTIFY search + student/free filters. Add or edit events in this array.
const events = [
 {title:"Live Music Concert",category:"Concert",date:"18 December 2026, 21:00",location:"Kyrenia, Cyprus",price:"550 TL",isFree:false,forStudents:false,image:"images/concert.jpg"},
 {title:"Cyprus Music Festival",category:"Festival",date:"20 December 2026, 19:00",location:"Nicosia, Cyprus",price:"750 TL",isFree:false,forStudents:false,image:"images/festival.jpg"},
 {title:"Theatre Night",category:"Theatre",date:"22 December 2026, 20:00",location:"Kyrenia, Cyprus",price:"400 TL",isFree:false,forStudents:false,image:"images/theatre.jpg"},
 {title:"University Hackathon",category:"Hackathon",date:"24 December 2026, 09:00",location:"Famagusta, Cyprus",price:"Free",isFree:true,forStudents:true,image:"images/hackathon.jpg"},
 {title:"Comedy Night",category:"Stand Up",date:"26 December 2026, 21:00",location:"Kyrenia, Cyprus",price:"350 TL",isFree:false,forStudents:false,image:"images/standup.jpg"},
 {title:"Technology Conference",category:"Conference",date:"28 December 2026, 10:00",location:"Nicosia, Cyprus",price:"Free",isFree:true,forStudents:true,image:"images/conference.jpg"}
];

const params = new URLSearchParams(location.search);
const input = document.getElementById("resultsSearchInput");
const heading = document.getElementById("resultsHeading");
const count = document.getElementById("resultsCount");
const grid = document.getElementById("searchResultsGrid");
const emptyMessage = document.getElementById("emptySearchMessage");
const studentOnly = document.getElementById("studentOnly");
const freeOnly = document.getElementById("freeOnly");
input.value = params.get("q") || "";

function displaySearchResults() {
 const query = input.value.trim().toLowerCase();
 const found = events.filter(event => {
  const text = [event.title,event.category,event.date,event.location,event.price].join(" ").toLowerCase();
  return (!query || text.includes(query)) &&
         (!studentOnly.checked || event.forStudents) &&
         (!freeOnly.checked || event.isFree);
 });

 heading.textContent = query ? 'Results for "' + input.value.trim() + '"' : "All Events";
 count.textContent = found.length + (found.length === 1 ? " event found" : " events found");
 grid.innerHTML = "";

 found.forEach(event => {
  const card = document.createElement("article");
  card.className = "search-result-card";
  const img = document.createElement("img");
  img.src = event.image; img.alt = event.title;
  const info = document.createElement("div"); info.className = "search-result-info";
  const category = document.createElement("span"); category.className = "search-result-category";
  category.textContent = event.category.toUpperCase();
  const title = document.createElement("h3"); title.textContent = event.title;
  const date = document.createElement("p"); date.textContent = "📅 " + event.date;
  const place = document.createElement("p"); place.textContent = "📍 " + event.location;
  const tags = document.createElement("div"); tags.className = "event-tags";
  if (event.forStudents) { const tag = document.createElement("span"); tag.className = "event-tag student-tag"; tag.textContent = "For students"; tags.appendChild(tag); }
  if (event.isFree) { const tag = document.createElement("span"); tag.className = "event-tag free-tag"; tag.textContent = "Free"; tags.appendChild(tag); }
  const bottom = document.createElement("div"); bottom.className = "search-result-bottom";
  const price = document.createElement("strong"); price.textContent = event.price;
  const link = document.createElement("a"); link.href = "events.html"; link.textContent = "View Events";
  bottom.append(price,link); info.append(category,title,date,place,tags,bottom); card.append(img,info); grid.appendChild(card);
 });
 emptyMessage.hidden = found.length !== 0;
}

document.getElementById("resultsSearchForm").addEventListener("submit", event => {
 event.preventDefault();
 const url = new URL(location.href);
 if (input.value.trim()) url.searchParams.set("q",input.value.trim());
 else url.searchParams.delete("q");
 history.pushState({}, "", url);
 displaySearchResults();
});
input.addEventListener("input", displaySearchResults);
studentOnly.addEventListener("change", displaySearchResults);
freeOnly.addEventListener("change", displaySearchResults);
window.addEventListener("popstate", () => { input.value = new URLSearchParams(location.search).get("q") || ""; displaySearchResults(); });
displaySearchResults();

// EVENTIFY
// Read the selected event information from the URL and show it on this page.

document.addEventListener("DOMContentLoaded", function () {

    const eventData = new URLSearchParams(window.location.search);

    const title = eventData.get("title");
    const category = eventData.get("category");
    const image = eventData.get("image");
    const date = eventData.get("date");
    const location = eventData.get("location");
    const price = eventData.get("price");
    const status = eventData.get("status");


    // Display the selected event information.
    document.getElementById("eventTitle").textContent = title || "Event Details";
    document.getElementById("eventCategory").textContent = category || "";
    document.getElementById("eventDate").textContent = date || "Not specified";
    document.getElementById("eventLocation").textContent = location || "Not specified";
    document.getElementById("eventPrice").textContent = price || "Not specified";


    // Display the correct Free or Paid badge.
    const statusBadge = document.getElementById("eventStatus");
    statusBadge.textContent = status || "Event";
    statusBadge.classList.add(
        status === "Free" ? "text-bg-success" : "text-bg-primary"
    );


    // Display the same image used on the event card.
    const eventImage = document.getElementById("eventImage");
    eventImage.src = image || "";
    eventImage.alt = title || "Event image";

});

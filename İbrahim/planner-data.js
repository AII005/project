// EVENTIFY - İbrahim: shared event list and helpers for the planning pages
// (Calendar, Upcoming Events, My Planner, Reviews & Feedback).
// The first six events are the same as Hüseyin_Koç/event-data.js.

window.EVENTIFY_EVENTS = [
    {id:1,title:"Live Music Concert",category:"concert",categoryLabel:"CONCERT",date:"2026-12-18T21:00",location:"Kyrenia, Cyprus",price:550,isFree:false,forStudents:false,image:"images/concert.jpg"},
    {id:2,title:"Cyprus Music Festival",category:"festival",categoryLabel:"FESTIVAL",date:"2026-12-20T19:00",location:"Nicosia, Cyprus",price:750,isFree:false,forStudents:false,image:"images/festival.jpg"},
    {id:3,title:"Theatre Night",category:"theatre",categoryLabel:"THEATRE",date:"2026-12-22T20:00",location:"Kyrenia, Cyprus",price:400,isFree:false,forStudents:false,image:"images/theatre.jpg"},
    {id:4,title:"University Hackathon",category:"hackathon",categoryLabel:"HACKATHON",date:"2026-12-24T09:00",location:"Famagusta, Cyprus",price:0,isFree:true,forStudents:true,image:"images/hackathon.jpg"},
    {id:5,title:"Comedy Night",category:"standup",categoryLabel:"STAND UP",date:"2026-12-26T21:00",location:"Kyrenia, Cyprus",price:350,isFree:false,forStudents:false,image:"images/standup.jpg"},
    {id:6,title:"Technology Conference",category:"conference",categoryLabel:"CONFERENCE",date:"2026-12-28T10:00",location:"Nicosia, Cyprus",price:0,isFree:true,forStudents:true,image:"images/conference.jpg"},
    {id:7,title:"New Year's Eve Party",category:"festival",categoryLabel:"FESTIVAL",date:"2026-12-31T22:00",location:"Kyrenia, Cyprus",price:900,isFree:false,forStudents:false,image:"images/festival.jpg"},
    {id:8,title:"Jazz Evening",category:"concert",categoryLabel:"CONCERT",date:"2027-01-09T20:30",location:"Nicosia, Cyprus",price:300,isFree:false,forStudents:true,image:"images/concert.jpg"},
    {id:9,title:"Student Stand Up Open Mic",category:"standup",categoryLabel:"STAND UP",date:"2027-01-15T19:30",location:"Famagusta, Cyprus",price:0,isFree:true,forStudents:true,image:"images/standup.jpg"},
    {id:10,title:"AI & Startups Summit",category:"conference",categoryLabel:"CONFERENCE",date:"2027-01-22T10:00",location:"Nicosia, Cyprus",price:250,isFree:false,forStudents:true,image:"images/conference.jpg"},
    {id:11,title:"Classic Theatre: Hamlet",category:"theatre",categoryLabel:"THEATRE",date:"2027-02-05T20:00",location:"Kyrenia, Cyprus",price:450,isFree:false,forStudents:false,image:"images/theatre.jpg"},
    {id:12,title:"Game Dev Hackathon",category:"hackathon",categoryLabel:"HACKATHON",date:"2027-02-13T09:00",location:"Lefke, Cyprus",price:0,isFree:true,forStudents:true,image:"images/hackathon.jpg"},
    {id:13,title:"Autumn Food Festival",category:"festival",categoryLabel:"FESTIVAL",date:"2026-11-28T12:00",location:"Famagusta, Cyprus",price:0,isFree:true,forStudents:false,image:"images/festival.jpg"},
    {id:14,title:"Startup Pitch Night",category:"conference",categoryLabel:"CONFERENCE",date:"2026-12-05T18:30",location:"Nicosia, Cyprus",price:150,isFree:false,forStudents:true,image:"images/conference.jpg"}
];

window.Eventify = (function () {
    const PLANNER_KEY = "eventify-planner";
    const MONTHS = ["January","February","March","April","May","June","July",
        "August","September","October","November","December"];

    function getEvent(id) {
        return window.EVENTIFY_EVENTS.find(event => event.id === Number(id));
    }

    function eventDate(event) {
        return new Date(event.date);
    }

    function formatDate(value) {
        const d = value instanceof Date ? value : new Date(value);
        const time = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
        return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + ", " + time;
    }

    function formatPrice(event) {
        return event.isFree ? "Free" : event.price.toLocaleString("en-US") + " TL";
    }

    function sameDay(a, b) {
        return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }

    // ---- Planner storage (saved in the browser with localStorage) ----
    function loadPlanner() {
        try {
            return JSON.parse(localStorage.getItem(PLANNER_KEY)) || [];
        } catch (error) {
            return [];
        }
    }

    function savePlanner(items) {
        localStorage.setItem(PLANNER_KEY, JSON.stringify(items));
    }

    function isPlanned(eventId) {
        return loadPlanner().some(item => item.eventId === eventId);
    }

    function togglePlanned(eventId) {
        let items = loadPlanner();
        if (items.some(item => item.eventId === eventId)) {
            items = items.filter(item => item.eventId !== eventId);
            savePlanner(items);
            return false;
        }
        items.push({key: "e" + eventId, eventId: eventId, done: false, note: ""});
        savePlanner(items);
        return true;
    }

    // ---- Line icons (inline SVG, coloured with CSS) ----
    const ICONS = {
        calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
        clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
        tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
        check: '<polyline points="20 6 9 17 4 12"/>',
        plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
        cap: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
        download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
        trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/>',
        star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'
    };

    function iconHtml(name, filled) {
        return '<svg viewBox="0 0 24 24" fill="' + (filled ? "currentColor" : "none") +
            '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' +
            ' aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>';
    }

    function icon(name, filled) {
        const span = document.createElement("span");
        span.className = "icon";
        span.innerHTML = iconHtml(name, filled);
        return span;
    }

    // A line of text with an icon in front, e.g. date or location.
    function infoLine(iconName, text, tagName) {
        const line = document.createElement(tagName || "p");
        line.className = "info-line";
        const label = document.createElement("span");
        label.textContent = text;
        line.append(icon(iconName), label);
        return line;
    }

    // Five stars, filled up to the (rounded) rating.
    function starRow(rating) {
        const row = document.createElement("span");
        row.className = "stars";
        row.setAttribute("role", "img");
        row.setAttribute("aria-label", rating.toFixed(1) + " out of 5 stars");
        const full = Math.round(rating);
        for (let i = 1; i <= 5; i++) {
            const star = icon("star", i <= full);
            if (i > full) star.classList.add("star-empty");
            row.appendChild(star);
        }
        return row;
    }

    // Fill static <span data-icon="..."> placeholders written in the HTML.
    document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll("[data-icon]").forEach(element => {
            element.classList.add("icon");
            element.innerHTML = iconHtml(element.dataset.icon, element.hasAttribute("data-filled"));
        });
    });

    function makeTag(label, className) {
        const tag = document.createElement("span");
        tag.className = "event-tag " + className;
        tag.textContent = label;
        return tag;
    }

    function tagsFor(event) {
        const tags = document.createElement("div");
        tags.className = "event-tags";
        if (event.forStudents) tags.appendChild(makeTag("For Students", "student-tag"));
        if (event.isFree) tags.appendChild(makeTag("Free", "free-tag"));
        if (isPlanned(event.id)) tags.appendChild(makeTag("In My Planner", "saved-tag"));
        return tags;
    }

    // A button that adds or removes an event from My Planner.
    function planButton(event, onChange) {
        const button = document.createElement("button");
        button.type = "button";
        function refresh() {
            const planned = isPlanned(event.id);
            button.className = (planned ? "outline-button" : "pink-button") + " small-button";
            button.replaceChildren(icon(planned ? "check" : "plus"),
                document.createTextNode(planned ? "In Planner" : "Add to Planner"));
        }
        button.addEventListener("click", function () {
            const added = togglePlanned(event.id);
            showToast(added ? "Added to My Planner" : "Removed from My Planner");
            refresh();
            if (onChange) onChange();
        });
        refresh();
        return button;
    }

    let toastTimer;
    function showToast(message) {
        let toast = document.querySelector(".toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.className = "toast";
            toast.setAttribute("role", "status");
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    return {MONTHS, getEvent, eventDate, formatDate, formatPrice, sameDay,
        loadPlanner, savePlanner, isPlanned, togglePlanned, tagsFor, planButton, showToast,
        icon, infoLine, starRow};
})();

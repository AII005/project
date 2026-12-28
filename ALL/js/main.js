// EVENTIFY - Shared helpers and site-wide behaviour.
// Load order on every page: event-data.js -> main.js -> the page's own script.
// All helpers live inside window.Eventify, so pages cannot overwrite each other.

window.Eventify = (function () {
    const PLANNER_KEY = "eventify-planner";
    const TICKETS_KEY = "eventify-tickets";
    const ACCOUNT_KEY = "eventify-account";
    const FAVORITES_KEY = "eventify-favorites";
    const SESSION_KEY = "eventify-session";
    const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
        "August", "September", "October", "November", "December"];

    // Every spelling of a city, so "Girne" and "Kyrenia" give the same results.
    const LOCATIONS = {
        lefkosha: ["nicosia", "lefkosha", "lefkosa"],
        girne: ["kyrenia", "girne"],
        magusa: ["famagusta", "magusa"],
        iskele: ["iskele", "trikomo"],
        guzelyurt: ["guzelyurt", "morphou"],
        lefke: ["lefke", "lefka"]
    };

    // ---- Browser storage (localStorage) ----
    function readStorage(key, fallback) {
        try {
            const value = JSON.parse(localStorage.getItem(key));
            return value === null ? fallback : value;
        } catch (error) {
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            showToast("Your browser did not allow saving this.");
            return false;
        }
    }

    function readList(key) {
        const list = readStorage(key, []);
        return Array.isArray(list) ? list : [];
    }

    // ---- Event helpers ----
    function getEvent(id) {
        return window.EVENTIFY_EVENTS.find(event => event.id === Number(id));
    }

    function eventDate(event) {
        return new Date(event.date);
    }

    // An event without an announced time counts as past only after its day ends.
    function isPast(event) {
        const start = eventDate(event);
        if (event.timeTba) start.setHours(23, 59, 59);
        return start <= new Date();
    }

    // Upcoming events first (nearest date on top), then past events.
    function sortForListing(events) {
        return events.slice().sort((a, b) => {
            const pastDifference = Number(isPast(a)) - Number(isPast(b));
            return pastDifference || eventDate(a) - eventDate(b);
        });
    }

    function detailsUrl(event) {
        return "event-details.html?id=" + event.id;
    }

    // Paid events use server-side Stripe Checkout; individual Payment Links are not required.
    function hasStripePaymentLink(event) {
        return Number(event && event.price) > 0 && !event.isFree;
    }

    // Lower-case text without Turkish accents, e.g. "Lefkoşa" -> "lefkosa".
    function normalizeText(value) {
        return String(value || "").replace(/İ/g, "I").toLowerCase()
            .replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    }

    function locationMatches(eventLocation, selectedLocation) {
        if (!selectedLocation) return true;
        const names = LOCATIONS[selectedLocation] || [normalizeText(selectedLocation)];
        const place = normalizeText(eventLocation);
        return names.some(name => place.includes(name));
    }

    // Everything a visitor can search for, including the Turkish city names.
    function matchesSearch(event, query) {
        const cityNames = Object.keys(LOCATIONS)
            .filter(key => locationMatches(event.location, key))
            .map(key => LOCATIONS[key].join(" "));
        const searchable = normalizeText([event.title, event.categoryLabel, event.category,
            formatEventDate(event), event.location, formatPrice(event)].concat(cityNames).join(" "));
        return searchable.includes(normalizeText(query));
    }

    // ---- Text formatting ----
    function formatDate(value) {
        const d = value instanceof Date ? value : new Date(value);
        const time = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
        return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() + ", " + time;
    }

    function formatTime(event) {
        return event.timeTba ? "Time to be announced" : formatDate(event.date).split(", ")[1];
    }

    function formatEventDate(event) {
        return formatDate(event.date).split(", ")[0] + (event.timeTba ? "" : ", " + formatTime(event));
    }

    function formatMoney(amount) {
        return amount.toLocaleString("en-US") + " TL";
    }

    function formatPrice(event) {
        if (event.price === null) return "Price to be announced";
        return event.isFree ? "Free" : formatMoney(event.price);
    }

    function sameDay(a, b) {
        return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }

    // ---- My Planner ----
    function loadPlanner() {
        return readList(PLANNER_KEY);
    }

    function savePlanner(items) {
        return writeStorage(PLANNER_KEY, items);
    }

    function isPlanned(eventId) {
        return loadPlanner().some(item => item.eventId === eventId);
    }

    function togglePlanned(eventId) {
        const items = loadPlanner();
        if (items.some(item => item.eventId === eventId)) {
            savePlanner(items.filter(item => item.eventId !== eventId));
            return false;
        }
        items.push({key: "e" + eventId, eventId: eventId, done: false, note: ""});
        return savePlanner(items);
    }


    // ---- Favorites (shared by every event card and My Profile) ----
    function loadFavorites() { return readList(FAVORITES_KEY).map(Number); }
    function isFavorite(eventId) { return loadFavorites().includes(Number(eventId)); }
    function toggleFavorite(eventId) {
        const ids = loadFavorites();
        const id = Number(eventId);
        const next = ids.includes(id) ? ids.filter(item => item !== id) : ids.concat(id);
        writeStorage(FAVORITES_KEY, next);
        return next.includes(id);
    }

    // ---- Demo ticket reservations (no real payment) ----
    function loadTickets() {
        return readList(TICKETS_KEY);
    }

    function addTicket(ticket) {
        return writeStorage(TICKETS_KEY, loadTickets().concat(ticket));
    }

    // ---- Demo account (frontend only: passwords are never checked or stored) ----
    function getAccount() {
        return readStorage(ACCOUNT_KEY, null);
    }

    function saveAccount(account) {
        return writeStorage(ACCOUNT_KEY, account);
    }

    function isLoggedIn() {
        return readStorage(SESSION_KEY, false) === true;
    }

    function setLoggedIn(value) {
        return writeStorage(SESSION_KEY, value);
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
    function fillStaticIcons() {
        document.querySelectorAll("[data-icon]").forEach(element => {
            element.classList.add("icon");
            element.innerHTML = iconHtml(element.dataset.icon, element.hasAttribute("data-filled"));
        });
    }

    // ---- Shared page elements ----
    // Event image. If the file is missing, the category image is shown instead.
    function eventImage(event, useDetailImage) {
        const img = document.createElement("img");
        img.alt = event.title;
        setEventImage(img, event, useDetailImage);
        return img;
    }

    function setEventImage(img, event, useDetailImage) {
        const categoryImage = "images/" + event.category + ".jpg";

        // Category images have their title at the bottom, so CSS keeps that part visible.
        function show(source) {
            img.src = source;
            img.classList.toggle("category-image", source === categoryImage);
        }

        img.onerror = function () {
            img.onerror = null;
            show(categoryImage);
        };
        show((useDetailImage && event.detailImage) || event.image);
    }

    function makeTag(label, className) {
        const tag = document.createElement("span");
        tag.className = "event-tag " + className;
        tag.textContent = label;
        return tag;
    }

    function tagsFor(event) {
        const tags = document.createElement("div");
        tags.className = "event-tags";
        if (event.forStudents) tags.appendChild(makeTag(event.category === "university" ? "University Event" : (event.isFree ? "Free for Students" : "For Students"), "student-tag"));
        if (event.isFree) tags.appendChild(makeTag("Free", "free-tag"));
        if (isPlanned(event.id)) tags.appendChild(makeTag("In My Planner", "saved-tag"));
        if (isPast(event)) tags.appendChild(makeTag("Past Event", "past-tag"));
        return tags;
    }

    // The one event card used on Events, Search and all category pages.
    function eventCard(event) {
        const card = document.createElement("article");
        card.className = "event-card";
        card.dataset.id = event.id;

        const info = document.createElement("div");
        info.className = "event-info";

        const category = document.createElement("span");
        category.className = "event-category";
        category.textContent = event.categoryLabel;

        const favorite = document.createElement("button");
        favorite.type = "button";
        favorite.className = "favorite-toggle" + (isFavorite(event.id) ? " is-favorite" : "");
        favorite.setAttribute("aria-label", (isFavorite(event.id) ? "Remove from" : "Add to") + " favorites: " + event.title);
        favorite.setAttribute("aria-pressed", String(isFavorite(event.id)));
        favorite.textContent = isFavorite(event.id) ? "♥" : "♡";
        favorite.addEventListener("click", function () {
            const active = toggleFavorite(event.id);
            favorite.classList.toggle("is-favorite", active);
            favorite.setAttribute("aria-pressed", String(active));
            favorite.setAttribute("aria-label", (active ? "Remove from" : "Add to") + " favorites: " + event.title);
            favorite.textContent = active ? "♥" : "♡";
            showToast(active ? "Added to My Favorites" : "Removed from My Favorites");
        });

        const title = document.createElement("h3");
        title.textContent = event.title;

        const bottom = document.createElement("div");
        bottom.className = "event-bottom";
        const price = document.createElement("strong");
        price.textContent = formatPrice(event);
        const link = document.createElement("a");
        const canBuy = Number(event.price) > 0 && !event.isFree;
        // Paid upcoming events lead to the detail page's Stripe checkout action.
        link.href = detailsUrl(event);
        link.textContent = canBuy ? "Buy Ticket" : "Event Details";
        link.setAttribute("aria-label", link.textContent + ": " + event.title);
        bottom.append(price, link);

        info.append(category, title, infoLine("calendar", formatEventDate(event)),
            infoLine("pin", event.location), tagsFor(event), bottom);
        const imageWrap = document.createElement("div");
        imageWrap.className = "event-image-wrap";
        imageWrap.append(eventImage(event), favorite);
        card.append(imageWrap, info);
        return card;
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
            const wasPlanned = isPlanned(event.id);
            const added = togglePlanned(event.id);
            if (added) showToast("Added to My Planner");
            else if (wasPlanned) showToast("Removed from My Planner");
            refresh();
            if (onChange) onChange();
        });
        refresh();
        return button;
    }

    let toastTimer;
    function showToast(message) {
        let toast = document.querySelector(".site-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.className = "site-toast";
            toast.setAttribute("role", "status");
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    // ---- Navigation bar ----
    function setUpNavigation() {
        const header = document.querySelector(".site-header");
        if (!header) return;
        const menuButton = header.querySelector(".menu-button");
        const groups = Array.from(header.querySelectorAll(".nav-group"));

        // Mark the link of the current page (and the menu that contains it).
        const currentPage = window.location.pathname.split("/").pop() || "homepage.html";
        header.querySelectorAll("nav a").forEach(link => {
            if (link.getAttribute("href") !== currentPage) return;
            link.classList.add("current-page");
            link.setAttribute("aria-current", "page");
            const group = link.closest(".nav-group");
            if (group) group.querySelector(".nav-toggle").classList.add("current-page");
        });

        function closeGroups(except) {
            groups.forEach(group => {
                if (group === except) return;
                group.classList.remove("open");
                group.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
            });
        }

        groups.forEach(group => {
            const toggle = group.querySelector(".nav-toggle");
            toggle.addEventListener("click", function () {
                closeGroups(group);
                const open = group.classList.toggle("open");
                toggle.setAttribute("aria-expanded", String(open));
            });
        });

        // Open or close the whole menu on tablet and mobile.
        menuButton.addEventListener("click", function () {
            const open = header.classList.toggle("menu-open");
            menuButton.setAttribute("aria-expanded", String(open));
        });

        document.addEventListener("click", function (e) {
            if (!e.target.closest(".nav-group")) closeGroups();
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeGroups();
        });
    }

    // Show Login/Register to guests and My Profile/Log Out to demo users.
    function setUpUserMenu() {
        document.querySelectorAll("[data-guest]").forEach(link => { link.hidden = isLoggedIn(); });
        document.querySelectorAll("[data-member]").forEach(link => { link.hidden = !isLoggedIn(); });
        document.querySelectorAll("[data-logout]").forEach(link => {
            link.addEventListener("click", () => setLoggedIn(false));
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        fillStaticIcons();
        setUpNavigation();
        setUpUserMenu();
    });

    return {
        MONTHS, readStorage, writeStorage,
        getEvent, eventDate, isPast, sortForListing, detailsUrl, hasStripePaymentLink,
        normalizeText, locationMatches, matchesSearch,
        formatDate, formatTime, formatEventDate, formatMoney, formatPrice, sameDay,
        loadPlanner, savePlanner, isPlanned, togglePlanned,
        loadTickets, addTicket, getAccount, saveAccount, isLoggedIn, setLoggedIn,
        loadFavorites, isFavorite, toggleFavorite,
        icon, infoLine, starRow, eventImage, setEventImage, tagsFor, eventCard, planButton, showToast
    };
})();

// EVENTIFY - Shared search and filter system for Events and Search pages.
document.addEventListener("DOMContentLoaded", function () {
    const allEvents = window.EVENTIFY_EVENTS || [];
    const isEventsPage = Boolean(document.getElementById("eventGrid"));
    const grid = document.getElementById(isEventsPage ? "eventGrid" : "searchResultsGrid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const queryInput = document.getElementById(isEventsPage ? "eventSearch" : "resultsSearchInput");
    const locationInput = document.getElementById(isEventsPage ? "locationSearch" : "resultsLocationInput");
    const count = document.getElementById(isEventsPage ? "eventCount" : "resultsCount");
    const empty = document.getElementById(isEventsPage ? "noResults" : "emptySearchMessage");
    const categorySelect = document.getElementById("categoryOnly");
    const studentCheckbox = document.getElementById("studentOnly");
    const freeCheckbox = document.getElementById("freeOnly");
    const filterButtons = Array.from(document.querySelectorAll(".filter-button"));

    const aliases = {"concerts":"concert","festivals":"festival","conferences":"conference",
        "hackathons":"hackathon","stand-up":"standup","theater":"theatre"};
    function canonical(value) {
        const key = (value || "all").toLowerCase().trim().replace(/[\s_]+/g, "-");
        return aliases[key] || key;
    }

    let selectedCategory = canonical(params.get("category") || "all");
    let freeOnly = params.get("free") === "1";
    let studentsOnly = params.get("students") === "1";

    if (queryInput) queryInput.value = params.get("q") || "";
    if (locationInput) locationInput.value = params.get("location") || "";
    if (categorySelect) categorySelect.value = selectedCategory;
    if (studentCheckbox) studentCheckbox.checked = studentsOnly;
    if (freeCheckbox) freeCheckbox.checked = freeOnly;

    function makeTag(label, className) {
        const tag = document.createElement("span");
        tag.className = "event-tag " + className;
        tag.textContent = label;
        return tag;
    }

    function createEventCard(event) {
        const card = document.createElement("article");
        card.className = isEventsPage ? "event-card" : "search-result-card";
        card.dataset.category = event.category;
        card.dataset.free = String(event.isFree);
        card.dataset.students = String(event.forStudents);

        const img = document.createElement("img");
        img.src = event.image;
        img.alt = event.title;

        const info = document.createElement("div");
        info.className = isEventsPage ? "event-info" : "search-result-info";

        const category = document.createElement("span");
        category.className = isEventsPage ? "event-category" : "search-result-category";
        category.textContent = event.categoryLabel;

        const title = document.createElement("h3");
        title.textContent = event.title;

        const date = document.createElement("p");
        date.textContent = "📅 " + event.date;

        const place = document.createElement("p");
        place.textContent = "📍 " + event.location;

        const tags = document.createElement("div");
        tags.className = "event-tags";
        if (event.forStudents) tags.appendChild(makeTag("For Students", "student-tag"));
        if (event.isFree) tags.appendChild(makeTag("Free", "free-tag"));

        const bottom = document.createElement("div");
        bottom.className = isEventsPage ? "event-bottom" : "search-result-bottom";
        const price = document.createElement("strong");
        price.textContent = event.price;
        const link = document.createElement("a");
        link.href = "events.html";
        link.textContent = event.isFree ? "Event Details" : "Buy Ticket";

        bottom.append(price, link);
        info.append(category, title, date, place, tags, bottom);
        card.append(img, info);
        return card;
    }

    function updateUrl() {
        const url = new URL(window.location.href);
        ["q", "location", "category", "free", "students"].forEach(key => url.searchParams.delete(key));
        const q = queryInput ? queryInput.value.trim() : "";
        const location = locationInput ? locationInput.value.trim() : "";
        if (q) url.searchParams.set("q", q);
        if (location) url.searchParams.set("location", location);
        if (selectedCategory !== "all") url.searchParams.set("category", selectedCategory);
        if (freeOnly) url.searchParams.set("free", "1");
        if (studentsOnly) url.searchParams.set("students", "1");
        history.replaceState({}, "", url);
    }

    function locationMatches(eventLocation, selectedLocation) {
        if (!selectedLocation) return true;
        const aliases = {
            lefkosha: ["nicosia", "lefkosha", "lefkoşa"],
            girne: ["kyrenia", "girne"],
            magusa: ["famagusta", "magusa", "mağusa"],
            iskele: ["iskele", "trikomo"],
            guzelyurt: ["guzelyurt", "güzelyurt", "morphou"],
            lefke: ["lefke", "lefka"]
        };
        const names = aliases[selectedLocation] || [selectedLocation];
        const normalizedEventLocation = eventLocation.toLocaleLowerCase("tr-TR");
        return names.some(name => normalizedEventLocation.includes(name));
    }

    function applyFilters() {
        const q = queryInput ? queryInput.value.trim().toLowerCase() : "";
        const location = locationInput ? locationInput.value.trim().toLowerCase() : "";
        const filtered = allEvents.filter(event => {
            const searchable = [event.title, event.categoryLabel, event.category, event.date,
                event.location, event.price].join(" ").toLowerCase();
            return (!q || searchable.includes(q)) &&
                locationMatches(event.location, location) &&
                (selectedCategory === "all" || event.category === selectedCategory) &&
                (!freeOnly || event.isFree) &&
                (!studentsOnly || event.forStudents);
        });

        grid.innerHTML = "";
        filtered.forEach(event => grid.appendChild(createEventCard(event)));

        if (count) count.textContent = filtered.length +
            (filtered.length === 1 ? " event found" : " events found");
        if (empty) empty.hidden = filtered.length !== 0;

        filterButtons.forEach(button => {
            const filter = canonical(button.dataset.filter);
            const active = ["free", "students"].includes(filter)
                ? (filter === "free" ? freeOnly : studentsOnly)
                : (filter === selectedCategory);
            button.classList.toggle("active", active);
        });
        updateUrl();
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            const filter = canonical(button.dataset.filter);
            if (filter === "free") freeOnly = !freeOnly;
            else if (filter === "students") studentsOnly = !studentsOnly;
            else selectedCategory = filter;
            applyFilters();
        });
    });

    if (queryInput) queryInput.addEventListener("input", applyFilters);
    if (locationInput) {
        locationInput.addEventListener("input", applyFilters);
        locationInput.addEventListener("change", applyFilters);
    }
    if (categorySelect) categorySelect.addEventListener("change", function () {
        selectedCategory = canonical(categorySelect.value);
        applyFilters();
    });
    if (studentCheckbox) studentCheckbox.addEventListener("change", function () {
        studentsOnly = studentCheckbox.checked;
        applyFilters();
    });
    if (freeCheckbox) freeCheckbox.addEventListener("change", function () {
        freeOnly = freeCheckbox.checked;
        applyFilters();
    });

    const clearSearch = document.getElementById("clearSearch");
    const clearLocation = document.getElementById("clearLocation");
    if (clearSearch && queryInput) clearSearch.addEventListener("click", function () {
        queryInput.value = ""; applyFilters(); queryInput.focus();
    });
    if (clearLocation && locationInput) clearLocation.addEventListener("click", function () {
        locationInput.value = ""; applyFilters(); locationInput.focus();
    });

    const form = document.getElementById("resultsSearchForm");
    if (form) form.addEventListener("submit", function (event) {
        event.preventDefault();
        applyFilters();
    });

    window.addEventListener("popstate", function () {
        const current = new URLSearchParams(window.location.search);
        if (queryInput) queryInput.value = current.get("q") || "";
        if (locationInput) locationInput.value = current.get("location") || "";
        selectedCategory = canonical(current.get("category") || "all");
        freeOnly = current.get("free") === "1";
        studentsOnly = current.get("students") === "1";
        if (categorySelect) categorySelect.value = selectedCategory;
        if (studentCheckbox) studentCheckbox.checked = studentsOnly;
        if (freeCheckbox) freeCheckbox.checked = freeOnly;
        applyFilters();
    });

    applyFilters();
});

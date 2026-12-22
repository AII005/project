// EVENTIFY - Search and filter system for the All Events and Search Events pages (Gökay).
// The filters are kept in the URL, e.g. events.html?category=concert&free=1
(function () {
    const isEventsPage = Boolean(document.getElementById("eventGrid"));
    const grid = document.getElementById(isEventsPage ? "eventGrid" : "searchResultsGrid");
    const queryInput = document.getElementById(isEventsPage ? "eventSearch" : "resultsSearchInput");
    const locationInput = document.getElementById(isEventsPage ? "locationSearch" : "resultsLocationInput");
    const count = document.getElementById(isEventsPage ? "eventCount" : "resultsCount");
    const empty = document.getElementById(isEventsPage ? "noResults" : "emptySearchMessage");
    const clearFiltersButton = document.getElementById("clearFilters");

    // These elements exist on only one of the two pages.
    const filterButtons = Array.from(document.querySelectorAll(".filter-button[data-filter]"));
    const clearSearchButton = document.getElementById("clearSearch");
    const categorySelect = document.getElementById("categoryOnly");
    const studentCheckbox = document.getElementById("studentOnly");
    const freeCheckbox = document.getElementById("freeOnly");
    const paidCheckbox = document.getElementById("paidOnly");
    const searchForm = document.getElementById("resultsSearchForm");
    const heading = document.getElementById("resultsHeading");

    const CATEGORY_ALIASES = {
        "concerts": "concert", "festivals": "festival", "conferences": "conference",
        "hackathons": "hackathon", "stand-up": "standup", "theater": "theatre"
    };

    let selectedCategory = "all";
    let freeOnly = false;
    let paidOnly = false;
    let studentsOnly = false;

    function canonical(value) {
        const key = (value || "all").toLowerCase().trim().replace(/[\s_]+/g, "-");
        return CATEGORY_ALIASES[key] || key;
    }

    function readUrl() {
        const params = new URLSearchParams(window.location.search);
        queryInput.value = params.get("q") || "";
        locationInput.value = params.get("location") || "";
        selectedCategory = canonical(params.get("category"));
        freeOnly = params.get("free") === "1";
        paidOnly = !freeOnly && params.get("paid") === "1";
        studentsOnly = params.get("students") === "1";
    }

    function updateUrl() {
        const params = new URLSearchParams();
        if (queryInput.value.trim()) params.set("q", queryInput.value.trim());
        if (locationInput.value) params.set("location", locationInput.value);
        if (selectedCategory !== "all") params.set("category", selectedCategory);
        if (freeOnly) params.set("free", "1");
        if (paidOnly) params.set("paid", "1");
        if (studentsOnly) params.set("students", "1");
        const query = params.toString();
        history.replaceState({}, "", window.location.pathname + (query ? "?" + query : ""));
    }

    // Make the buttons, checkboxes and select show the active filters.
    function updateControls() {
        filterButtons.forEach(button => {
            const filter = button.dataset.filter;
            const special = {free: freeOnly, paid: paidOnly, students: studentsOnly};
            const active = filter in special ? special[filter] : filter === selectedCategory;
            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
        if (categorySelect) categorySelect.value = selectedCategory;
        if (studentCheckbox) studentCheckbox.checked = studentsOnly;
        if (freeCheckbox) freeCheckbox.checked = freeOnly;
        if (paidCheckbox) paidCheckbox.checked = paidOnly;
    }

    function applyFilters() {
        const query = queryInput.value.trim();
        const filtered = window.EVENTIFY_EVENTS.filter(event =>
            (!query || Eventify.matchesSearch(event, query)) &&
            Eventify.locationMatches(event.location, locationInput.value) &&
            (selectedCategory === "all" || event.category === selectedCategory) &&
            (!freeOnly || event.isFree) &&
            (!paidOnly || event.price > 0) &&
            (!studentsOnly || event.forStudents));

        grid.replaceChildren(...Eventify.sortForListing(filtered).map(Eventify.eventCard));
        count.textContent = filtered.length + (filtered.length === 1 ? " event found" : " events found");
        empty.hidden = filtered.length !== 0;
        if (heading) heading.textContent = query ? 'Results for "' + query + '"' : "All Events";

        updateControls();
        updateUrl();
    }

    // An event cannot be free and paid, so one filter switches the other off.
    function setFree(value) {
        freeOnly = value;
        if (value) paidOnly = false;
    }

    function setPaid(value) {
        paidOnly = value;
        if (value) freeOnly = false;
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {
            const filter = button.dataset.filter;
            if (filter === "free") setFree(!freeOnly);
            else if (filter === "paid") setPaid(!paidOnly);
            else if (filter === "students") studentsOnly = !studentsOnly;
            else selectedCategory = filter;
            applyFilters();
        });
    });

    queryInput.addEventListener("input", applyFilters);
    locationInput.addEventListener("change", applyFilters);

    if (categorySelect) categorySelect.addEventListener("change", function () {
        selectedCategory = categorySelect.value;
        applyFilters();
    });
    if (studentCheckbox) studentCheckbox.addEventListener("change", function () {
        studentsOnly = studentCheckbox.checked;
        applyFilters();
    });
    if (freeCheckbox) freeCheckbox.addEventListener("change", function () {
        setFree(freeCheckbox.checked);
        applyFilters();
    });
    if (paidCheckbox) paidCheckbox.addEventListener("change", function () {
        setPaid(paidCheckbox.checked);
        applyFilters();
    });
    if (clearSearchButton) clearSearchButton.addEventListener("click", function () {
        queryInput.value = "";
        applyFilters();
        queryInput.focus();
    });
    if (searchForm) searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        applyFilters();
    });

    clearFiltersButton.addEventListener("click", function () {
        queryInput.value = "";
        locationInput.value = "";
        selectedCategory = "all";
        freeOnly = paidOnly = studentsOnly = false;
        applyFilters();
    });

    readUrl();
    applyFilters();
})();

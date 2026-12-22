// EVENTIFY - Conferences, Hackathons, Competitions and Student Events pages (Nehir).
// Works with the element ids of Nehir's HTML pages.
// <body data-category="..."> decides which events the page shows.
(function () {
    const CATEGORIES = {
        "conferences": event => event.category === "conference",
        "hackathons": event => event.category === "hackathon",
        "competitions": event => event.isCompetition === true,
        "student-events": event => event.forStudents
    };
    const SORTERS = {
        "date-asc": (a, b) => Eventify.eventDate(a) - Eventify.eventDate(b),
        "date-desc": (a, b) => Eventify.eventDate(b) - Eventify.eventDate(a),
        "title": (a, b) => a.title.localeCompare(b.title)
    };

    const searchInput = document.getElementById("eventSearch");
    const cityFilter = document.getElementById("cityFilter");
    const audienceFilter = document.getElementById("audienceFilter");
    const sortFilter = document.getElementById("sortFilter");
    const eventGrid = document.getElementById("eventGrid");
    const emptyState = document.getElementById("emptyState");
    const pastSection = document.getElementById("pastSection");
    const pageEvents = window.EVENTIFY_EVENTS.filter(CATEGORIES[document.body.dataset.category]);

    function audienceOf(event) {
        return event.forStudents ? "Students" : "Everyone";
    }

    // Offer only the cities and audiences that exist on this page.
    function fillSelect(select, values) {
        Array.from(new Set(values)).sort().forEach(value => select.add(new Option(value, value)));
    }

    function countText(events, label) {
        return events.length + " " + label + (events.length === 1 ? " event" : " events");
    }

    function render() {
        const filtered = pageEvents
            .filter(event =>
                Eventify.matchesSearch(event, searchInput.value) &&
                (!cityFilter.value || event.location.startsWith(cityFilter.value)) &&
                (!audienceFilter.value || audienceOf(event) === audienceFilter.value))
            .sort(SORTERS[sortFilter.value]);
        const upcoming = filtered.filter(event => !Eventify.isPast(event));
        const past = filtered.filter(Eventify.isPast);

        eventGrid.replaceChildren(...upcoming.map(Eventify.eventCard));
        document.getElementById("eventCount").textContent = countText(upcoming, "upcoming");
        emptyState.hidden = upcoming.length > 0;

        document.getElementById("pastGrid").replaceChildren(...past.map(Eventify.eventCard));
        document.getElementById("pastCount").textContent = countText(past, "past");
        pastSection.hidden = past.length === 0;
    }

    searchInput.addEventListener("input", render);
    [cityFilter, audienceFilter, sortFilter].forEach(select => select.addEventListener("change", render));

    document.getElementById("clearFilters").addEventListener("click", function () {
        searchInput.value = "";
        cityFilter.value = "";
        audienceFilter.value = "";
        sortFilter.value = "date-asc";
        render();
    });

    fillSelect(cityFilter, pageEvents.map(event => event.location.split(",")[0]));
    fillSelect(audienceFilter, pageEvents.map(audienceOf));
    render();
})();

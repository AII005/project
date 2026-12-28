// EVENTIFY - Concerts, Festivals, Free Events and Paid Events pages (Hüseyin).
// <body data-list="..."> decides which events the page shows.
(function () {
    const LISTS = {
        concert: event => event.category === "concert",
        festival: event => event.category === "festival",
        free: event => event.isFree,
        paid: event => event.price > 0,
        conference: event => event.category === "conference",
        hackathon: event => event.category === "hackathon",
        competition: event => event.category === "competition" || event.isCompetition === true,
        university: event => event.category === "university",
        cinema: event => event.category === "cinema",
        theatre: event => event.category === "theatre",
        standup: event => event.category === "standup"
    };

    const searchInput = document.getElementById("searchInput");
    const locationFilter = document.getElementById("locationFilter");
    const eventGrid = document.getElementById("eventGrid");
    const noResults = document.getElementById("noResults");
    const universityFilter = document.getElementById("universityFilter");
    const pageEvents = Eventify.sortForListing(window.EVENTIFY_EVENTS.filter(LISTS[document.body.dataset.list]));

    // Search by event name and filter by location.
    function filterEvents() {
        const searchText = Eventify.normalizeText(searchInput.value);
        const visibleEvents = pageEvents.filter(event =>
            Eventify.normalizeText(event.title).includes(searchText) &&
            Eventify.locationMatches(event.location, locationFilter.value) &&
            (!universityFilter || !universityFilter.value || event.university === universityFilter.value));

        eventGrid.replaceChildren(...visibleEvents.map(Eventify.eventCard));
        noResults.hidden = visibleEvents.length > 0;
    }

    searchInput.addEventListener("input", filterEvents);
    locationFilter.addEventListener("change", filterEvents);
    if (universityFilter) {
        const universities = Array.from(new Set(pageEvents.map(e => e.university).filter(Boolean))).sort();
        universities.forEach(name => universityFilter.add(new Option(name, name)));
        universityFilter.addEventListener("change", filterEvents);
    }
    filterEvents();
})();

// EVENTIFY - Concerts, Festivals, Free Events and Paid Events pages (Hüseyin).
// <body data-list="..."> decides which events the page shows.
(function () {
    const LISTS = {
        concert: event => event.category === "concert",
        festival: event => event.category === "festival",
        free: event => event.isFree,
        paid: event => event.price > 0
    };

    const searchInput = document.getElementById("searchInput");
    const locationFilter = document.getElementById("locationFilter");
    const eventGrid = document.getElementById("eventGrid");
    const noResults = document.getElementById("noResults");
    const pageEvents = Eventify.sortForListing(window.EVENTIFY_EVENTS.filter(LISTS[document.body.dataset.list]));

    // Search by event name and filter by location.
    function filterEvents() {
        const searchText = Eventify.normalizeText(searchInput.value);
        const visibleEvents = pageEvents.filter(event =>
            Eventify.normalizeText(event.title).includes(searchText) &&
            Eventify.locationMatches(event.location, locationFilter.value));

        eventGrid.replaceChildren(...visibleEvents.map(Eventify.eventCard));
        noResults.hidden = visibleEvents.length > 0;
    }

    searchInput.addEventListener("input", filterEvents);
    locationFilter.addEventListener("change", filterEvents);
    filterEvents();
})();

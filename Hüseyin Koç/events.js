// EVENTIFY
// This file handles event search and location filtering.
// Event names, details and image paths are written directly in the HTML files.

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const locationFilter = document.getElementById("locationFilter");
    const eventItems = document.querySelectorAll(".event-item");
    const noResults = document.getElementById("noResults");


    // Filter event cards
    function filterEvents() {

        const searchText = searchInput.value.trim().toLowerCase();
        const selectedLocation = locationFilter.value.toLowerCase();

        let visibleCount = 0;


        eventItems.forEach(function (item) {

            const eventTitle = item.dataset.title || "";
            const eventLocation = item.dataset.location || "";

            const matchesSearch = eventTitle.includes(searchText);

            const matchesLocation =
                selectedLocation === "all" ||
                eventLocation === selectedLocation;

            const isVisible = matchesSearch && matchesLocation;


            item.classList.toggle("d-none", !isVisible);

            if (isVisible) {
                visibleCount++;
            }

        });


        // Show message when there are no matching events
        noResults.classList.toggle("d-none", visibleCount > 0);

    }


    // Search while typing
    searchInput.addEventListener("input", filterEvents);

    // Filter when location changes
    locationFilter.addEventListener("change", filterEvents);

});

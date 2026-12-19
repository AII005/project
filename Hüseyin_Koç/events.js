// EVENTIFY - Events page filtering
// Navbar examples: events.html?category=concert / festival / conference / hackathon

document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("eventSearch");
    const filterButtons = document.querySelectorAll(".filter-button");
    const eventCards = document.querySelectorAll(".event-card");
    const eventCount = document.getElementById("eventCount");
    const noResults = document.getElementById("noResults");
    const clearSearchButton = document.getElementById("clearSearch");

    const params = new URLSearchParams(window.location.search);

    function normalize(value) {
        return (value || "").toLowerCase().trim().replace(/[\s_]+/g, "-");
    }

    const aliases = {
        "concerts": "concert",
        "festivals": "festival",
        "conferences": "conference",
        "hackathons": "hackathon",
        "stand-up": "standup",
        "stand-up-comedy": "standup",
        "theater": "theatre"
    };

    function canonical(value) {
        const key = normalize(value || "all");
        return aliases[key] || key;
    }

    // Read the selected category from the URL. No category = show all events.
    let selectedFilter = canonical(params.get("category") || "all");

    function filterEvents() {
        const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
        let visibleCount = 0;

        eventCards.forEach(function (card) {
            const category = canonical(card.dataset.category);
            const isFree = card.dataset.free === "true";
            const forStudents = card.dataset.students === "true";
            const cardText = card.textContent.toLowerCase();

            let matchesFilter;

            if (selectedFilter === "all" || selectedFilter === "") {
                matchesFilter = true;
            } else if (selectedFilter === "free") {
                matchesFilter = isFree;
            } else if (selectedFilter === "students") {
                matchesFilter = forStudents;
            } else {
                matchesFilter = category === selectedFilter;
            }

            const matchesSearch = cardText.includes(searchText);
            const showCard = matchesFilter && matchesSearch;

            card.hidden = !showCard;
            if (showCard) visibleCount++;
        });

        if (eventCount) {
            eventCount.textContent = visibleCount +
                (visibleCount === 1 ? " event found" : " events found");
        }

        if (noResults) noResults.hidden = visibleCount !== 0;

        filterButtons.forEach(function (button) {
            button.classList.toggle(
                "active",
                canonical(button.dataset.filter) === selectedFilter
            );
        });
    }

    // Category, Free, and For Students buttons.
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedFilter = canonical(button.dataset.filter || "all");

            const url = new URL(window.location.href);
            if (selectedFilter === "all") {
                url.searchParams.delete("category");
            } else {
                url.searchParams.set("category", selectedFilter);
            }
            window.history.replaceState({}, "", url);
            filterEvents();
        });
    });

    // Text search works together with the selected category/filter.
    if (searchInput) searchInput.addEventListener("input", filterEvents);

    if (clearSearchButton && searchInput) {
        clearSearchButton.addEventListener("click", function () {
            searchInput.value = "";
            filterEvents();
            searchInput.focus();
        });
    }

    // Display Free / For Students labels from the card's data attributes.
    eventCards.forEach(function (card) {
        const tags = card.querySelector(".event-tags");
        if (!tags) return;

        if (card.dataset.free === "true" && !tags.querySelector(".free-tag")) {
            const tag = document.createElement("span");
            tag.className = "event-tag free-tag";
            tag.textContent = "Free";
            tags.appendChild(tag);
        }

        if (card.dataset.students === "true" && !tags.querySelector(".student-tag")) {
            const tag = document.createElement("span");
            tag.className = "event-tag student-tag";
            tag.textContent = "For Students";
            tags.appendChild(tag);
        }
    });

    // Apply the URL category as soon as the page loads.
    filterEvents();
});

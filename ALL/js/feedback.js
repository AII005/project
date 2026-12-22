// EVENTIFY - Event Reviews page (İbrahim). Reviews are saved with localStorage.
(function () {
    const REVIEWS_KEY = "eventify-reviews";
    const sampleReviews = [
        {name: "Ayşe", eventId: 1, rating: 5, text: "Amazing sound and atmosphere. The band played for almost three hours!", date: "2026-12-19"},
        {name: "Mehmet", eventId: 14, rating: 4, text: "Great pitches and friendly mentors. The room was a bit too small.", date: "2026-12-06"},
        {name: "Elena", eventId: 13, rating: 5, text: "Best festival of the year, lots of food stands and good music.", date: "2026-11-29"},
        {name: "Can", eventId: 1, rating: 3, text: "Good band, but the concert started 40 minutes late.", date: "2026-12-19"}
    ];

    const eventSelect = document.getElementById("reviewEvent");
    const filterSelect = document.getElementById("reviewFilter");

    function loadReviews() {
        const saved = Eventify.readStorage(REVIEWS_KEY, null);
        return Array.isArray(saved) ? saved : sampleReviews.slice();
    }

    function fillSelects() {
        eventSelect.add(new Option("Choose an event", ""));
        filterSelect.add(new Option("All events", ""));
        EVENTIFY_EVENTS.forEach(event => {
            eventSelect.add(new Option(event.title, event.id));
            filterSelect.add(new Option(event.title, event.id));
        });
    }

    function render() {
        const filterId = Number(filterSelect.value);
        const reviews = loadReviews()
            .filter(review => !filterId || review.eventId === filterId)
            .sort((a, b) => new Date(b.date) - new Date(a.date));

        const average = reviews.length
            ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
        document.getElementById("averageRating").textContent = average.toFixed(1);
        document.getElementById("averageStars").replaceChildren(Eventify.starRow(average));
        document.getElementById("reviewCount").textContent =
            reviews.length + (reviews.length === 1 ? " review" : " reviews");

        const list = document.getElementById("reviewList");
        list.innerHTML = "";
        if (reviews.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-message";
            empty.textContent = "No reviews for this event yet. Be the first to write one!";
            list.appendChild(empty);
            return;
        }

        reviews.forEach(review => {
            const event = Eventify.getEvent(review.eventId);
            const card = document.createElement("article");
            card.className = "review-card";

            const head = document.createElement("div");
            head.className = "review-head";
            const who = document.createElement("div");
            const name = document.createElement("strong");
            name.textContent = review.name;
            const about = document.createElement("div");
            about.className = "event-category";
            about.textContent = event ? event.title.toUpperCase() : "EVENT";
            who.append(name, about);
            const right = document.createElement("div");
            const stars = Eventify.starRow(review.rating);
            const date = document.createElement("small");
            date.className = "muted";
            date.textContent = Eventify.formatDate(review.date + "T00:00").split(",")[0];
            right.append(stars, date);
            head.append(who, right);

            const text = document.createElement("p");
            text.textContent = review.text;
            card.append(head, text);
            list.appendChild(card);
        });
    }

    document.getElementById("reviewForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("reviewName").value.trim();
        const eventId = Number(eventSelect.value);
        const ratingInput = document.querySelector('input[name="rating"]:checked');
        const text = document.getElementById("reviewText").value.trim();
        const error = document.getElementById("reviewError");

        if (!name || !eventId || !ratingInput || text.length < 10) {
            error.textContent = "Please fill in your name, choose an event, pick a rating and write at least 10 characters.";
            return;
        }
        error.textContent = "";

        const today = new Date();
        const reviews = loadReviews();
        reviews.push({
            name: name, eventId: eventId, rating: Number(ratingInput.value), text: text,
            date: today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" +
                String(today.getDate()).padStart(2, "0")
        });
        if (!Eventify.writeStorage(REVIEWS_KEY, reviews)) return;
        this.reset();
        filterSelect.value = "";
        Eventify.showToast("Thank you! Your review was added.");
        render();
    });

    filterSelect.addEventListener("change", render);

    document.getElementById("newsletterForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const email = document.getElementById("newsletterEmail");
        if (!email.checkValidity() || !email.value.trim()) {
            Eventify.showToast("Please enter a valid email address.");
            return;
        }
        this.reset();
        Eventify.showToast("Thank you! (Demo: no emails are sent)");
    });

    fillSelects();

    // Open the reviews of one event directly: feedback.html?event=15
    filterSelect.value = new URLSearchParams(window.location.search).get("event") || "";
    if (filterSelect.selectedIndex < 0) filterSelect.value = "";
    render();
})();

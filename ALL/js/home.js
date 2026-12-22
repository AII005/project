// EVENTIFY - Homepage: banner slider and featured events (Gökay).
(function () {
    // ---- Automatic banner slider ----
    const SLIDE_TIME = 5000;
    const slides = ["images/banner1.png", "images/banner2.png", "images/banner3.png"];
    const hero = document.getElementById("hero");
    let currentSlide = 0;

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        hero.style.backgroundImage =
            'linear-gradient(rgba(0,0,0,0.30), rgba(0,0,0,0.30)), url("' + slides[currentSlide] + '")';
    }

    document.getElementById("previousSlide").addEventListener("click", () => showSlide(currentSlide - 1));
    document.getElementById("nextSlide").addEventListener("click", () => showSlide(currentSlide + 1));

    showSlide(0);
    setInterval(() => showSlide(currentSlide + 1), SLIDE_TIME);

    // ---- Featured event cards (ids from event-data.js) ----
    const FEATURED_IDS = [34, 35, 36];

    function featuredLabel(event) {
        if (event.isFree) return "Free Event";
        return event.price === null && event.forStudents ? "Student Event" : Eventify.formatPrice(event);
    }

    function featuredCard(event) {
        const card = document.createElement("a");
        card.className = "event-card";
        card.href = Eventify.detailsUrl(event);

        const info = document.createElement("div");
        info.className = "event-info";
        const title = document.createElement("h3");
        title.textContent = event.title;
        const place = document.createElement("p");
        place.textContent = event.location;
        const date = document.createElement("p");
        date.textContent = Eventify.formatEventDate(event);
        const label = document.createElement("span");
        label.className = "featured-label";
        label.textContent = featuredLabel(event);

        info.append(title, place, date, label);
        card.append(Eventify.eventImage(event), info);
        return card;
    }

    document.getElementById("featuredEvents")
        .append(...FEATURED_IDS.map(Eventify.getEvent).filter(Boolean).map(featuredCard));
})();

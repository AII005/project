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

    document.getElementById("featuredEvents")
        .append(...FEATURED_IDS.map(Eventify.getEvent).filter(Boolean).map(Eventify.eventCard));
})();

// EVENTIFY - Upcoming Events page with live countdowns (İbrahim).
(function () {
    const list = document.getElementById("upcomingList");
    const count = document.getElementById("upcomingCount");
    const noUpcoming = document.getElementById("noUpcoming");
    const chips = Array.from(document.querySelectorAll(".chip"));
    const DAY = 24 * 60 * 60 * 1000;
    let range = "all";

    function matchesRange(event, now) {
        if (Eventify.isPast(event)) return false;
        const diff = Eventify.eventDate(event) - now;
        if (range === "7") return diff <= 7 * DAY;
        if (range === "30") return diff <= 30 * DAY;
        if (range === "free") return event.isFree;
        if (range === "students") return event.forStudents;
        return true;
    }

    function countdownBox(value, label) {
        const box = document.createElement("div");
        const number = document.createElement("strong");
        number.textContent = value;
        const text = document.createElement("small");
        text.textContent = label;
        box.append(number, text);
        return box;
    }

    function fillCountdown(element, event) {
        let diff = Math.max(0, Eventify.eventDate(event) - new Date());
        const days = Math.floor(diff / DAY);
        diff -= days * DAY;
        const hours = Math.floor(diff / (60 * 60 * 1000));
        diff -= hours * 60 * 60 * 1000;
        const minutes = Math.floor(diff / (60 * 1000));
        const seconds = Math.floor((diff - minutes * 60 * 1000) / 1000);
        element.replaceChildren(
            countdownBox(days, "days"), countdownBox(hours, "hrs"),
            countdownBox(minutes, "min"), countdownBox(seconds, "sec"));
    }

    function render() {
        const now = new Date();
        const events = EVENTIFY_EVENTS
            .filter(event => matchesRange(event, now))
            .sort((a, b) => Eventify.eventDate(a) - Eventify.eventDate(b));

        list.innerHTML = "";
        count.textContent = events.length + (events.length === 1 ? " event" : " events") + " coming up";
        noUpcoming.hidden = events.length > 0;

        events.forEach(event => {
            const card = document.createElement("article");
            card.className = "upcoming-card";

            const img = Eventify.eventImage(event);

            const info = document.createElement("div");
            const category = document.createElement("span");
            category.className = "event-category";
            category.textContent = event.categoryLabel;
            const title = document.createElement("h3");
            const link = document.createElement("a");
            link.className = "event-link";
            link.href = Eventify.detailsUrl(event);
            link.textContent = event.title;
            title.appendChild(link);
            const date = Eventify.infoLine("calendar", Eventify.formatEventDate(event));
            const place = Eventify.infoLine("pin", event.location);
            info.append(category, title, date, place, Eventify.tagsFor(event));

            const side = document.createElement("div");
            side.className = "upcoming-side";
            const countdown = document.createElement("div");
            countdown.className = "countdown";
            countdown.dataset.id = event.id;
            fillCountdown(countdown, event);
            const price = document.createElement("span");
            price.className = "price-text";
            price.textContent = Eventify.formatPrice(event);
            side.append(countdown, price);
            if (Number(event.price) > 0 && !event.isFree) {
                const buy = document.createElement("a");
                buy.className = "btn btn-primary upcoming-buy-ticket";
                buy.href = Eventify.detailsUrl(event);
                buy.textContent = "Buy Ticket";
                buy.setAttribute("aria-label", "Buy Ticket: " + event.title);
                side.appendChild(buy);
            }
            side.append(Eventify.planButton(event, render));

            card.append(img, info, side);
            list.appendChild(card);
        });
    }

    chips.forEach(chip => chip.addEventListener("click", function () {
        chips.forEach(other => other.classList.toggle("active", other === chip));
        range = chip.dataset.range;
        render();
    }));

    // Update the countdown every second; re-render when an event starts.
    setInterval(function () {
        let started = false;
        document.querySelectorAll(".countdown").forEach(element => {
            const event = Eventify.getEvent(element.dataset.id);
            if (Eventify.isPast(event)) started = true;
            fillCountdown(element, event);
        });
        if (started) render();
    }, 1000);

    render();
})();

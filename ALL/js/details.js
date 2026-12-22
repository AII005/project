// EVENTIFY - Event Details and Ticketing page (Raif, with Hüseyin's details logic).
// Opens the event given in the URL: event-details.html?id=15
(function () {
    const DEFAULT_EVENT_ID = 16;          // Acoustic Evening, the first event on Raif's page
    const SWITCHER_IDS = [16, 15, 25];    // Quick links: Acoustic Evening, Live Music Night, Culture Festival
    const MAX_TICKETS = 6;

    const params = new URLSearchParams(window.location.search);
    const event = params.has("id") ? Eventify.getEvent(params.get("id")) : Eventify.getEvent(DEFAULT_EVENT_ID);
    let quantity = 1;

    function setText(id, text) {
        document.getElementById(id).textContent = text;
    }

    if (!event) {
        document.getElementById("eventContent").hidden = true;
        document.getElementById("eventNotFound").hidden = false;
        return;
    }

    const categoryName = event.categoryLabel.charAt(0) + event.categoryLabel.slice(1).toLowerCase();
    const city = event.location.split(",")[0];
    const hasPrice = event.price !== null;

    function ticketPrice(amount) {
        return amount === 0 ? "Free entry" : Eventify.formatMoney(amount);
    }

    // ---- Event switcher ----
    function renderSwitcher() {
        const links = SWITCHER_IDS.map(Eventify.getEvent).filter(Boolean).map(item => {
            const link = document.createElement("a");
            link.href = Eventify.detailsUrl(item);
            link.className = "btn " + (item === event ? "btn-pink" : "btn-outline-secondary bg-white text-dark");
            link.textContent = item.title;
            return link;
        });
        document.getElementById("eventSwitcher").append(...links);
    }

    // ---- Event information ----
    function renderDetails() {
        document.title = event.title + " - EVENTIFY";
        Eventify.setEventImage(document.getElementById("evImg"), event, true);
        document.getElementById("evImg").alt = event.title;

        const status = document.getElementById("evStatus");
        status.textContent = event.isFree ? "Free" : (hasPrice ? "Paid" : "Price to be announced");
        status.classList.add(event.isFree ? "text-bg-success" : "text-bg-primary");
        setText("evMeta", [categoryName, event.ages, event.forStudents ? "For Students" : ""].filter(Boolean).join(" · "));

        setText("evTitle", event.title);
        setText("evSub", event.subtitle || "");
        setText("evDate", Eventify.formatEventDate(event) + (event.timeTba ? " · " + Eventify.formatTime(event) : ""));
        setText("evLoc", event.location);
        setText("evPrice", hasPrice ? ticketPrice(event.price) : "To be announced");
        setText("evCap", event.availability || "");
        document.getElementById("evCapBox").hidden = !event.availability;
        document.getElementById("pastNotice").hidden = !Eventify.isPast(event);

        setText("evAbout", event.about ||
            event.title + " takes place in " + event.location + " on " + Eventify.formatEventDate(event) + ".");

        setText("evCity", event.location);
        const cityLink = document.getElementById("cityLink");
        cityLink.href = "events.html?q=" + encodeURIComponent(city);
        cityLink.textContent = "See all events in " + city;

        document.getElementById("planButton").append(Eventify.planButton(event));
    }

    // Events without a detailed programme show only their start time.
    function renderSchedule() {
        const schedule = event.schedule || [[Eventify.formatTime(event), "Event starts", event.location]];
        const rows = schedule.map(([time, activity, place]) => {
            const row = document.createElement("li");
            row.className = "list-group-item px-0 d-flex justify-content-between gap-3";
            const left = document.createElement("span");
            const strong = document.createElement("strong");
            strong.className = "me-2";
            strong.textContent = time;
            left.append(strong, activity);
            const right = document.createElement("span");
            right.className = "text-secondary text-end";
            right.textContent = place;
            row.append(left, right);
            return row;
        });
        document.getElementById("evSchedule").append(...rows);
    }

    // ---- Tickets ----
    function renderTickets() {
        setText("tierName", event.ticketName || "General Admission");
        setText("unitPriceLabel", hasPrice
            ? ticketPrice(event.price) + (event.price ? " per ticket" : "") : "Price to be announced");
        document.getElementById("qty").value = quantity;
        setText("totalLabel", hasPrice ? ticketPrice(quantity * event.price) : "-");
        document.getElementById("qtyMinus").disabled = !hasPrice || quantity === 1;
        document.getElementById("qtyPlus").disabled = !hasPrice || quantity === MAX_TICKETS;

        const button = document.getElementById("reserveBtn");
        button.disabled = !hasPrice;
        button.textContent = !hasPrice ? "Tickets Not Available Yet"
            : (event.isFree ? "Reserve Free Pass" : "Reserve Tickets");
    }

    function updateQuantity(change) {
        quantity = Math.max(1, Math.min(MAX_TICKETS, quantity + change));
        document.getElementById("msg").hidden = true;
        renderTickets();
    }

    // Demo booking: saved in this browser and listed on the profile page. No payment is taken.
    function reserve() {
        const reference = "EVF-" + Math.floor(10000 + Math.random() * 90000);
        const total = quantity * event.price;
        const saved = Eventify.addTicket({
            reference: reference, eventId: event.id, quantity: quantity, total: total
        });
        if (!saved) return;
        setText("msgText", "Reserved " + quantity + " ticket(s) for " + event.title +
            " (" + ticketPrice(total) + "). Ref: " + reference + ".");
        document.getElementById("msg").hidden = false;
    }

    document.getElementById("qtyMinus").addEventListener("click", () => updateQuantity(-1));
    document.getElementById("qtyPlus").addEventListener("click", () => updateQuantity(1));
    document.getElementById("reserveBtn").addEventListener("click", reserve);

    // "Back to Events" returns to the previous EVENTIFY page when there is one.
    document.getElementById("backLink").addEventListener("click", function (e) {
        if (document.referrer.startsWith(window.location.origin) && history.length > 1) {
            e.preventDefault();
            history.back();
        }
    });

    renderSwitcher();
    renderDetails();
    renderSchedule();
    renderTickets();
})();

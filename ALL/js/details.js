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
    const paid = event.price > 0;
    const notice = document.getElementById("checkoutNotice");
    const button = document.getElementById("reserveBtn");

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
        document.getElementById("ticketQuantity").hidden = !event.isFree;
        document.getElementById("ticketTotal").hidden = !event.isFree;

        if (paid) {
            const link = document.getElementById("stripeLink");
            // Only use the event's public test link. Stripe handles quantity and confirmation.
            if (/^https:\/\/buy\.stripe\.com\/test_[a-zA-Z0-9]+$/.test(event.paymentLink)) {
                link.href = event.paymentLink;
                link.hidden = false;
                button.hidden = true;
                notice.hidden = false;
                setText("ticketNote", "Stripe opens in a new tab. Your test confirmation appears there and is not saved to My Tickets.");
            } else {
                button.textContent = "Stripe test checkout unavailable";
            }
            return;
        }
        if (!event.isFree || event.price !== 0) return;

        document.getElementById("qty").value = quantity;
        document.getElementById("qtyMinus").disabled = quantity === 1;
        document.getElementById("qtyPlus").disabled = quantity === MAX_TICKETS;
        setText("totalLabel", "Free entry");
        button.disabled = false;
        button.textContent = "Reserve Free Pass";
    }

    function updateQuantity(change) {
        quantity = Math.max(1, Math.min(MAX_TICKETS, quantity + change));
        document.getElementById("msg").hidden = true;
        renderTickets();
    }

    document.getElementById("qtyMinus").addEventListener("click", () => updateQuantity(-1));
    document.getElementById("qtyPlus").addEventListener("click", () => updateQuantity(1));
    button.addEventListener("click", function () {
        if (!event.isFree || event.price !== 0) return;
        const reference = "EVF-" + Math.floor(10000 + Math.random() * 90000);
        if (!Eventify.addTicket({ reference, eventId: event.id, quantity, total: 0 })) return;
        setText("msgText", "Reserved " + quantity + (quantity === 1 ? " free pass" : " free passes") +
            " for " + event.title + ". Ref: " + reference + ".");
        document.getElementById("msg").hidden = false;
    });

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

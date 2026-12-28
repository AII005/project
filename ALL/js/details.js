// EVENTIFY - Event details and one-ticket Stripe test checkout.
(function () {
    const DEFAULT_EVENT_ID = 16;
    const SWITCHER_IDS = [16, 15, 25];
    const params = new URLSearchParams(window.location.search);
    const event = params.has("id") ? Eventify.getEvent(params.get("id")) : Eventify.getEvent(DEFAULT_EVENT_ID);
    const button = document.getElementById("reserveBtn");

    function setText(id, value) { document.getElementById(id).textContent = value; }
    if (!event) {
        document.getElementById("eventContent").hidden = true;
        document.getElementById("eventNotFound").hidden = false;
        return;
    }

    const paid = Number(event.price) > 0 && !event.isFree;
    const hasPrice = event.price !== null && event.price !== undefined;
    const city = event.location.split(",")[0];

    function renderSwitcher() {
        const links = SWITCHER_IDS.map(Eventify.getEvent).filter(Boolean).map(item => {
            const link = document.createElement("a");
            link.href = Eventify.detailsUrl(item);
            link.className = "btn " + (item.id === event.id ? "btn-pink" : "btn-outline-secondary bg-white text-dark");
            link.textContent = item.title;
            return link;
        });
        document.getElementById("eventSwitcher").append(...links);
    }

    function renderDetails() {
        document.title = event.title + " - EVENTIFY";
        Eventify.setEventImage(document.getElementById("evImg"), event, true);
        document.getElementById("evImg").alt = event.title;
        const status = document.getElementById("evStatus");
        status.textContent = event.isFree ? "Free" : (hasPrice ? "Paid" : "Price to be announced");
        status.classList.add(event.isFree ? "text-bg-success" : "text-bg-primary");
        setText("evMeta", [event.categoryLabel, event.ages, event.forStudents ? (event.isFree ? "Free for Students" : "For Students") : ""].filter(Boolean).join(" · "));
        setText("evTitle", event.title);
        setText("evSub", event.subtitle || "");
        setText("evDate", Eventify.formatEventDate(event));
        setText("evLoc", event.location);
        setText("evPrice", hasPrice ? (event.isFree ? "Free entry" : Eventify.formatMoney(event.price)) : "To be announced");
        setText("evCap", event.availability || "");
        document.getElementById("evCapBox").hidden = !event.availability;
        document.getElementById("pastNotice").hidden = !Eventify.isPast(event);
        setText("evAbout", event.about || event.title + " takes place in " + event.location + " on " + Eventify.formatEventDate(event) + ".");
        setText("evCity", event.location);
        const cityLink = document.getElementById("cityLink");
        cityLink.href = "events.html?q=" + encodeURIComponent(city);
        cityLink.textContent = "See all events in " + city;
        document.getElementById("planButton").append(Eventify.planButton(event));

        const fav = document.getElementById("detailFavorite");
        function refreshFavorite() {
            const active = Eventify.isFavorite(event.id);
            fav.textContent = active ? "♥" : "♡";
            fav.classList.toggle("is-favorite", active);
            fav.setAttribute("aria-pressed", String(active));
            fav.setAttribute("aria-label", active ? "Remove from favorites" : "Add to favorites");
        }
        fav.addEventListener("click", () => {
            const active = Eventify.toggleFavorite(event.id);
            refreshFavorite();
            Eventify.showToast(active ? "Added to My Favorites" : "Removed from My Favorites");
        });
        refreshFavorite();
    }

    function renderSchedule() {
        const schedule = event.schedule || [[Eventify.formatTime(event), "Event starts", event.location]];
        const rows = schedule.map(([time, activity, place]) => {
            const row = document.createElement("li"); row.className = "list-group-item px-0 d-flex justify-content-between gap-3";
            const left = document.createElement("span"); const strong = document.createElement("strong");
            strong.className = "me-2"; strong.textContent = time; left.append(strong, activity);
            const right = document.createElement("span"); right.className = "text-secondary text-end"; right.textContent = place;
            row.append(left, right); return row;
        });
        document.getElementById("evSchedule").append(...rows);
    }

    function renderTickets() {
        setText("tierName", event.ticketName || "General Admission");
        setText("unitPriceLabel", !hasPrice ? "Price to be announced" : (event.isFree ? "Free per ticket" : Eventify.formatMoney(event.price) + " per ticket"));
        document.getElementById("ticketTotal").hidden = false;
        setText("totalLabel", hasPrice ? (event.isFree ? "Free" : Eventify.formatMoney(event.price)) : "To be announced");
        const notice = document.getElementById("checkoutNotice");
        const msg = document.getElementById("msg");
        if (paid) {
            notice.hidden = false;
            setText("ticketNote", "Secure Stripe test checkout. One ticket per payment.");
            button.disabled = false; button.textContent = "Pay with Stripe (Test)";
        } else if (event.isFree && event.price === 0) {
            notice.hidden = true; button.disabled = false; button.textContent = "Reserve Free Pass";
            setText("ticketNote", "One free pass can be reserved per action. Your reservation appears in My Profile.");
        } else if (Number(event.price) > 0 && !event.isFree) {
            notice.hidden = true;
            button.disabled = true;
            button.textContent = "Stripe Payment Not Configured";
            setText("ticketNote", "Online payment is not available for this event yet.");
        } else {
            button.disabled = true; button.textContent = "Price Not Available Yet";
        }
        button.addEventListener("click", async function () {
            msg.hidden = true;
            if (paid) {
                // Always use the same server-side Stripe Checkout flow for every paid event.
                // This avoids category-specific or outdated Payment Links and uses the
                // authoritative event ID/price from js/event-data.js on the server.
                button.disabled = true;
                button.textContent = "Connecting to Stripe...";
                try {
                    const response = await fetch("/api/create-checkout-session", {
                        method: "POST",
                        headers: { "Content-Type": "application/json", "Accept": "application/json" },
                        body: JSON.stringify({ eventId: event.id })
                    });
                    const raw = await response.text();
                    let result = {};
                    try { result = raw ? JSON.parse(raw) : {}; }
                    catch (_) { throw new Error("Stripe server returned an invalid response. Start EVENTIFY with npm start, not Live Server."); }
                    if (!response.ok || !result.url) {
                        throw new Error(result.error || "Stripe Checkout could not be created. Check the server and Stripe test key.");
                    }
                    window.location.assign(result.url);
                } catch (error) {
                    setText("msgText", error.message || "Stripe checkout is unavailable. Start the EVENTIFY server with npm start.");
                    msg.hidden = false;
                    button.disabled = false;
                    button.textContent = "Pay with Stripe (Test)";
                }
                return;
            }
            if (event.isFree && event.price === 0) {
                const reference = "EVF-" + Math.floor(10000 + Math.random() * 90000);
                if (!Eventify.addTicket({ reference, eventId: event.id, quantity: 1, total: 0, status: "Registered" })) return;
                setText("msgText", "Reserved 1 free pass for " + event.title + ". Ref: " + reference + ".");
                msg.hidden = false;
            }
        });
    }

    document.getElementById("backLink").addEventListener("click", function (e) {
        if (document.referrer.startsWith(window.location.origin) && history.length > 1) { e.preventDefault(); history.back(); }
    });
    renderSwitcher(); renderDetails(); renderSchedule(); renderTickets();
})();

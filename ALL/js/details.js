// EVENTIFY - Event details, free reservations and Stripe Checkout.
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

    async function renderTickets() {
        const select = document.getElementById("ticketQuantity");
        const free = event.isFree && event.price === 0;
        const msg = document.getElementById("msg");
        const previousQuantity = Number(params.get("quantity"));
        if (Number.isInteger(previousQuantity) && previousQuantity >= 1 && previousQuantity <= select.options.length) {
            select.value = String(previousQuantity);
        }
        setText("tierName", event.ticketName || "General Admission");
        setText("unitPriceLabel", paid ? Eventify.formatMoney(event.price) + " per ticket" : Eventify.formatPrice(event));
        document.getElementById("checkoutNotice").hidden = !paid;
        document.getElementById("quantityBox").hidden = !paid && !free;
        if (!paid && !free) {
            setText("totalLabel", "To be announced");
            setText("ticketNote", "Booking opens when the price is announced.");
            return;
        }

        // A static copy can use the account's reusable Stripe payment links.
        // With a configured server, the exact quantity goes straight to Checkout.
        if (paid && !event.checkout && location.protocol === "file:") {
            setText("totalLabel", Eventify.formatMoney(event.price));
            setText("ticketNote", "This event needs an updated payment link.");
            document.getElementById("quantityBox").hidden = true;
            document.getElementById("checkoutNotice").hidden = true;
            return;
        }
        let hosted = false;
        if (paid && event.checkout) {
            button.textContent = "Checking payment options...";
            hosted = true;
            if (location.protocol !== "file:") {
                try {
                    const check = await fetch("/api/health", { cache: "no-store", signal: AbortSignal.timeout(3500) });
                    hosted = !check.ok || (await check.json()).stripeConfigured !== true;
                } catch { hosted = true; }
            }
        }
        function showMessage(text, type) {
            msg.className = "alert alert-" + type + " small mt-3 mb-0";
            setText("msgText", text);
            document.getElementById("viewTickets").hidden = type !== "success";
            msg.hidden = false;
        }
        function updateTotal() {
            const count = Number(select.value);
            const total = Eventify.formatMoney(event.price * count);
            setText("totalLabel", paid ? total : "Free");
            if (hosted) {
                button.textContent = "Continue to Stripe (Test)";
                return;
            }
            button.textContent = paid ? "Pay " + total + " with Stripe (Test)" : "Reserve " + count + (count === 1 ? " free pass" : " free passes");
        }
        select.addEventListener("change", () => { msg.hidden = true; updateTotal(); });
        updateTotal();
        button.disabled = false;
        setText("ticketNote", "Your tickets are saved in My Profile in this browser.");
        if (hosted) {
            setText("totalTitle", "Demo total");
            document.getElementById("hostedNotice").hidden = false;
            setText("ticketNote", "Stripe opens in a new tab. Your selection goes straight to My Tickets as a demo, even if you cancel checkout.");
        }
        if (paid && params.get("payment") === "cancelled") {
            localStorage.removeItem("eventify-pending-checkout");
            showMessage("Checkout cancelled. No tickets were added.", "warning");
        }

        button.addEventListener("click", async () => {
            const quantity = Number(select.value);
            msg.hidden = true;
            if (free) {
                const reference = "EVF-" + crypto.getRandomValues(new Uint32Array(2)).join("").slice(0, 12);
                if (Eventify.addTicket({ reference, eventId: event.id, quantity, total: 0, status: "Registered" })) {
                    showMessage("Reserved " + quantity + (quantity === 1 ? " pass" : " passes") + " for " + event.title + ".", "success");
                }
                return;
            }

            button.disabled = select.disabled = true;
            button.textContent = "Connecting to Stripe...";
            try {
                if (hosted) {
                    // Send the selection to the profile even when file:// storage is isolated by page.
                    const reference = "DEMO-" + crypto.getRandomValues(new Uint32Array(2)).join("").slice(0, 12);
                    const demo = new URLSearchParams({ eventId: event.id, quantity, reference });
                    const tab = window.open("about:blank", "_blank");
                    if (tab) {
                        tab.opener = null;
                        tab.location.replace(event.checkout.url + "?client_reference_id=" + reference);
                    } else {
                        demo.set("blocked", "1");
                    }
                    window.location.assign("profile.html#tickets-tab?" + demo);
                    return;
                }
                const response = await fetch("/api/create-checkout-session", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ eventId: event.id, quantity })
                });
                const result = await response.json().catch(() => ({}));
                if (!response.ok || !result.url) throw new Error(result.error || "The Stripe checkout service is unavailable on this site.");
                if (!Eventify.writeStorage("eventify-pending-checkout", result.id)) {
                    throw new Error("Allow browser storage before starting checkout.");
                }
                window.location.assign(result.url);
            } catch (error) {
                showMessage(error.message, "danger");
                button.disabled = select.disabled = false;
                updateTotal();
            }
        });
        window.addEventListener("pageshow", () => {
            button.disabled = select.disabled = false;
            updateTotal();
        });
    }

    document.getElementById("backLink").addEventListener("click", function (e) {
        if (document.referrer.startsWith(window.location.origin) && history.length > 1) { e.preventDefault(); history.back(); }
    });
    renderSwitcher(); renderDetails(); renderSchedule(); renderTickets();
})();

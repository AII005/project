// EVENTIFY - Login, Register, Profile and Contact pages (Mehmet).
// FRONTEND DEMONSTRATION: accounts are local. Passwords are never checked or
// stored, and no e-mail is sent. Only the profile details stay in this browser.
(function () {
    // Shown on the profile page until the visitor registers (Mehmet's sample user).
    const SAMPLE_ACCOUNT = {
        name: "Deniz Kaya", email: "deniz.kaya@example.com", phone: "+90 533 333 33 33",
        city: "Nicosia", type: "Student", favorite: "Concerts"
    };
    const SAMPLE_TICKETS = [
        {eventId: 17, quantity: 1, total: 650, status: "Confirmed"},
        {eventId: 4, quantity: 1, total: 0, status: "Registered"}
    ];
    const SAMPLE_SAVED_IDS = [35, 27, 6];

    function byId(id) {
        return document.getElementById(id);
    }

    function showAlert(id) {
        byId(id).classList.remove("d-none");
    }

    // ---- Login ----
    function setUpLogin() {
        byId("loginForm").addEventListener("submit", function (e) {
            e.preventDefault();
            const email = byId("loginEmail").value.trim();
            const account = Eventify.getAccount();

            // Keep the registered profile when the e-mail matches, otherwise start a new one.
            if (!account || account.email.toLowerCase() !== email.toLowerCase()) {
                Eventify.saveAccount({
                    name: email.split("@")[0], email: email, phone: "",
                    city: "Nicosia", type: "Event Attendee", favorite: "Concerts"
                });
            }
            Eventify.setLoggedIn(true);
            showAlert("loginAlert");
            this.reset();
        });

        byId("resetForm").addEventListener("submit", function (e) {
            e.preventDefault();
            showAlert("resetAlert");
            this.reset();
        });
    }

    // ---- Register ----
    function setUpRegister() {
        byId("registerForm").addEventListener("submit", function (e) {
            e.preventDefault();
            const alertBox = byId("registerAlert");

            if (byId("registerPassword").value !== byId("confirmPassword").value) {
                alertBox.className = "alert alert-danger";
                alertBox.textContent = "Passwords do not match. Please try again.";
                return;
            }

            const accountType = byId("accountType");
            Eventify.saveAccount({
                name: byId("firstName").value.trim() + " " + byId("lastName").value.trim(),
                email: byId("registerEmail").value.trim(), phone: "",
                city: byId("registerCity").value,
                type: accountType.options[accountType.selectedIndex].text, favorite: "Concerts"
            });
            Eventify.setLoggedIn(false);

            alertBox.className = "alert alert-success";
            alertBox.innerHTML = 'Account created successfully. <a href="login.html" class="alert-link">Login here</a>';
            this.reset();
        });
    }

    // ---- Profile ----
    function initials(name) {
        return name.split(/\s+/).filter(Boolean).slice(0, 2)
            .map(word => word.charAt(0).toLocaleUpperCase("en-US")).join("");
    }

    function eventLink(event) {
        const link = document.createElement("a");
        link.href = Eventify.detailsUrl(event);
        link.className = "text-decoration-none fw-semibold brand-event";
        link.textContent = event.title;
        return link;
    }

    function badge(text, className) {
        const element = document.createElement("span");
        element.className = "badge rounded-pill " + className;
        element.textContent = text;
        return element;
    }

    function ticketRow(ticket) {
        const event = Eventify.getEvent(ticket.eventId);
        const row = document.createElement("tr");
        const color = ticket.status === "Demo" ? "text-bg-warning" : (ticket.total ? "text-bg-success" : "badge-pink");
        const cells = [
            eventLink(event),
            Eventify.formatEventDate(event),
            event.location,
            String(ticket.quantity),
            ticket.total ? Eventify.formatMoney(ticket.total) : "Free",
            badge([ticket.status, ticket.reference].filter(Boolean).join(" · "), color)
        ];
        cells.forEach(content => {
            const cell = document.createElement("td");
            cell.append(content);
            row.append(cell);
        });
        return row;
    }

    function savedEventRow(event) {
        const row = document.createElement("a");
        row.href = Eventify.detailsUrl(event);
        row.className = "list-group-item list-group-item-action d-flex justify-content-between align-items-center px-0 py-3";
        const text = document.createElement("div");
        const title = document.createElement("h6");
        title.className = "fw-bold brand-event mb-1";
        title.textContent = event.title;
        const info = document.createElement("small");
        info.className = "text-muted";
        info.textContent = Eventify.formatEventDate(event) + " · " + event.location;
        text.append(title, info);
        row.append(text, badge(Eventify.formatPrice(event), event.isFree ? "badge-pink" : "bg-secondary"));
        return row;
    }

    function saveDemoTickets() {
        const prefix = "#tickets-tab?";
        if (!location.hash.startsWith(prefix)) return;
        const params = new URLSearchParams(location.hash.slice(prefix.length));
        const event = Eventify.getEvent(params.get("eventId"));
        const quantity = Number(params.get("quantity"));
        const reference = params.get("reference");
        history.replaceState(null, "", "#tickets-tab");
        if (!event?.checkout || !/^DEMO-\d{2,12}$/.test(reference) ||
            !Number.isInteger(quantity) || quantity < 1 || quantity > 10) return;
        const checkoutUrl = TicketLinks.url(event, quantity, reference);
        if (!checkoutUrl) return;

        // A static payment link cannot verify a payment. Only the server can issue a Paid booking.
        Eventify.addTicket({ reference, eventId: event.id, quantity, total: event.price * quantity, status: "Demo" });
        if (params.get("blocked") === "1") {
            const link = byId("openCheckout");
            link.href = checkoutUrl;
            link.hidden = false;
        }
    }

    function setUpProfile() {
        const loggedIn = Eventify.isLoggedIn() && Eventify.getAccount();
        let account = loggedIn ? Eventify.getAccount() : SAMPLE_ACCOUNT;

        function showAccount() {
            byId("profileInitials").textContent = initials(account.name);
            byId("profileName").textContent = account.name;
            byId("profileEmailText").textContent = account.email;
            byId("profileType").textContent = account.type;
            byId("profileCityText").textContent = account.city + ", Cyprus";
        }

        saveDemoTickets();
        // Never include sample seats in the count of an actual booking.
        const bookings = Eventify.loadTickets().filter(ticket => Eventify.getEvent(ticket.eventId));
        byId("demoNotice").hidden = !bookings.some(ticket => ticket.status === "Demo");
        const tickets = !loggedIn && !bookings.length ? SAMPLE_TICKETS : bookings;
        const savedEvents = Eventify.loadFavorites().map(Eventify.getEvent).filter(Boolean);

        byId("sampleNotice").hidden = Boolean(loggedIn);
        byId("fullName").value = account.name;
        byId("profileEmail").value = account.email;
        byId("profilePhone").value = account.phone;
        byId("profileCity").value = account.city;
        byId("favoriteCategory").value = account.favorite;

        byId("ticketCount").textContent = tickets.reduce((sum, ticket) => sum + ticket.quantity, 0);
        byId("ticketRows").append(...tickets.map(ticketRow));
        byId("noTickets").hidden = tickets.length > 0;
        if (window.location.hash === "#tickets-tab" && window.bootstrap) {
            bootstrap.Tab.getOrCreateInstance(byId("tickets-tab")).show();
        }
        byId("savedCount").textContent = savedEvents.length;
        byId("favoritesList").append(...savedEvents.map(savedEventRow));
        byId("noFavorites").hidden = savedEvents.length > 0;
        if (window.location.hash === "#favorites-tab" && window.bootstrap) {
            bootstrap.Tab.getOrCreateInstance(byId("favorites-tab")).show();
        }
        showAccount();

        byId("profileForm").addEventListener("submit", function (e) {
            e.preventDefault();
            account = {
                name: byId("fullName").value.trim(), email: byId("profileEmail").value.trim(),
                phone: byId("profilePhone").value.trim(), city: byId("profileCity").value,
                type: account.type, favorite: byId("favoriteCategory").value
            };
            // The sample profile is only an example, so its changes are not kept.
            if (loggedIn) Eventify.saveAccount(account);
            byId("profileAlert").textContent = loggedIn
                ? "Your profile changes have been saved."
                : "Sample profile updated on this page only. Log in to keep your changes.";
            showAlert("profileAlert");
            showAccount();
        });
    }

    // ---- Contact ----
    function setUpContact() {
        byId("contactForm").addEventListener("submit", function (e) {
            e.preventDefault();
            showAlert("contactAlert");
            this.reset();
        });
    }

    // Run only the part that belongs to the current page.
    if (byId("loginForm")) setUpLogin();
    if (byId("registerForm")) setUpRegister();
    if (byId("profileForm")) setUpProfile();
    if (byId("contactForm")) setUpContact();
})();

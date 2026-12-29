// Both the return page and My Tickets can recover a completed card payment.
(function () {
    const key = "eventify-pending-checkout";
    const pending = Eventify.readStorage(key, "");
    const title = document.getElementById("paymentTitle");
    const id = title ? new URLSearchParams(location.search).get("session_id") : pending;
    const notice = document.getElementById("pendingNotice");
    const message = document.getElementById("paymentMessage");

    async function confirmPayment() {
        if (!id) throw new Error("Missing Stripe session. No tickets were added.");
        const response = await fetch("/api/session-status?session_id=" + encodeURIComponent(id), { cache: "no-store" });
        const order = await response.json();
        if (!response.ok) throw new Error(order.error || "Could not verify the payment.");
        if (order.status === "expired" && id === pending) localStorage.removeItem(key);
        if (order.status !== "paid") throw new Error("Stripe has not confirmed this payment. No tickets were added.");

        const event = Eventify.getEvent(order.eventId);
        if (!event) throw new Error("The event could not be found.");
        const total = order.total / 100;
        const saved = Eventify.addTicket({
            reference: order.reference, eventId: event.id, quantity: order.quantity, total, status: "Paid"
        });
        if (!saved) throw new Error("Payment confirmed. Allow browser storage and reload this page to save the tickets.");
        if (Eventify.readStorage(key, "") === id) localStorage.removeItem(key);
        return [event.title, Eventify.formatEventDate(event), order.quantity + (order.quantity === 1 ? " ticket" : " tickets"),
            Eventify.formatMoney(total), order.reference].join(" · ");
    }

    if (title) {
        confirmPayment().then(text => {
            title.textContent = "Payment confirmed";
            message.textContent = "Your booking is in My Tickets.";
            const summary = document.getElementById("ticketSummary");
            summary.textContent = text;
            summary.hidden = false;
            document.getElementById("viewTickets").hidden = false;
        }).catch(error => {
            title.textContent = "Check your booking";
            message.textContent = error.message;
        });
    } else if (pending && notice) {
        notice.hidden = false;
        notice.textContent = "Checking your last Stripe checkout...";
        confirmPayment().then(() => location.reload()).catch(error => { notice.textContent = error.message; });
    }
})();

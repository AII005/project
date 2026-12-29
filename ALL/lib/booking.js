const { paidEvent } = require("./stripe");

// Reuse the same checks for the browser and the signed Stripe notification.
module.exports = function booking(session, id) {
    const meta = session.metadata || {};
    const event = paidEvent(Number(meta.eventId));
    const viaLink = Boolean(event?.checkout && session.payment_link === event.checkout.linkId);
    if (session.id !== id || session.mode !== "payment" || meta.app !== "EVENTIFY" || !event ||
        (!viaLink && (!meta.reference || meta.reference !== session.client_reference_id))) {
        return { error: "This checkout does not belong to EVENTIFY.", code: 400 };
    }
    if (session.status !== "complete" || session.payment_status !== "paid") {
        return { status: session.status === "expired" ? "expired" : "unpaid" };
    }
    const items = session.line_items;
    const line = items?.data?.[0];
    const quantity = line?.quantity;
    const unit = Math.round(event.price * 100);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10 || (!viaLink && quantity !== Number(meta.quantity)) ||
        items.has_more || items.data.length !== 1 || line.price?.unit_amount !== unit ||
        session.currency !== "try" || session.amount_total !== unit * quantity) {
        return { error: "The Stripe order does not match the ticket price or quantity.", code: 409 };
    }
    const reference = viaLink ? "EV-" + session.id.slice(-16).toUpperCase() : meta.reference;
    return { status: "paid", reference, eventId: event.id, eventTitle: event.title, quantity, total: session.amount_total, currency: session.currency };
};

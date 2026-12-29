const { randomUUID } = require("node:crypto");
const { paidEvent, send, stripe, stripeError } = require("../lib/stripe");

module.exports = async function createCheckout(req, res) {
    if (req.method !== "POST") return send(res, 405, { error: "POST required." });
    if (req.headers["content-type"]?.split(";")[0] !== "application/json") {
        return send(res, 415, { error: "JSON required." });
    }
    const { eventId, quantity } = req.body || {};
    const event = paidEvent(eventId);
    if (!event) return send(res, 400, { error: "Select a paid event with an announced price." });
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return send(res, 400, { error: "Choose between 1 and 10 tickets." });
    }

    const deployment = process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
    const site = process.env.BASE_URL || (deployment && "https://" + deployment) || req.localOrigin;
    if (!site) return send(res, 503, { error: "Set BASE_URL to the EVENTIFY website address." });
    if (!URL.canParse(site)) return send(res, 503, { error: "Check the website address in BASE_URL." });
    const origin = new URL(site).origin;
    if (origin !== req.localOrigin && !origin.startsWith("https://")) return send(res, 503, { error: "Use HTTPS for the hosted website." });
    if (req.headers.origin && req.headers.origin !== origin) {
        return send(res, 403, { error: "Open EVENTIFY at its configured website address before checking out." });
    }

    const reference = "EV-" + randomUUID().replaceAll("-", "").slice(0, 16).toUpperCase();
    const metadata = { app: "EVENTIFY", reference, eventId, eventTitle: event.title, quantity };
    const fields = {
        mode: "payment",
        integration_identifier: "eventify_tickets_kpxsjmta",
        "adaptive_pricing[enabled]": false,
        "line_items[0][price_data][currency]": "try",
        "line_items[0][price_data][product_data][name]": event.title,
        "line_items[0][price_data][product_data][description]": event.categoryLabel + " · " + event.location,
        "line_items[0][price_data][unit_amount]": Math.round(event.price * 100),
        "line_items[0][quantity]": quantity,
        client_reference_id: reference,
        "payment_intent_data[description]": "EVENTIFY · " + event.title + " × " + quantity + " · " + reference,
        success_url: origin + "/payment-success.html?session_id={CHECKOUT_SESSION_ID}",
        cancel_url: origin + "/event-details.html?id=" + event.id + "&quantity=" + quantity + "&payment=cancelled#tickets"
    };
    for (const [key, value] of Object.entries(metadata)) {
        fields["metadata[" + key + "]"] = value;
        fields["payment_intent_data[metadata][" + key + "]"] = value;
    }
    try {
        const session = await stripe("", fields);
        if (new URL(session.url).origin !== "https://checkout.stripe.com") throw new Error("stripe");
        send(res, 200, { url: session.url, id: session.id });
    } catch (error) {
        stripeError(res, error);
    }
};

// Server only. The site never sends API credentials or prices from the browser.
const events = require("../js/event-data");

function paidEvent(id) {
    return events.find(event => event.id === id && !event.isFree && Number.isFinite(event.price) && event.price > 0);
}

function send(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(data));
}

function configured() {
    return /^(sk|rk)_test_[a-zA-Z0-9]+$/.test(process.env.STRIPE_SECRET_KEY || "");
}

async function stripe(path, fields) {
    if (!configured()) throw new Error("configuration");
    const headers = {
        Authorization: "Bearer " + process.env.STRIPE_SECRET_KEY,
        "Stripe-Version": "2026-12-16.endive"
    };
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions" + path, {
        method: fields ? "POST" : "GET",
        headers,
        body: fields ? new URLSearchParams(fields) : undefined,
        signal: AbortSignal.timeout(15000),
        redirect: "error"
    });
    if (response.status === 401 || response.status === 403) throw new Error("configuration");
    if (response.status === 404) throw new Error("missing");
    if (!response.ok) throw new Error("stripe");
    const session = await response.json();
    if (session.livemode !== false || !/^cs_test_[a-zA-Z0-9]+$/.test(session.id)) throw new Error("stripe");
    return session;
}

function stripeError(res, error) {
    if (error.message === "configuration") return send(res, 503, { error: "Check the server's Stripe sandbox key and Checkout permissions." });
    if (error.message === "missing") return send(res, 404, { error: "Checkout session not found in this sandbox." });
    send(res, 502, { error: "Could not reach Stripe. Please try again." });
}

module.exports = { paidEvent, send, configured, stripe, stripeError };

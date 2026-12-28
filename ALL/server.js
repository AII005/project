// EVENTIFY Stripe Test Checkout server
// Run: npm install && npm start
// Add your Stripe TEST secret key to .env (never put it in frontend code).
require("dotenv").config();
const express = require("express");
const Stripe = require("stripe");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const app = express();
const PORT = process.env.PORT || 4242;
const stripeKey = process.env.STRIPE_SECRET_KEY;

if (!stripeKey || !stripeKey.startsWith("sk_test_")) {
    console.error("Missing test key. Add STRIPE_SECRET_KEY=sk_test_... to .env");
    process.exit(1);
}
const stripe = new Stripe(stripeKey);
const root = __dirname;

// Read the authoritative shared event catalogue; the server never trusts
// the price or event title sent by the browser.
const eventContext = { window: {} };
vm.runInNewContext(
    fs.readFileSync(path.join(root, "js", "event-data.js"), "utf8"),
    eventContext
);
const events = eventContext.window.EVENTIFY_EVENTS || [];

app.use(express.json());
app.use(express.static(root));

// Make the project open directly at its homepage when the server starts.
app.get("/", (_req, res) => {
    res.sendFile(path.join(root, "homepage.html"));
});

app.get("/api/health", (_req, res) => {
    res.json({ ok: true, stripeConfigured: Boolean(stripeKey && stripeKey.startsWith("sk_test_")) });
});

app.post("/api/create-checkout-session", async (req, res) => {
    try {
        const eventId = Number(req.body.eventId);
        const quantity = 1; // Fixed quantity: one ticket per Stripe checkout.
        const event = events.find(item => item.id === eventId);

        if (!event) return res.status(404).json({ error: "Event not found." });
        if (event.isFree || !Number.isFinite(event.price) || event.price <= 0) {
            return res.status(400).json({ error: "This event does not require paid checkout." });
        }

        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            line_items: [{
                price_data: {
                    currency: "try",
                    product_data: {
                        name: event.title,
                        description: `${event.categoryLabel} · ${event.location}`
                    },
                    unit_amount: Math.round(event.price * 100)
                },
                quantity
            }],
            success_url: `${process.env.BASE_URL || `http://localhost:${PORT}`}/payment-success.html?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.BASE_URL || `http://localhost:${PORT}`}/event-details.html?id=${event.id}&payment=cancelled`,
            metadata: {
                eventId: String(event.id),
                eventTitle: event.title,
                quantity: String(quantity)
            }
        });

        res.json({ url: session.url });
    } catch (error) {
        console.error("Stripe Checkout error:", error.message);
        res.status(500).json({ error: "Stripe test checkout could not be created. Check the server key and Stripe account." });
    }
});

app.get("/api/session-status", async (req, res) => {
    try {
        const sessionId = String(req.query.session_id || "");
        if (!sessionId.startsWith("cs_test_")) {
            return res.status(400).json({ error: "Invalid test checkout session." });
        }
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        res.json({
            status: session.payment_status,
            eventTitle: session.metadata?.eventTitle || "EVENTIFY event",
            eventId: Number(session.metadata?.eventId || 0),
            quantity: Number(session.metadata?.quantity || 1),
            total: session.amount_total,
            currency: session.currency
        });
    } catch (error) {
        console.error("Stripe session verification error:", error.message);
        res.status(500).json({ error: "Could not verify the payment session." });
    }
});

app.listen(PORT, () => {
    console.log(`EVENTIFY is running at http://localhost:${PORT}`);
});

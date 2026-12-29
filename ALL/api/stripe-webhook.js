const { createHmac, timingSafeEqual } = require("node:crypto");
const { stripe, send, stripeError } = require("../lib/stripe");
const booking = require("../lib/booking");

function validSignature(body, header, secret) {
    const fields = header.split(",");
    const timestamp = fields.find(item => item.startsWith("t="))?.slice(2);
    if (!/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
    const expected = createHmac("sha256", secret).update(timestamp + ".").update(body).digest();
    return fields.some(field => /^v1=[0-9a-f]{64}$/.test(field) && timingSafeEqual(expected, Buffer.from(field.slice(3), "hex")));
}

module.exports = async function webhook(req, res) {
    if (req.method !== "POST") return send(res, 405, { error: "POST required." });
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret) return send(res, 503, { error: "Webhook signing secret missing." });
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
        size += chunk.length;
        if (size > 1024 * 1024) return send(res, 413, { error: "Request too large." });
        chunks.push(chunk);
    }
    const raw = Buffer.concat(chunks);
    if (!validSignature(raw, req.headers["stripe-signature"] || "", secret)) {
        return send(res, 400, { error: "Invalid signature." });
    }
    const event = JSON.parse(raw.toString("utf8"));
    const object = event.data?.object;
    const types = ["checkout.session.completed", "checkout.session.async_payment_succeeded", "checkout.session.async_payment_failed"];
    if (event.livemode !== false || !types.includes(event.type) || object?.metadata?.app !== "EVENTIFY" ||
        !/^cs_test_[a-zA-Z0-9]+$/.test(object.id)) return send(res, 200, { received: true });

    try {
        const session = await stripe("/" + object.id + "?expand[]=line_items");
        const order = booking(session, object.id);
        if (order.error) return send(res, order.code, { error: order.error });
        // Stripe stores the same booking reference even if the buyer closes the tab.
        if (order.status === "paid" && session.metadata.booking !== order.reference) {
            await stripe("/" + object.id, {
                "metadata[booking]": order.reference, "metadata[quantity]": order.quantity,
                "metadata[eventId]": order.eventId, "metadata[eventTitle]": order.eventTitle
            });
        } else if (order.status !== "paid" && event.type === "checkout.session.async_payment_failed") {
            await stripe("/" + object.id, { "metadata[booking]": "failed" });
        }
        send(res, 200, { received: true });
    } catch (error) {
        stripeError(res, error);
    }
};

const { send, stripe, stripeError } = require("../lib/stripe");
const booking = require("../lib/booking");

module.exports = async function sessionStatus(req, res) {
    if (req.method !== "GET") return send(res, 405, { error: "GET required." });
    const id = new URL(req.url, "http://localhost").searchParams.get("session_id");
    if (!/^cs_test_[a-zA-Z0-9]{1,200}$/.test(id)) return send(res, 400, { error: "Invalid checkout session." });
    try {
        const session = await stripe("/" + id + "?expand[]=line_items");
        const order = booking(session, id);
        send(res, order.code || 200, order);
    } catch (error) {
        stripeError(res, error);
    }
};

const { send, configured } = require("../lib/stripe");

module.exports = function health(req, res) {
    send(res, 200, { ok: true, stripeConfigured: configured() });
};

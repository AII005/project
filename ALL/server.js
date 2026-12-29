// Local server for the same functions used on the hosted site.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const createCheckout = require("./api/create-checkout-session");
const sessionStatus = require("./api/session-status");
const { configured, send } = require("./lib/stripe");
const health = require("./api/health");
const webhook = require("./api/stripe-webhook");

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png" };

async function handle(req, res) {
    const port = req.socket.localPort;
    const host = req.headers.host;
    if (!["localhost:" + port, "127.0.0.1:" + port].includes(host)) return send(res, 403, { error: "Local access only." });
    req.localOrigin = "http://" + host;
    const route = new URL(req.url, req.localOrigin).pathname;
    if (route === "/api/health") return health(req, res);
    if (route === "/api/stripe-webhook") return webhook(req, res);
    if (route === "/api/session-status") return sessionStatus(req, res);
    if (route === "/api/create-checkout-session") {
        let body = "";
        for await (const chunk of req) {
            body += chunk;
            if (body.length > 2048) return send(res, 413, { error: "Request too large." });
        }
        try { req.body = JSON.parse(body || "{}"); }
        catch { return send(res, 400, { error: "Invalid JSON." }); }
        return createCheckout(req, res);
    }

    // Serve only the public EVENTIFY pages and assets.
    const file = route === "/" ? "homepage.html" : decodeURIComponent(route.slice(1));
    if (!/^(?:[\w-]+\.html|favicon\.png|css\/[\w-]+\.css|js\/[\w-]+\.js|images\/[^/\\:]+\.(?:jpg|png))$/i.test(file)) {
        return send(res, 404, { error: "Not found." });
    }
    const contents = await fs.promises.readFile(path.join(__dirname, file)).catch(() => null);
    if (!contents) return send(res, 404, { error: "Not found." });
    res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()], "Referrer-Policy": "same-origin" });
    res.end(contents);
}

function createServer() {
    return http.createServer((req, res) => {
        handle(req, res).catch(() => send(res, 400, { error: "Invalid request." }));
    });
}

if (require.main === module) {
    const env = path.join(__dirname, ".env");
    if (fs.existsSync(env)) process.loadEnvFile(env);
    const port = Number(process.env.PORT || 4242);
    createServer().listen(port, "127.0.0.1", () => {
        console.log("EVENTIFY http://127.0.0.1:" + port);
        if (!configured()) console.log("Using hosted Stripe sandbox links. Live keys are disabled.");
    });
}
module.exports = createServer;

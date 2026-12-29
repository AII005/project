// No network calls to Stripe and no real credentials are used by these tests.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { createHmac } = require("node:crypto");
const createServer = require("../server");
const events = require("../js/event-data");
const TicketLinks = require("../js/ticket-links");
const booking = require("../lib/booking");
const originalFetch = global.fetch;
const server = createServer();
let base, form, session, stripeCalls = 0;
const id = "cs_test_checkout123";
const testKey = "rk_test_" + "fixture";

before(async () => {
    delete process.env.BASE_URL;
    delete process.env.VERCEL_URL;
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
    process.env.STRIPE_SECRET_KEY = testKey;
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    base = "http://127.0.0.1:" + server.address().port;
    global.fetch = async (url, options) => {
        stripeCalls++;
        assert.ok(url.startsWith("https://api.stripe.com/v1/checkout/sessions"));
        assert.equal(options.headers.Authorization, "Bearer " + testKey);
        if (options.method === "POST") {
            form = Object.fromEntries(options.body);
            if (url.endsWith("/" + id)) {
                session.metadata.booking = form["metadata[booking]"];
                return Response.json(session);
            }
            return Response.json({ id, livemode: false, url: "https://checkout.stripe.com/c/pay/" + id });
        }
        assert.ok(url.endsWith(id + "?expand[]=line_items"));
        return Response.json(session);
    };
});
after(() => { global.fetch = originalFetch; server.close(); });

const checkout = (eventId, quantity, origin = base) => originalFetch(base + "/api/create-checkout-session", {
    method: "POST", headers: { "Content-Type": "application/json", origin },
    body: JSON.stringify({ eventId, quantity, price: 1, total: 1, title: "Incorrect price" })
});
const status = (sessionId = id) => originalFetch(base + "/api/session-status?session_id=" + sessionId);

test("All paid events charge the catalogue unit price for 1, 3 and 10 tickets", async () => {
    const paid = events.filter(event => event.price > 0);
    for (const event of paid) {
        for (const n of [1, 3, 10]) {
            assert.equal((await checkout(event.id, n)).status, 200);
            assert.equal(form["line_items[0][price_data][unit_amount]"], String(event.price * 100));
            assert.equal(form["line_items[0][quantity]"], String(n));
            assert.equal(form["payment_intent_data[metadata][eventTitle]"], event.title);
            assert.equal(form["payment_intent_data[metadata][quantity]"], String(n));
            assert.equal(form["metadata[reference]"], form.client_reference_id);
            assert.ok(form.success_url.startsWith(base + "/payment-success.html?session_id="));
            assert.ok(form.cancel_url.includes("quantity=" + n));
        }
    }
});

test("Wrong quantities, free events, unknown events and cross-site checkout are rejected before contacting Stripe", async () => {
    const count = stripeCalls;
    for (const n of [undefined, 0, null, 11, -1, 1.1, "2", true, []]) assert.equal((await checkout(1, n)).status, 400);
    for (const event of events.filter(e => !e.price)) assert.equal((await checkout(event.id, 1)).status, 400);
    assert.equal((await checkout(9999, 1)).status, 400);
    assert.equal((await checkout(1, 1, "https://other.invalid")).status, 403);
    assert.equal((await status("cs_live_bad")).status, 400);
    assert.equal(stripeCalls, count);
});

test("Missing or live keys are rejected and server files cannot be downloaded", async () => {
    const count = stripeCalls;
    for (const key of ["", "sk_live_" + "fixture"]) {
        process.env.STRIPE_SECRET_KEY = key;
        assert.equal((await checkout(1, 1)).status, 503);
    }
    process.env.STRIPE_SECRET_KEY = testKey;
    assert.equal(stripeCalls, count);
    for (const path of ["/.env", "/server.js", "/lib/stripe.js", "/.git/config"]) {
        assert.equal((await originalFetch(base + path)).status, 404);
    }
});

test("Only a complete paid session with matching EVENTIFY metadata, quantity and amount can issue a booking", async () => {
    await checkout(1, 3);
    const reference = form.client_reference_id;
    session = {
        id, livemode: false, mode: "payment", status: "open", payment_status: "unpaid",
        currency: "try", amount_total: 165000, client_reference_id: reference,
        metadata: { reference, app: "EVENTIFY", eventId: "1", quantity: "3" },
        line_items: { data: [{ quantity: 3, price: { unit_amount: 55000 } }], has_more: false }
    };
    assert.deepEqual(await (await status()).json(), { status: "unpaid" });
    session.status = "complete";
    assert.deepEqual(await (await status()).json(), { status: "unpaid" });
    session.payment_status = "paid";
    const order = await (await status()).json();
    assert.equal(order.quantity, 3);
    assert.equal(order.total, 165000);
    assert.equal(order.reference, reference);
    assert.equal(order.status, "paid");
    session.amount_total = 55000;
    assert.equal((await status()).status, 409);
    session.amount_total = 165000;
    session.metadata.quantity = "2";
    assert.equal((await status()).status, 409);
    session.metadata.app = "Other";
    assert.equal((await status()).status, 400);
    session.livemode = true;
    assert.equal((await status()).status, 502);
});

test("Repeated redirects keep one three-ticket booking and still show its summary", async () => {
    const storage = new Map();
    const elements = { paymentTitle: {}, paymentMessage: {}, ticketSummary: {}, viewTickets: {} };
    const browser = vm.createContext({
        window: { EVENTIFY_EVENTS: events }, document: { addEventListener() {}, getElementById: name => elements[name] },
        location: { search: "?session_id=" + id }, URLSearchParams,
        localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
        fetch: async () => Response.json({ status: "paid", eventId: 1, reference: "EV-123", quantity: 3, total: 165000 })
    });
    vm.runInContext(fs.readFileSync(require.resolve("../js/main"), "utf8"), browser);
    browser.Eventify = browser.window.Eventify;
    for (let i = 0; i < 2; i++) {
        vm.runInContext(fs.readFileSync(require.resolve("../js/payment"), "utf8"), browser);
        await new Promise(resolve => setImmediate(resolve));
        assert.match(elements.ticketSummary.textContent, /3 tickets · 1,650 TL/);
    }
    const tickets = browser.Eventify.loadTickets();
    assert.equal(tickets.length, 1);
    assert.equal(tickets[0].quantity, 3);
    assert.equal(tickets[0].total, 1650);
});

test("Signed webhook checks the actual link quantity and handles duplicate deliveries", async () => {
    const secret = "local-test-signature";
    process.env.STRIPE_WEBHOOK_SECRET = secret;
    session = {
        id, livemode: false, mode: "payment", status: "complete", payment_status: "paid",
        currency: "try", amount_total: 165000, payment_link: events.find(e => e.id === 15).checkout.linkId,
        metadata: { app: "EVENTIFY", eventId: "15" },
        line_items: { data: [{ quantity: 3, price: { unit_amount: 55000 } }], has_more: false }
    };
    const body = JSON.stringify({ livemode: false, type: "checkout.session.completed", data: { object: session } });
    const now = Math.floor(Date.now() / 1000);
    function deliver(t, key) {
        const digest = createHmac("sha256", key).update(t + "." + body).digest("hex");
        return originalFetch(base + "/api/stripe-webhook", {
            method: "POST", headers: { "stripe-signature": "t=" + t + ",v1=" + digest }, body
        });
    }
    const count = stripeCalls;
    assert.equal((await deliver(now, "incorrect")).status, 400);
    assert.equal((await deliver(now - 360, secret)).status, 400);
    assert.equal(stripeCalls, count);
    assert.equal((await deliver(now, secret)).status, 200);
    assert.equal(form["metadata[quantity]"], "3");
    assert.equal((await deliver(now, secret)).status, 200);
    assert.equal(stripeCalls, count + 3);
    assert.match(session.metadata.booking, /^EV-/);
});

test("Each priced event has its own test link and all other events have none", () => {
    const paid = events.filter(event => event.price > 0);
    assert.equal(new Set(paid.map(e => e.checkout.url)).size, paid.length);
    for (const event of events) {
        if (event.price > 0) {
            assert.equal(event.checkout.price, event.price);
            assert.ok(event.checkout.url.startsWith("https://buy.stripe.com/test_"));
        } else {
            assert.equal(event.checkout, undefined);
        }
    }
});

test("Every paid event uses a different link for each quantity and never falls back to one", () => {
    for (const event of events.filter(e => e.price > 0)) {
        const links = Array.from({ length: 10 }, (_, i) => TicketLinks.find(event, i + 1));
        assert.equal(links[0].url, event.checkout.url);
        assert.equal(new Set(links.map(link => link.url)).size, 10);
        assert.equal(new Set(links.map(link => link.linkId)).size, 10);
        for (const link of links) assert.ok(link.url.startsWith("https://buy.stripe.com/test_"));
        for (const n of [0, 1.5, 11]) assert.equal(TicketLinks.url(event, n, "DEMO-123"), null);
    }
    const show = events.find(e => e.id === 34);
    assert.equal(TicketLinks.url(show, 2, "DEMO-123"),
        "https://buy.stripe.com/test_00w14n0R1bYd8et6Y6a7C0O?client_reference_id=E34-DEMO-123");
    assert.equal(TicketLinks.find({ ...show, price: 999 }, 2), null);
});

test("A shared Stripe link is matched to the event, quantity and unit price", () => {
    const show = events.find(e => e.id === 15);
    const stripeSession = {
        id, mode: "payment", status: "complete", payment_status: "paid", currency: "try",
        metadata: { app: "EVENTIFY", kind: "ticket_quantity_v1", quantity: "3" },
        payment_link: TicketLinks.find(show, 3).linkId, client_reference_id: "E15-DEMO-123",
        amount_total: 165000, line_items: { data: [{ quantity: 3, price: { unit_amount: 55000 } }] }
    };
    assert.equal(booking(stripeSession, id).eventId, 15);
    assert.equal(booking({ ...stripeSession, client_reference_id: "E34-DEMO-123" }, id).code, 400);
    assert.equal(booking({ ...stripeSession, payment_link: TicketLinks.find(show, 2).linkId }, id).code, 400);
    assert.equal(booking({ ...stripeSession, amount_total: 55000 }, id).code, 409);
});

test("Standalone checkout sends the selected quantity to Stripe and My Tickets, even with popups blocked", async () => {
    function element() {
        return {
            children: [], classList: { add() {}, toggle() {} },
            append(...items) { this.children.push(...items); },
            addEventListener(name, fn) { this[name] = fn; },
            setAttribute() {}, replaceChildren() {}
        };
    }
    const scripts = {};
    for (const file of ["main", "ticket-links", "details", "payment", "account"]) {
        scripts[file] = new vm.Script(fs.readFileSync(require.resolve("../js/" + file), "utf8"));
    }
    function page(name, hash, storage) {
        const html = fs.readFileSync(require.resolve("../" + name + ".html"), "utf8");
        const nodes = Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m => [m[1], element()]));
        const ctx = vm.createContext({
            EVENTIFY_EVENTS: events, URLSearchParams, crypto: require("node:crypto").webcrypto,
            location: { protocol: "file:", search: "?id=15", hash, assign(url) { this.next = url; } },
            history: { replaceState(a, b, value) { ctx.location.hash = value; } },
            localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
            document: { getElementById: key => nodes[key], addEventListener() {}, createElement: element, createTextNode: String },
            addEventListener() {}, bootstrap: { Tab: { getOrCreateInstance: node => ({ show() { node.shown = true; } }) } }
        });
        ctx.window = ctx;
        scripts.main.runInContext(ctx);
        scripts["ticket-links"].runInContext(ctx);
        if (name === "profile") {
            scripts.payment.runInContext(ctx);
            scripts.account.runInContext(ctx);
        }
        return { ctx, nodes };
    }
    for (const [eventId, quantity, total, blocked] of [[15, 3, 1650, false], [34, 2, 2000, false], [34, 2, 2000, true], [15, 10, 5500, true]]) {
        const { ctx, nodes } = page("event-details", "", new Map());
        ctx.location.search = "?id=" + eventId;
        const popup = { location: { replace(url) { this.next = url; } } };
        ctx.open = () => blocked ? null : popup;
        Object.assign(nodes.ticketQuantity, { value: "1", options: Array(10) });
        scripts.details.runInContext(ctx);
        nodes.ticketQuantity.value = String(quantity);
        nodes.ticketQuantity.change();
        assert.equal(nodes.totalLabel.textContent, ctx.Eventify.formatMoney(total));
        await nodes.reserveBtn.click();
        assert.ok(ctx.location.next.startsWith("profile.html#tickets-tab?"));
        const hash = ctx.location.next.slice("profile.html".length);
        const storage = new Map();
        const profile = page("profile", hash, storage);
        assert.equal(profile.ctx.location.hash, "#tickets-tab");
        assert.equal(profile.nodes["tickets-tab"].shown, true);
        assert.equal(profile.nodes.ticketCount.textContent, quantity);
        assert.equal(profile.nodes.demoNotice.hidden, false);
        const [ticket] = profile.ctx.Eventify.loadTickets();
        assert.equal(ticket.status, "Demo");
        assert.equal(ticket.eventId, eventId);
        assert.equal(ticket.quantity, quantity);
        assert.equal(ticket.total, total);
        const url = blocked ? profile.nodes.openCheckout.href : popup.location.next;
        const selected = events.find(e => e.id === eventId);
        assert.equal(url, TicketLinks.url(selected, quantity, ticket.reference));
        assert.notEqual(url.split("?")[0], selected.checkout.url);
        assert.equal(page("profile", hash, storage).ctx.Eventify.loadTickets().length, 1);
        assert.equal(page("profile", "#tickets-tab", storage).nodes.ticketCount.textContent, quantity);
        const invalid = hash.replace("quantity=" + quantity, "quantity=11");
        assert.equal(page("profile", invalid, new Map()).ctx.Eventify.loadTickets().length, 0);
    }
});

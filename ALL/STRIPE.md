# EVENTIFY classroom checkout

## Demo without a server

1. Open `homepage.html` in a browser with internet access. Choose a paid event such as **Live Music Night**.
2. Select 1–10 tickets and click **Pay**. Stripe opens with the selected quantity and total. The EVENTIFY tab opens **My Tickets**. If the tab was blocked, use **Open Stripe checkout** in My Tickets.
3. For three Live Music Night tickets, check that the total is **3 × 550 TL = 1,650 TL**. Use Stripe's test Visa `4242 4242 4242 4242`, a future expiry and a three-digit test CVC. Never enter real card details.
4. Sign in to the linked Stripe account in test mode. Open [Payments](https://dashboard.stripe.com/test/payments) to show the successful transaction, or [Payment Links](https://dashboard.stripe.com/test/payment-links) to show the event links.

Standalone checkout immediately saves the selection as **Demo** in the browser. The demo remains if you cancel. Check Stripe for the actual test payment. Refreshing My Tickets does not duplicate the entry. Free reservations stay marked **Registered**.

Single tickets use the event’s original test link. For 2–10 tickets, `js/ticket-links.js` selects a fixed Stripe link by unit price and quantity. Events with equal prices share these links, so the checkout can say **EVENTIFY · Event tickets**. The Stripe client reference includes the event ID and demo booking reference. Never substitute a single-ticket link for a missing quantity.

## Website checkout with My Tickets

Serve the `ALL` folder with Node.js 22.13+ using `npm start`, or deploy it as a Vercel project with `ALL` as its root. The local website is at `http://127.0.0.1:4242`. No package install is needed.

- Keep a restricted Stripe test key for the same sandbox in the server secret store as `STRIPE_SECRET_KEY`. Grant permission to create, read and update Checkout Sessions and read the related line items. For local testing, the server also reads an ignored `.env` file. Never put keys in HTML, browser scripts, chat or Git.
- Set `BASE_URL` to the exact public HTTPS origin when using a custom domain. Use the same origin when opening the site.
- For automatic confirmation, register `https://your-domain.example/api/stripe-webhook` with the actual domain as a Stripe test event destination for `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `checkout.session.async_payment_failed`. Store the signing secret as `STRIPE_WEBHOOK_SECRET`. The handler verifies signatures and records the booking reference in Stripe. Configure and test this endpoint before relying on automatic fulfillment.

With the server key configured, select the quantity on EVENTIFY and pay on Stripe. The server verifies the order. The return page saves the booking in **My Profile → My Tickets** for that browser. Reopening My Tickets checks the last pending checkout if the return page was missed. This classroom project has no shared user database and rejects live keys.

Run `npm test` to check the booking logic with simulated Stripe responses. If an event price changes, replace its corresponding test link in `js/event-data.js` before using standalone checkout again.

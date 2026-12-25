# ELVORA Store — demonstration storefront

**ELVORA — Designed for the Journey.**

A responsive storefront concept for ELVORA, an affordable-premium brand direction spanning DRIVE and VOYAGE collections. Built with Next.js App Router, React and TypeScript.

## Included
- Responsive homepage and DRIVE / VOYAGE collection navigation
- Product catalogue and individual product detail pages
- Browser-local demonstration cart and wishlist
- Search, category filtering and price sorting
- About, Contact, FAQ and draft policy pages
- INR price formatting and illustrative sample catalogue
- Supabase starter schema with row-level security policies
- Environment-variable template and GitHub Actions typecheck/build workflow
- Public admin-preview route protection

## Current operating status

This repository is a **demonstration storefront, not a live online shop**.

- Product records, names, descriptions and prices are illustrative.
- Product artwork is placeholder styling, not verified product photography.
- Cart and wishlist data are stored only in the visitor's browser.
- The contact form saves a demo message in the current browser only; it does not send email or submit to a server.
- Checkout is disabled. No orders are created and no payments are collected.
- The public `/admin` route is redirected to an information page. There is no production admin system.
- Supabase and Razorpay are not connected to a live project/account.

Do not collect real customer information or represent this demo as accepting orders.

## Local development

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Validation commands:

```bash
npm run typecheck
npm run build
```

The site can render in demo mode without backend credentials.

## Environment variables

See `.env.example`. Only public Supabase URL/client keys may use a `NEXT_PUBLIC_` prefix. Service-role keys, payment secrets and webhook secrets must remain server-side and must never be committed to Git or exposed in browser code.

## Database starter

`supabase/schema.sql` is a starting point, not a complete production backend. Review it in a separate Supabase project before applying it. The project still needs trusted server-side admin authorization, tested policies, order-creation endpoints, inventory handling, audit logging, backups and operational monitoring.

## Payments and orders

There is no checkout integration in this demo. A future Razorpay implementation must create payment orders on the server, calculate prices from trusted database records, verify payment signatures server-side, validate webhook signatures and process events idempotently. Never trust an amount or payment status supplied by the browser.

An eligible adult/business owner must manage provider accounts, identity checks, billing and business/legal setup where required. Start with test mode; do not enable live payments until the business and integration are properly reviewed.

## Before a real launch

- Confirm trademark and domain availability for ELVORA; this repository does not establish legal name clearance.
- Select real suppliers and products, and verify specifications, stock, pricing and product imagery rights.
- Establish business ownership, applicable registrations and tax treatment.
- Connect and secure a dedicated database and authenticated admin system.
- Implement server-side checkout, payment verification, order management and customer notifications.
- Configure shipping, serviceable locations, delivery charges and returns.
- Publish business-specific privacy, terms, cancellation, refund and shipping policies.
- Add a monitored customer-support channel and test the complete purchase journey.

Have the operating business and appropriately qualified professionals review launch requirements. Do not add real customer data to this demo.

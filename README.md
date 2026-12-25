# ELVORA Store — full-stack starter

A premium storefront starter for **ELVORA — Designed for the Journey.** Built with Next.js App Router, TypeScript, Tailwind CSS 4, Supabase-ready schema and Razorpay dependency for a future server-side payment integration.

## What's included
- Responsive storefront with DRIVE and VOYAGE collections
- Product detail pages and local demo cart
- Shop, About, Contact, FAQ and draft policy pages
- Browser-local admin dashboard preview (not secured; demo data only)
- INR display and sample catalogue
- Supabase SQL schema with row-level security policies
- Environment variable template and deployment metadata

## Important launch status
This is a **starter implementation**, not a live production store. Sample product records/images are illustrative, cart is browser-local, and checkout is intentionally disabled. No payment is captured and no orders are created. Before accepting orders, configure real products, verified product imagery, delivery/return terms, support contact, Supabase project, authenticated admin roles, server-side order creation, Razorpay order creation + signature verification + webhook verification, tax invoices, privacy/consumer disclosures and shipping integration. Have an eligible adult/business owner manage provider accounts and legal/business setup where required.

## Local setup
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local`.
3. Run `npm install`.
4. Run `npm run dev` and open `http://localhost:3000`.\n5. Run `npm run typecheck` to validate TypeScript.

The site renders in demo mode without Supabase or payment credentials. `NEXT_PUBLIC_SUPABASE_*` values are public client credentials only. Never put the Supabase service-role key or Razorpay secret in a `NEXT_PUBLIC_` variable or browser code.

## Admin preview\nOpen `/admin` to explore the dashboard UI. It has no authentication, uses only local browser demo data, and must not be used for real orders or customer information. Do not expose it as a production admin panel.\n\n## Supabase setup
1. Create a Supabase project in the appropriate region.
2. Review and run `supabase/schema.sql` in the SQL editor.
3. Add the project URL and publishable/anon key to `.env.local`.
4. Keep the service-role key server-only. Do not expose it to client components.
5. Implement server-side admin authorization using trusted server-side roles, not editable user metadata.

## Payments
Use Razorpay test credentials first. The production flow must create the payment order on the server, verify the returned signature on the server, verify webhook signatures, and update order state idempotently. Never trust a client-submitted amount or a browser success redirect. Live payments are not implemented in this starter.

## Deployment
Push the repository to GitHub and import it into Vercel. Set environment variables in Vercel before enabling backend routes. Add the production site URL and provider webhook URL only after deployment is verified.

## Brand / content checklist
- Confirm ELVORA trademark clearance and domain/social availability before launch.
- Replace sample images with licensed images of actual goods.
- Confirm product specifications, prices, shipping charges, taxes, return/refund policy and customer support details.
- Add privacy policy, terms, shipping policy and cancellation policy reviewed for the operating business.

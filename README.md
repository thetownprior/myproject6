# Seraphtek + Keel

This repository contains the Seraphtek technology-support site and the Keel business-automation offer.

## Brand structure

- **Seraphtek** — residential and business IT support.
- **Keel** — a separate, clearly labeled automation offer focused on missed-call text-back and estimate follow-up.

## Routes

- `/` — main Seraphtek landing page
- `/residential` — home IT services
- `/commercial` — business IT services
- `/services` — Keel automation offers
- `/pricing` — Keel planning tiers and scope
- `/how-it-works`, `/industries`, `/about`, `/contact`, `/faq`
- `/pay` and `/legal/*`

## Local development

Requires Node.js 22 or a compatible current Node release.

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
```

The existing `vercel.json`, Vite/TanStack configuration, route manifest, service catalog, and payment/calendar links are retained. Deploy the repository through Vercel's Git integration or import the project ZIP into a new GitHub repository and connect it to Vercel.

## Notes

- Published prices and Stripe/Calendly destinations are retained from the source project.
- Keel planning prices are labeled as planning figures, not market averages or guaranteed quotes.
- Forms, chat, and integrations should be tested in the connected Vercel deployment before directing customers to the site.

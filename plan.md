# myproject6 redesign plan

## Direction

A calm frontier/editorial service site: near-black ink, paper-white Keel surfaces, signal-blue action color, Fraunces for confident display type, and Sora for operational clarity. The experience should feel like a small expert practice rather than a generic agency template.

Core principles:
- Make the first screen decisive: one sentence, one primary action, one live proof panel.
- Replace long inventories with progressive disclosure: tabs, filters, accordions, and step-through demos.
- Keep Seraphtek and Keel distinct but visually related through shared shell, spacing, and typography.
- Treat pricing, scope, and limitations as trust-building product UI, not footnotes.

Information architecture:
- Home: split hero, live service-mode switcher, RISE method, rates, Keel walkthrough, booking/contact.
- Residential: hourly cards plus searchable/category-filtered service menu.
- Commercial: audit-first hero, expandable job families, filtered known-jobs menu.
- Keel Services: live offer switcher between current and next services, with workflow preview.
- Pricing: tier switcher with updated plan details and scope notes.
- Industries / How it works / FAQ / Contact: compact page-specific interactions instead of long static lists.

Implementation:
- Refresh shared CSS tokens, surfaces, buttons, motion, typography, and responsive layout.
- Update Shell, shared card/button primitives, and request form chrome.
- Add reusable interactive primitives for segment controls, searchable/filterable menus, and step viewers.
- Preserve existing Stripe, Calendly, mailto, localStorage, auth bridge, and chat behavior.
- Keep route set unchanged; add `public/manus-routes.json` for all current pages.

# Development Workflow — Khmer Table

## Milestone 0 — Repository and requirement audit
- Inspect existing app, package manager, scripts, dependencies, hooks, and conventions.
- Confirm whether Next.js, database, ORM, authentication, and tests already exist.
- Record gaps; do not replace the skeleton's guardrails.
- Review PRD/BRD/FRD and list unresolved business decisions.

## Milestone 1 — Design foundation
- Establish design tokens and Khmer-capable typography.
- Build responsive header/footer, locale switcher, buttons, forms, cards, and feedback states.
- Create homepage with clearly labelled demo content.
- Verify mobile and Khmer text layout.

## Milestone 2 — Menu
- Build categories, listing, search/filter, detail, bilingual content, images, and availability.
- Connect menu admin CRUD.
- Add tests for locale fallback and unavailable products.

## Milestone 3 — Cart and checkout
- Cart persistence and option handling.
- Server-side price/fee calculation.
- Checkout validation and idempotent order creation.
- Store immutable order item snapshots.
- Start with an explicitly configured payment method; do not fake payment confirmation.

## Milestone 4 — Admin order operations
- Authentication and role permissions.
- Order queue, filters, detail, and valid state transitions.
- Audit sensitive status changes.

## Milestone 5 — Reservations
- Public reservation request.
- Admin review and status management.
- Capacity/conflict logic based on owner-approved rules.

## Milestone 6 — Payment integration
- Confirm merchant/provider and obtain official integration docs.
- Implement server-side provider adapter and verified webhook/callback.
- Test duplicate, delayed, invalid-signature, and failed callbacks.

## Milestone 7 — Hardening and launch
- Security review, accessibility, mobile, performance, backups, monitoring.
- Confirm legal pages, privacy/retention, domain, real content, and operational policies.
- Run production build and end-to-end tests.

## Per-task loop
Understand → Plan → Implement → Test → Review diff → Update docs → Report.

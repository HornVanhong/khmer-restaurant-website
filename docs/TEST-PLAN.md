# Test Plan — Khmer Table

## Test areas
1. Locale: Khmer/English switching, persistence, fallback, Khmer font rendering.
2. Responsive UI: mobile menu, menu cards, cart, checkout, admin tables.
3. Menu: category filtering, search, unavailable dishes, bilingual fields.
4. Cart: add/remove/update, options, persistence, stale price handling.
5. Checkout: invalid phone, missing address for delivery, duplicate submission, price tampering.
6. Orders: valid/invalid state transitions, unique references, item snapshots.
7. Reservations: invalid date/time, capacity conflicts, duplicate requests.
8. Authorization: unauthenticated access, role restrictions, IDOR, direct API calls.
9. Payments: invalid signatures, duplicate callbacks, pending/failed/paid/refund state handling.
10. Admin: menu CRUD, order queue, reservation updates, audit logs.

## Required security tests
- User A cannot read or modify User B's order.
- Customer cannot call admin mutations.
- Staff role cannot grant itself admin access.
- Client cannot submit a lower item price or altered total.
- Forged payment callback cannot mark an order paid.
- Public endpoints resist basic abuse through rate limiting where appropriate.

## Release gate
Do not launch until critical flows pass, known high-severity security issues are resolved, real business content is approved, and payment/order policies are confirmed.

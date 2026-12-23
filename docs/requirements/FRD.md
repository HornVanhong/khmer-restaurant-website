# Functional Requirements Document (FRD)
## Khmer Table

| ID | Area | Requirement | Priority |
|---|---|---|---|
| FR-001 | Locale | Customer can switch between Khmer and English. | Must |
| FR-002 | Home | Display approved restaurant story, featured dishes, and CTAs. | Must |
| FR-003 | Menu | Browse dishes by category and availability. | Must |
| FR-004 | Menu | Show bilingual dish name/description, image, and price. | Must |
| FR-005 | Cart | Add, update quantity, remove items, and retain cart during navigation. | Must |
| FR-006 | Checkout | Collect name, Cambodian phone, and fulfillment details. | Must |
| FR-007 | Checkout | Recalculate item totals and fees on server. | Must |
| FR-008 | Orders | Create order with unique public reference and immutable item snapshots. | Must |
| FR-009 | Orders | Show customer order confirmation and status. | Must |
| FR-010 | Admin | Require authenticated, authorized staff access. | Must |
| FR-011 | Admin | Staff can filter, view, and update order status. | Must |
| FR-012 | Menu Admin | Authorized staff can create/update/archive categories and dishes. | Must |
| FR-013 | Menu Admin | Manage bilingual content, price, image, and availability. | Must |
| FR-014 | Reservation | Customer can submit a reservation request. | Must |
| FR-015 | Reservation Admin | Staff can confirm, reject, and complete reservations. | Must |
| FR-016 | Settings | Admin can manage verified contact details and opening hours. | Should |
| FR-017 | Payments | Payment state is tracked separately from order state. | Must |
| FR-018 | Payments | Never mark payment successful without trusted verification. | Must |
| FR-019 | Reporting | Admin can view order and sales summaries for a selected period. | Should |
| FR-020 | Audit | Record sensitive admin changes with actor and timestamp. | Should |
| FR-021 | Contact | Show approved phone, social, address, and map details. | Should |
| FR-022 | Promotions | Admin can configure time-bound discount rules. | Could |

## Key validation rules
- Reject invalid or missing required checkout fields.
- Validate Cambodian phone numbers using a documented accepted format; do not assume every number begins with one prefix.
- Verify product is active and available at checkout.
- Validate option IDs and prices against server-side records.
- Reject negative quantities and quantities above configured limits.
- Recalculate discounts, fees, and totals on the server.
- Validate reservation date/time against opening hours and configured availability.
- Sanitize/validate uploaded image type, size, and access.
- Check authorization on every admin action and customer-owned resource.

## State models
### Order status
`PENDING` → `CONFIRMED` → `PREPARING` → `READY` → `COMPLETED`

Additional terminal/exception states: `REJECTED`, `CANCELLED`.

Transitions must be controlled by role and business rules. Record every transition.

### Payment status
`UNPAID`, `PENDING_VERIFICATION`, `PAID`, `FAILED`, `REFUNDED`, `PARTIALLY_REFUNDED`.

Payment status is independent from order status.

### Reservation status
`PENDING`, `CONFIRMED`, `REJECTED`, `CANCELLED`, `COMPLETED`, `NO_SHOW`.

## Acceptance criteria examples
- A user can switch locale without losing the current menu/cart context.
- A dish unavailable for ordering cannot be added to a new cart.
- Tampering with client-submitted price/total does not change the server-calculated order total.
- An unauthenticated user cannot access admin pages or admin APIs.
- A staff member without the required permission cannot change menu prices or staff roles.
- A payment remains unverified until a trusted provider confirmation is validated.
- Reservation conflicts are detected or flagged according to the configured capacity rules.

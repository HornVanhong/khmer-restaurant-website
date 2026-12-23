# Business Requirements Document (BRD)
## Khmer Table

## 1. Business context
The restaurant needs a digital channel to communicate its brand, publish a bilingual menu, receive orders and reservation requests, and support day-to-day staff operations.

## 2. Business objectives
- Strengthen restaurant visibility and trust.
- Make menu and restaurant information available in Khmer and English.
- Reduce manual handling of phone/chat orders where online ordering is enabled.
- Improve visibility of order and reservation status for staff.
- Maintain accurate menu prices and availability.

## 3. Stakeholders
- Restaurant owner/business sponsor — approves policies, menu, brand, and launch.
- Restaurant manager — manages day-to-day operations.
- Kitchen/order staff — prepares orders and updates progress.
- Customer — browses, orders, and books.
- Development team — designs, implements, tests, and operates the platform.
- Payment provider — processes/validates payments if integrated.

## 4. Business rules to confirm
1. Whether online ordering is available for delivery, pickup, dine-in, or all.
2. Delivery boundaries, fee calculation, and minimum order.
3. Operating hours, order cutoff, holidays, and temporary closure behavior.
4. Whether prices include tax/service charge.
5. Accepted payment methods and refund/cancellation policy.
6. Whether KHQR is static or dynamic and how payment confirmation is verified.
7. Reservation capacity, time slots, duration, deposits, and cancellation rules.
8. Staff roles and which roles can change prices, issue refunds, or manage users.
9. Data retention and customer communication consent.
10. Whether the business expects multiple branches.

## 5. Business constraints
- Must support Khmer Unicode and English.
- Must be usable on common mobile devices and slower mobile connections.
- Must not rely on unverified payment claims.
- Must not publish placeholder restaurant details as real information.
- Payment provider and merchant onboarding may constrain launch timing.

## 6. Operational assumptions
All unconfirmed business information is a placeholder. The owner must approve content and operational rules before production launch.

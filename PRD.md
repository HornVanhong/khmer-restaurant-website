# Product Requirements Document (PRD)
## Khmer Table — Cambodian Restaurant Platform

**Status:** Draft for implementation planning  
**Brand name:** Not decided; “Khmer Table” is a temporary placeholder  
**Market:** Cambodia; initial city/service area must be confirmed  
**Languages:** Khmer and English

## 1. Product vision
Create a premium, easy-to-use digital experience for a Cambodian restaurant. Customers should be able to discover the restaurant, explore Khmer dishes, order food, request a table reservation, and contact the restaurant. Staff should manage menu content, orders, reservations, and customer-facing settings from a secure admin dashboard.

## 2. Goals
1. Present Cambodian cuisine through a contemporary premium brand.
2. Make menu discovery and ordering straightforward on mobile.
3. Support Khmer and English throughout the customer experience.
4. Give staff a single place to manage orders, menu availability, and reservations.
5. Prepare the payment workflow for an approved Cambodian payment provider/KHQR integration.
6. Build a maintainable foundation that can grow beyond the first restaurant location if required.

## 3. Non-goals for the first release
- Multi-vendor marketplace.
- Native iOS/Android applications.
- Automated driver dispatch or live GPS tracking.
- Loyalty points, subscriptions, or complex CRM.
- Payment processing without a confirmed merchant/provider integration.
- Multi-branch support unless confirmed as a launch requirement.

## 4. Target users
- **Guest customer:** browses menu and restaurant information.
- **Ordering customer:** places pickup/delivery orders and checks order progress.
- **Reservation customer:** submits a table booking request.
- **Staff:** reviews and updates orders and reservations.
- **Menu manager:** maintains dishes, categories, prices, images, and availability.
- **Administrator:** manages staff access and restaurant settings.

## 5. Core customer journeys
### 5.1 Discover restaurant
Home → About/Story → Menu → Dish details → Contact or order.

### 5.2 Place an order
Choose language → Browse/filter menu → Add items/options → Cart → Select fulfillment method → Enter contact/address → Review server-calculated total → Submit order → Receive reference/status.

### 5.3 Reserve a table
Choose date/time → Guest count → Contact details → Special request → Submit → Receive pending/confirmed response.

### 5.4 Staff handles order
Staff login → Orders queue → Open order → Confirm/reject → Update preparation/ready/completed state → Customer sees current status.

## 6. Functional requirements
### Public website
- Responsive home page with restaurant introduction, featured dishes, calls to action, and contact details.
- About/story page.
- Menu listing with categories, search/filter, availability, images, bilingual names/descriptions, and prices.
- Dish detail view with options/add-ons where configured.
- Gallery section.
- Contact page with verified phone, social links, opening hours, and map/location only after supplied.
- Language switcher with persistent locale preference.
- SEO metadata and shareable page metadata.

### Online ordering
- Cart supports quantity changes, item removal, and configured options.
- Checkout collects customer name, Cambodian phone number, fulfillment method, and required delivery details.
- Pickup and delivery are supported only where the restaurant has configured them.
- Delivery fee, minimum order, service charge, tax, and discount rules are configurable and disclosed before submission.
- Totals are recalculated and validated on the server.
- Order confirmation page shows order reference and current status.
- Customer can look up status using a secure reference mechanism; do not expose orders by guessable sequential IDs.
- Prevent duplicate submissions with idempotency protection.
- Record an immutable snapshot of purchased item names, prices, quantities, and options.

### Payment
- Initial release may support cash on delivery/pickup if the business chooses.
- KHQR is a planned integration, pending merchant/provider details.
- Payment status must be distinct from order status.
- A displayed QR code or uploaded receipt is not proof of payment.
- Verify provider callback/webhook signatures and transaction identifiers before marking paid.
- Keep payment provider secrets server-side.

### Reservations
- Reservation request captures date, time, party size, name, phone, and optional note.
- Admin can approve, reject, or mark completed/no-show.
- Prevent or flag conflicts based on configured table capacity/availability.
- Show clear timezone and reservation status.
- Exact booking rules, time slots, duration, and deposit policy require restaurant confirmation.

### Admin dashboard
- Protected login and role-based authorization.
- Overview metrics with clearly defined date range and metric calculation.
- Order queue with filters and status updates.
- Menu/category CRUD, image management, price, availability, and bilingual content.
- Reservation list/calendar and status management.
- Customer/order history with appropriate access restrictions.
- Restaurant settings: name, logo, contact, address, opening hours, supported locales, currency display, fulfillment methods, fees.
- Staff roles and permissions.
- Audit trail for sensitive administrative actions.

## 7. UX and visual requirements
- Modern Khmer Luxury identity.
- Deep forest green, warm ivory, dark walnut/brown, restrained antique gold.
- Realistic, high-quality Cambodian food photography.
- Premium editorial layout, clear typography, generous spacing.
- Khmer-capable fonts and verified Khmer line-height/wrapping.
- Mobile-first menu and checkout.
- Accessible keyboard navigation, visible focus, labelled inputs, and sufficient contrast.
- Respect reduced-motion settings.
- Every interactive flow includes loading, empty, error, success, and disabled states.

## 8. Localization and money
- `km` and `en` are supported locales.
- Khmer and English content must be editable for menu items.
- Primary price display is USD by default, subject to owner confirmation.
- Optional KHR display is informational until an exchange-rate and rounding policy is approved.
- Store canonical monetary values consistently; never use floating-point arithmetic for financial totals.
- Define whether tax/service charge is included or added before launch.

## 9. Analytics and reporting
Initial admin metrics: order count, gross sales, average order value, popular menu items, and reservation count. Define whether cancelled/refunded orders are excluded and what timestamp determines the reporting date.

## 10. Success measures
- Customer can find a dish and submit a valid order on mobile.
- Staff can manage the complete order lifecycle.
- Customer can submit a reservation request.
- All customer-facing core screens work in Khmer and English.
- No unauthorized user can access admin functions or another customer's order data.
- Checkout totals are calculated on the server and are reproducible from stored order snapshots.

## 11. Open decisions
- Final restaurant name, logo, brand assets.
- Actual address, phone, opening hours, and service area.
- Menu, bilingual descriptions, prices, categories, add-ons, food/allergen information.
- Delivery zones, delivery fees, minimum order, pickup rules.
- Currency and KHR display/exchange policy.
- Tax/service charge and discount rules.
- Payment provider, KHQR merchant setup, webhook documentation.
- Reservation time slots, table capacity, duration, deposit/cancellation policy.
- Staff roles and operational workflow.
- Hosting, domain, privacy policy, terms, and data retention.

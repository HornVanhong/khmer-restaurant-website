# Modern Khmer Luxury — Complete UI/UX Design Specification

**Project:** Khmer Table / ខ្មែរ ថេប៊ល *(temporary brand placeholder)*  
**Scope:** Static UI Only — No backend, database, authentication, or live payment/KHQR verification  
**Locales:** Khmer (`km`) & English (`en`)  
**Source:** Gemini (UI/UX Designer) Phase 1 Specification — Canonical Shared Reference for Codex (Frontend Developer)

> **Content & Placeholder Rule (`AGENTS.md` / `PRD.md`):** All business facts—restaurant name, Phnom Penh address, phone numbers, Telegram handle, opening hours, testimonials, dish pricing, and KHQR previews—must be visibly labelled as **Sample / Demo Content** and stored in centralized config/data files so they can be replaced cleanly later.

---

## 1. Visual Direction & Brand Ethos

*Modern Khmer Luxury* evokes contemporary Phnom Penh heritage villas: dark teak and walnut joinery, unbleached linen and warm stone ivory, deep botanical banana-leaf greens, hand-thrown stoneware, and restrained antique brass/gold inlays.
- **Embrace:** Architectural whitespace (`64px–112px` section rhythm), `1px` hairline rules instead of heavy box borders, photography-first editorial framing (`4:3`, `4:5`, `16:9`), and crisp tabular numerals (`tabular-nums`) for prices.
- **Avoid:** Heavy *Kbach* ornamental borders, temple silhouette clip-art, glossy metallic gradients, thick drop shadows, and SaaS-style boxed card clutter.

---

## 2. Design System Summary

See [`docs/DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) for the complete token table, CSS custom properties, WCAG contrast rules, Khmer typography specifications, spacing, radii, shadows, and motion rules.

Key anchors:
- **Canvas:** Warm Ivory `#FAF7F2`, Crisp Linen `#FFFFFF`, Stone Ivory `#F2ECE1`, Warm Sand `#EAE1D3`
- **Brand Anchors:** Deep Forest Green `#122B22` (hover `#1A3D30`), Dark Walnut `#2C1E16`
- **Antique Gold:** Hairlines/icons `#B08D44`, AA-compliant gold ink on ivory `#856522`, luminous gold on dark `#D4B46E`
- **Typography (`next/font/google`):** `Cormorant_Garamond` + `Plus_Jakarta_Sans` (English) paired with `Noto_Serif_Khmer` + `Kantumruy_Pro` (Khmer), with dynamic `<html lang="km|en">`, `letter-spacing: 0` for Khmer, and elevated Khmer line-height (`1.55–1.85`).

---

## 3. Homepage Layout (`/`)

Structured as a calm, alternating editorial rhythm of **Warm Ivory (`#FAF7F2`)**, **Deep Forest (`#122B22`)**, and **Stone Ivory (`#F2ECE1`)** bands:

1. **Global Sticky Header (`76px` desktop / `64px` mobile):**
   - Left: Brand wordmark placeholder (`Khmer Table` / `ខ្មែរ ថេប៊ល`) + subtle `Sample` tag.
   - Center: `Home`, `Menu`, `About`, `Gallery`, `Contact` (active link gets `1px` bottom `--accent-gold` bar).
   - Right: Segmented `ខ្មែរ | EN` switcher, compact `USD / KHR` informational display toggle, Bag icon + live item count pill, primary `Reserve a Table` button.
2. **Hero Section (Split Architectural Composition):**
   - Left column: Gold-ink eyebrow (`CONTEMPORARY CAMBODIAN DINING • PHNOM PENH [SAMPLE]`), `text-hero` headline, concise 2-line story subtitle, primary CTA `Explore Menu` + secondary CTA `Reserve a Table`.
   - Right column: High-resolution `4:5` hero food composition (Fish Amok in banana leaf / stoneware table setting) framed cleanly with `4px` radius and a hairline antique-gold caption rule.
3. **Featured Khmer Dishes Band (`--bg-canvas`):**
   - Header row: Section title left, `View Full Menu →` link + `Sample Menu & Demo Pricing` subtle pill right.
   - 3-column (desktop) editorial grid featuring **Fish Amok**, **Beef Lok Lak**, and **Nom Banh Chok** (borderless image-first cards with bilingual title, 2-line description, USD demo price + optional `≈ ៛` hint, and `+ Add` mock interaction).
4. **Restaurant Story Band (`--bg-surface-muted`):**
   - Asymmetric 12-col split: `5 cols` vertical `4:5` dining-room/ingredient portrait + `7 cols` editorial narrative, pulled quote framed by top/bottom `1px` `--accent-gold` rules, and `Read Our Story` link to `/about`.
5. **Chef & Culinary Philosophy Band (`--brand-forest` dark anchor):**
   - Full-bleed Deep Forest Green canvas with `--text-inverse` typography and `--accent-gold-bright` accents.
   - 3 clean columns separated by `--border-dark` hairlines highlighting *Fresh Pound Kroeung*, *Slow-Simmered Broths*, and *Seasonal Mekong Produce* (clearly culinary-philosophy placeholders without fabricated chef awards).
6. **Curated Gallery Preview (`--bg-canvas`):**
   - 4-image editorial mosaic (mixing `4:5` and `3:2` crops, `24px` gap) with subtle hover zoom and `Explore Gallery →` link to `/gallery`.
7. **Guest Impressions (`--bg-surface-muted`):**
   - Explicit eyebrow badge: `SAMPLE TESTIMONIALS — DEMO CONTENT`.
   - 3 borderless quote columns separated by `1px` vertical hairlines, attributed to clearly marked sample guests.
8. **Location, Opening Hours & Footer (`--bg-canvas` info band + `--brand-forest` Footer):**
   - 2-column info strip: `[Sample Address Placeholder — Phnom Penh]`, `[Sample Daily Hours]`, `[Sample Phone & Telegram]`, plus `Book a Table` & `Contact & Map` CTAs.
   - 4-column Dark Forest Footer: Brand note + demo disclaimer, Navigation, Sample Hours & Address, Sample Contact + muted link to `/admin` (*Admin Visual Foundation Preview*).

---

## 4. Menu Page Layout (`/menu`)

Designed for fast mobile discovery without visual clutter:
1. **Editorial Page Header:** Page title (`Our Menu` / `មុខម្ហូប`) + compact notice bar explaining **USD Sample Prices** (with optional informational KHR toggle, `Demo rate: 1 USD ≈ 4,100 ៛`).
2. **Sticky Filter & Search Toolbar (`top-[76px]`):**
   - Horizontal scrollable category chips (`All`, `Signature Mains`, `Curries & Soups`, `Noodles`, `From the Grill`, `Starters`, `Desserts & Drinks`) with `--brand-forest` active fill.
   - Search input (`48px` height) matching against both Khmer and English dish names/descriptions, with clear (`×`) button.
   - Subtle `Available only` toggle switch.
3. **Menu Grid:**
   - Desktop `3 cols` (`28px` gap), Tablet `2 cols` (`24px` gap), Mobile `1 col` (`16px` gap).
   - Must showcase: **Fish Amok**, **Beef Lok Lak**, **Nom Banh Chok**, **Kuy Teav**, **Khmer Red Curry**, and **Khmer Grilled Beef**, plus sample starters/drinks/desserts (including at least 1 `Unavailable` item to demonstrate disabled state).
   - **Card Anatomy (Borderless Editorial):**
     - `4:3` photo (`rounded-[4px]`) with at most 1 top-left badge (`Recommended` or `Popular`) or a soft ivory scrim + `Unavailable` pill when out of stock.
     - Active-locale dish name (`H3`) + subtle secondary-locale name directly beneath (`13px`, `--text-tertiary`).
     - 2-line description (`line-clamp-2 pb-1`).
     - Footer row: Integer-formatted USD demo price (`$12.50` + optional `≈ 51,250 ៛`) left; `+ Add` button (switches to inline `[- 1 +]` stepper when in cart) right.
4. **Required States:**
   - **Loading:** Warm ivory skeleton matching `4:3` media + 3 shimmer bars.
   - **Empty Search/Filter:** Centered minimalist icon, bilingual message (`No dishes match your filter`), and `Reset Filters` secondary button.

---

## 5. Food Detail Page (`/menu/[slug]`)

1. **Top Breadcrumb:** `Menu / Signature Mains / Fish Amok` (`14px`, `--text-secondary`, keyboard accessible).
2. **2-Column Hero Split (Desktop `7 + 5 cols` / Mobile stacked):**
   - **Left:** Large `4:3` primary food photograph + optional secondary angle thumbnails.
   - **Right:**
     - Badges row (`Recommended`, `Sample Price`, or `Unavailable`).
     - Bilingual dish titles (Primary locale `H1`, secondary locale `18px` muted).
     - Prominent price (`$14.00 USD` + optional informational KHR).
     - Culinary description & heritage context paragraph.
     - **Dietary & Allergen Note Box (`--bg-surface-muted`):** Sample allergen & dietary notes.
     - **Interactive Mock Option Groups (updating button total in integer cents):**
       - *Spice Level* (Single-select radio pills: `Mild`, `Medium`, `Khmer Authentic`)
       - *Portion / Add-ons* (Checkboxes: `Steamed Jasmine Rice +$1.50`, `Extra Kroeung Sauce +$1.00`)
       - *Special Kitchen Note* (Optional `48px` input, Khmer-safe `line-height: 1.75`)
     - **Purchase Row:** `Quantity Stepper` (`min 1`) + Full-width `Add to Cart` primary button (`disabled` with `"Currently Unavailable"` label if item is out of stock).
3. **Related Dishes Strip:** 3 complementary dishes below a `1px` `--border-subtle` divider.

---

## 6. About (`/about`), Gallery (`/gallery`), & Contact (`/contact`) Pages

### About Us (`/about`)
- **Editorial Opening:** Full-width Stone Ivory band with centered narrow reading column (`max-w-[760px]`): philosophy of modernizing Cambodian hospitality without losing heritage flavors.
- **2-Column Craft & Sourcing Narrative:** Alternating image (`4:5`) and text blocks covering *Kampot Pepper & Palm Sugar*, *Morning Market Herbs*, and *Architectural Dining Room* (sample conceptual copy, zero invented awards).
- **Culinary Team / Chef Portrait Band (Placeholder):** 2–3 portrait cards (`3:4` aspect) with `[Sample Chef Profile]` role & philosophy quote.
- **Closing CTA:** Split callout to `Explore the Menu` and `Reserve a Table`.

### Gallery (`/gallery`)
- **Header & Filter Tabs:** Category pills (`All`, `Signature Cuisine`, `Dining Room & Architecture`, `Craft & Ingredients`).
- **Editorial Grid:** Asymmetric editorial layout alternating `4:5`, `3:2`, and `16:9` frames (`24px` gap) with understated bilingual captions.
- **Accessible Lightbox Modal:** Full-screen Dark Forest backdrop (`rgba(18,43,34,0.92)`) with centered image, bilingual caption, `Prev` / `Next` arrow buttons, `Esc` to close, arrow-key navigation, and proper focus return.

### Contact (`/contact`)
- **Explicit Placeholder Banner:** All address, phone, Telegram, and hours are sample placeholders awaiting owner confirmation.
- **2-Column Layout:** Contact details + Telegram/Social placeholder buttons + static styled map placeholder frame (no invented real coordinates) on left; Static Inquiry Form (Name, Cambodian Phone/Email, Topic, Message, simulated submit confirmation) on right.

---

## 7. Reservation (`/reservations`), Cart (`/cart`), Checkout (`/checkout`), & Admin Foundation (`/admin`)

### Table Reservations (`/reservations`)
- **Top Notice Banner (`--status-info-bg`):** *"Static UI Preview — Reservation requests are simulated locally in your browser and are not connected to live table booking yet."*
- **2-Column Layout (`7 + 5 cols`):**
  - **Left (Interactive Static Form):** Party Size (`1–12+ Guests`), Date Picker (prevents past dates client-side; clearly shows **Asia/Phnom Penh (ICT, UTC+7)** timezone), Time Slot pills (*Lunch* & *Dinner* sample slots), Seating Preference (`Main Dining Hall`, `Quiet Courtyard [Sample]`, `No Preference`), Full Name + Cambodian Phone (`0...` / `+855...`) + Special Requests textarea, `Request Table (Demo)` CTA.
  - **Right (Info Rail):** Sample Opening Hours card, Sample Booking Policy note, and Sample Telegram/Phone fallback.
- **Success State:** Confirmation card showing mock reference `RES-DEMO-0412`, `PENDING` amber status pill, submitted summary, and `Modify / New Demo Request` action.

### Cart (`/cart` + Slide-over `CartDrawer`)
- Persisted in React state / `localStorage` across `km`/`en` switches.
- Line items showing thumbnail, bilingual title, selected option chips, unit price, `[- 1 +]` stepper, remove button, and line subtotal.
- Summary panel: Subtotal (USD + optional informational KHR), explicit note *"Delivery fees & final totals will be calculated server-side"*, and `Proceed to Checkout` CTA.
- **Empty Cart State:** Warm prompt + `Explore Menu` button.

### Checkout (`/checkout`)
- **Top Warning Banner (`--status-warning-bg`):** *"Phase 1 Static Preview — No real order is submitted and no payment is charged."*
- **Left Column (`7 cols`):**
  1. **Fulfillment Method:** Segmented radio cards (`Pickup [Sample]` vs `Delivery [Sample Zone]`). Selecting `Delivery` reveals Street Address, Sangkat/Khan placeholder select, and Landmark/Gate Note inputs (required validation).
  2. **Customer Contact:** Full Name + Cambodian Phone (`0...` / `+855...` multi-prefix validation).
  3. **Payment Method Preview:**
     - `Cash on Pickup / Delivery`
     - `KHQR Preview (Not Live)` — Selecting this reveals a **clearly watermarked `DEMO ONLY — NOT A LIVE PAYMENT QR` static placeholder card** explaining explicitly: *"In production, payment status remains `PENDING_VERIFICATION` / `UNPAID` until a verified provider callback confirms the transaction."* Never implies a QR scan or screenshot marks an order paid.
- **Right Column (`5 cols` Sticky Summary):** Itemized snapshot preview, quantity/options, sample subtotal, explicit `Sample Delivery Fee: TBD` line, and `Place Demo Order` CTA.
- **Demo Order Confirmation View:** Displays generated reference `KT-DEMO-8921`, **Order Status: `PENDING`** and **Payment Status: `UNPAID`** as two separate badges (per `FRD.md` FR-017/FR-018), item snapshot summary, and `Back to Menu` button.

### Visual Foundation for Future Admin Dashboard (`/admin`)
- Isolated in `(admin)` route group (`src/app/(admin)/admin/`) with an explicit banner: **Static Visual Foundation — No Auth or Live Data**.
- Fixed `240px` Deep Forest (`--brand-forest`) sidebar + `64px` Ivory topbar + `--bg-canvas` workspace.
- 4 crisp KPI summary cards (`tabular-nums`), mock Order Queue with separate `OrderStatus` and `PaymentStatus` columns, mock Menu table, and mock Reservation table.

---

## 8. Responsive Desktop, Tablet & Mobile Specifications

| Breakpoint | Layout Grid & Navigation | Key Page Adaptations | Touch & Typography Rules |
|---|---|---|---|
| **Mobile (`< 768px`, tested at `375px`)** | `4 cols`, `16px` gutter, `20px` outer padding. `64px` topbar (`Brand` + compact `ខ្មែរ/EN` + `Cart` + `Menu Drawer`). | Single-column food grids; horizontal scrollable category pills; sticky bottom actions where helpful; stacked form sections. | Min `44×44px` tap targets; `48px` input heights; Khmer body `15px` @ `1.75` line-height; zero horizontal page overflow. |
| **Tablet (`768px–1023px`, tested at `768px`)** | `8 cols`, `24px` gutter, `32px` outer padding. | 2-column menu & gallery grids; 2-column footer; stacked or clean 2-col forms. | Tablet-safe drawer width (`420px`); `24px` card breathing room. |
| **Desktop (`>= 1024px`, tested at `1280px+`)** | `12 cols`, `28px` gutter, `max-w-7xl` (`1280px`), `760px` prose measure. Full `76px` sticky header. | 3-column menu grid; `7+5` split on Food Detail, Reservations & Checkout; asymmetric gallery mosaic; `420px` slide-over Cart Drawer; `240px` admin foundation sidebar. | Hover zoom (`1.03x`) & gold underlines only under `(hover: hover)` and `prefers-reduced-motion: no-preference`. |

---

## 9. Component Specifications & Guidance for Codex

- **Zero Hardcoded Strings:** All UI copy lives in typed `src/i18n/en.ts` and `src/i18n/km.ts` enforcing a shared `TranslationDictionary` interface.
- **Integer Money Only:** Store all prices/option add-ons as integer USD cents (`priceCents`). Keep informational KHR display (`DEMO_KHR_PER_USD = 4100`, configurable) in `src/lib/currency.ts` clearly labelled **Approx. Demo**.
- **Cambodian Phone Validation (`src/lib/validation.ts`):** Accept both `0` + 8–9 digits and `+855` + 8–9 digits across telecom prefixes.
- **Separation of Order & Payment States:** `OrderStatus` and `PaymentStatus` must remain separate typed badges and never be merged.

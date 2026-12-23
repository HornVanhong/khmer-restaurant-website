# Modern Khmer Luxury — Complete UI/UX Design Specification

**Project:** Khmer Table / ខ្មែរ ថេប៊ល *(temporary brand placeholder)*  
**Scope:** Static UI Only — No backend, database, authentication, or live payment/KHQR verification  
**Locales:** Khmer (`km`) & English (`en`)  
**Source:** Gemini (UI/UX Designer) Phase 1 Specification — Canonical Shared Reference for Codex (Frontend Developer)  
**Canonical Repo Sources Consolidated:** `docs/MODERN-KHMER-LUXURY-UI-SPEC.md`, `docs/DESIGN-SYSTEM.md`, `docs/IMPLEMENTATION-PLAN.md`, and `AGENTS.md`

> **Content & Placeholder Rule (`AGENTS.md` / `PRD.md`):** All business facts—restaurant name, Phnom Penh address, phone numbers, Telegram handle, opening hours, testimonials, dish pricing, and KHQR previews—must be visibly labelled as **Sample / Demo Content** and stored in centralized config/data files so they can be replaced cleanly later.

---

## 1. Visual Direction & Brand Ethos

*Modern Khmer Luxury* evokes contemporary Phnom Penh heritage villas: dark teak and walnut joinery, unbleached linen and warm stone ivory, deep botanical banana-leaf greens, hand-thrown stoneware, and restrained antique brass/gold inlays.
- **Embrace:** Architectural whitespace (`64px–112px` section rhythm), `1px` hairline rules instead of heavy box borders, photography-first editorial framing (`4:3`, `4:5`, `16:9`), and crisp tabular numerals (`tabular-nums`) for prices.
- **Avoid:** Heavy *Kbach* ornamental borders, temple silhouette clip-art, glossy metallic gradients, thick drop shadows, and SaaS-style boxed card clutter.

---

## 2. Design System, Color Palette, CSS Variables & Typography

*(Consolidated in full from `docs/MODERN-KHMER-LUXURY-UI-SPEC.md` and `docs/DESIGN-SYSTEM.md`)*

### Key Anchors Summary
- **Canvas:** Warm Ivory `#FAF7F2`, Crisp Linen `#FFFFFF`, Stone Ivory `#F2ECE1`, Warm Sand `#EAE1D3`
- **Brand Anchors:** Deep Forest Green `#122B22` (hover `#1A3D30`), Dark Walnut `#2C1E16`
- **Antique Gold:** Hairlines/icons `#B08D44`, AA-compliant gold ink on ivory `#856522`, luminous gold on dark `#D4B46E`
- **Typography (`next/font/google`):** `Cormorant_Garamond` + `Plus_Jakarta_Sans` (English) paired with `Noto_Serif_Khmer` + `Kantumruy_Pro` (Khmer), with dynamic `<html lang="km|en">`, `letter-spacing: 0` for Khmer, and elevated Khmer line-height (`1.55–1.85`).

### 2.1 Color System & CSS Custom Properties (`:root`)

```css
:root {
  /* Surfaces (Light / Warm Ivory Canvas) */
  --bg-canvas: #FAF7F2;          /* Warm Ivory — primary page background */
  --bg-surface: #FFFFFF;         /* Crisp Linen — elevated cards/drawers/modals */
  --bg-surface-muted: #F2ECE1;   /* Stone Ivory — secondary bands, input fills, skeletons */
  --bg-surface-warm: #EAE1D3;    /* Sand — subtle hover/selected tint */

  /* Brand Anchors (Deep Forest & Dark Walnut) */
  --brand-forest: #122B22;       /* Deep Forest Green — dark sections, primary CTAs, admin rail */
  --brand-forest-hover: #1A3D30; /* Forest Hover */
  --brand-forest-soft: #E6ECE9;  /* Soft Sage Wash — subtle positive/selected bg */
  --brand-walnut: #2C1E16;       /* Dark Walnut — primary ink/headings, dark cards */
  --brand-walnut-muted: #5C4B41; /* Warm Umber — secondary body copy */

  /* Restrained Antique Gold Accents */
  --accent-gold: #B08D44;        /* Antique Gold — 1px hairline rules, decorative accents, icons >=24px */
  --accent-gold-ink: #856522;    /* Deep Antique Gold — AA-compliant small text/badges on ivory */
  --accent-gold-bright: #D4B46E; /* Luminous Gold — text/accents on deep forest/walnut */
  --accent-gold-tint: #F6EFE0;   /* Pale Gold Wash — Recommended badge bg */

  /* Text Hierarchy (Light Surface) */
  --text-primary: #1F1712;       /* Espresso Ink (~15.8:1 on #FAF7F2) */
  --text-secondary: #5A4A40;     /* Muted Walnut (~7.1:1 on #FAF7F2) */
  --text-tertiary: #76675D;      /* Warm Taupe — captions/demo notes (~4.8:1 on #FAF7F2) */
  --text-inverse: #FAF7F2;       /* Ivory on Dark (~14.5:1 on #122B22) */
  --text-inverse-muted: #D6CFC3; /* Muted Ivory on Forest/Walnut (~9.8:1 on #122B22) */

  /* Borders & Hairlines */
  --border-subtle: #E4DDD0;      /* Standard 1px hairline */
  --border-strong: #C9BCAE;      /* Input default border / active divider */
  --border-dark: rgba(250, 247, 242, 0.16); /* Hairline on dark forest/walnut */

  /* Semantic Status Tokens */
  --status-success-bg: #E7F0EB;
  --status-success-ink: #1B4D36;
  --status-warning-bg: #F9F0DC;
  --status-warning-ink: #7A5410;
  --status-danger-bg: #F9E6E4;
  --status-danger-ink: #8C2620;
  --status-info-bg: #E8EEF2;
  --status-info-ink: #22465C;
  --status-neutral-bg: #ECE7DF;
  --status-neutral-ink: #4F443D;

  /* Radii */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-pill: 9999px;

  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(31, 23, 18, 0.05);
  --shadow-md: 0 12px 28px rgba(31, 23, 18, 0.08);
  --shadow-drawer: -12px 0 40px rgba(18, 43, 34, 0.16);

  /* Motion */
  --ease-luxury: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 160ms;
  --duration-base: 280ms;
  --duration-slow: 420ms;
}
```

### 2.2 Contrast & Accessibility Rules
- On `#FAF7F2` / `#FFFFFF`: use `--text-primary`, `--text-secondary`, or `--accent-gold-ink` (`>= 4.7:1`). Never use `#B08D44` for small text on ivory.
- On `#122B22` / `#2C1E16`: use `--text-inverse`, `--text-inverse-muted`, or `--accent-gold-bright` (`~7.4:1`).
- Focus ring: `2px solid var(--accent-gold-ink)` (light) / `2px solid var(--accent-gold-bright)` (dark) with `2px` offset.
- Keyboard accessibility, visible focus states, labelled form controls, and WCAG contrast compliance are required across all components and pages.
- All transitions/animations must degrade cleanly under `@media (prefers-reduced-motion: reduce)`.

### 2.3 Typography (`next/font/google`)
1. **English Display:** `Cormorant_Garamond` (`400, 500, 600`, italic `400`, `--font-en-display`)
2. **English Body & UI:** `Plus_Jakarta_Sans` (`400, 500, 600, 700`, `--font-en-sans`, `tabular-nums`)
3. **Khmer Display:** `Noto_Serif_Khmer` (`500, 600, 700`, `--font-km-display`)
4. **Khmer Body & UI:** `Kantumruy_Pro` (`400, 500, 600, 700`, `--font-km-sans`)

### 2.4 Khmer Script Safeguards
- Set `<html lang="km">` or `<html lang="en">` dynamically.
- **Always** use `letter-spacing: 0` (`tracking-normal`) and normal casing on Khmer text—never `uppercase` or `tracking-widest`.
- Khmer line-heights: `1.55–1.65` for display headings, `1.75–1.85` for body, buttons, and inputs.
- Avoid fixed single-line heights with `overflow-hidden`; add `pb-1` on `line-clamp-2` Khmer blocks.
- Keep Khmer font weights in `400–700`.

### 2.5 Type Scale (Desktop / Mobile)
- **Hero:** EN `56px / 36px` (`1.08`) | KM `44px / 30px` (`1.55`)
- **H1:** EN `42px / 30px` (`1.15`) | KM `34px / 26px` (`1.55`)
- **H2:** EN `32px / 24px` (`1.22`) | KM `26px / 22px` (`1.60`)
- **H3:** EN `22px / 19px` (`1.30`) | KM `20px / 18px` (`1.65`)
- **Body Large:** EN `18px / 16px` (`1.60`) | KM `17px / 16px` (`1.80`)
- **Body Default:** EN `16px / 15px` (`1.60`) | KM `15.5px / 15px` (`1.75`)
- **UI / Price:** `14px` (`1.45` EN / `1.70` KM)
- **Eyebrow:** EN `12px` uppercase `tracking-[0.14em]` | KM `13px` normal case `tracking-normal`

### 2.6 Component State Standards
Every interactive component must implement:
- **Default**, **Hover**, **Focus-visible** (`2px` outline ring), **Active** (`scale-[0.99]` on buttons), **Disabled** (`opacity-45 cursor-not-allowed`), **Loading** (skeleton shimmer or `aria-busy="true"` spinner), **Empty**, and **Error** (`--status-danger-ink` + explicit inline message).
- All transitions/animations must degrade cleanly under `@media (prefers-reduced-motion: reduce)`.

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

---

## 10. Engineering, Static-Phase & Implementation Rules

*(Consolidated from `docs/IMPLEMENTATION-PLAN.md` and `AGENTS.md`)*

### 10.1 Strict Static UI Boundaries (Phase 1–6)
- **Out of Scope:** No `/api/*` routes, no PostgreSQL/Prisma, no authentication enforcement, no real KHQR payment verification or webhooks, no real order/reservation persistence, and no external third-party integrations.
- **In Scope:** Typed mock data (`src/data/*`), read-only selectors (`src/lib/mock-services.ts`), typed domain contracts (`src/types/*`), `en`/`km` translation dictionaries (`src/i18n/*`), integer minor-unit USD pricing (`priceCents`) with configurable informational demo KHR display (`DEMO_KHR_PER_USD = 4100`), and `localStorage`-backed `LocaleContext` & `CartContext`.

### 10.2 AI Collaboration & Conflict-Prevention Rules
- **Gemini (UI/UX Designer & Reviewer):** Maintains design specifications in `docs/`, reviews visual consistency, Khmer/English typography, and responsive layouts.
- **Codex (Frontend Developer):** Implements Next.js + TypeScript + Tailwind CSS in `src/` following the approved Gemini specs, builds reusable components, runs checks, and fixes bugs.
- **Single Source of Truth:** Both agents read `AGENTS.md`, `PRD.md`, `FRD.md`, `docs/MODERN-KHMER-LUXURY-UI-SPEC.md`, `docs/DESIGN-SYSTEM.md`, and `docs/IMPLEMENTATION-PLAN.md`.
- **Conflict Prevention:** Keep design decisions in `docs/` and code in `src/`. Never have two agents edit the same files concurrently. Never overwrite existing documentation or discard uncommitted work.

### 10.3 Target Architecture (`src/`)

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx                  # next/font/google, LocaleProvider, CartProvider
│   ├── (public)/
│   │   ├── layout.tsx              # Header, CartDrawer, Footer, skip-to-content
│   │   ├── page.tsx                # Homepage
│   │   ├── menu/
│   │   │   ├── page.tsx            # Menu listing, categories, search, availability
│   │   │   └── [slug]/page.tsx     # Food detail view, options, add-to-cart
│   │   ├── about/page.tsx          # About Us & culinary philosophy
│   │   ├── gallery/page.tsx        # Gallery with filter & keyboard lightbox
│   │   ├── reservations/page.tsx   # Static table reservation request UI
│   │   ├── contact/page.tsx        # Sample contact, hours, map placeholder, static inquiry
│   │   ├── cart/page.tsx           # Full Cart page
│   │   └── checkout/page.tsx       # Static Checkout + clearly non-live Demo KHQR preview
│   └── (admin)/
│       └── admin/
│           ├── layout.tsx          # Isolated static Admin visual shell
│           └── page.tsx            # Sample KPIs, mock Order/Menu/Reservation tables
├── components/
│   ├── ui/                         # Button, Badge, Input, Select, Textarea, DemoNotice, StatusPill, Skeleton, Toast, EmptyState
│   ├── layout/                     # Header, MobileNav, LanguageSwitcher, CurrencyToggle, Footer
│   ├── home/                       # HeroSection, FeaturedDishes, StorySection, ChefPhilosophy, GalleryPreview, TestimonialsSection, LocationHoursSection
│   ├── menu/                       # DishCard, MenuClient, DishDetailClient, RelatedDishes
│   ├── cart/                       # CartDrawer, CartItemRow, QuantityStepper, CartSummary
│   ├── checkout/                   # CheckoutClient, KhqrDemoPreview
│   ├── reservations/               # ReservationClient
│   ├── gallery/                    # GalleryClient
│   ├── contact/                    # ContactClient
│   └── admin-foundation/           # AdminShell, AdminDashboardClient
├── context/
│   ├── LocaleContext.tsx
│   └── CartContext.tsx
├── data/
│   ├── restaurant.ts
│   ├── categories.ts
│   ├── dishes.ts
│   ├── gallery.ts
│   ├── testimonials.ts
│   └── admin-mock.ts
├── i18n/
│   ├── types.ts
│   ├── en.ts
│   ├── km.ts
│   └── helpers.ts
├── lib/
│   ├── cn.ts
│   ├── currency.ts
│   ├── validation.ts
│   └── mock-services.ts
└── types/
    ├── locale.ts
    ├── menu.ts
    ├── cart.ts
    ├── order.ts
    ├── reservation.ts
    └── restaurant.ts
```

### 10.4 Non-Negotiable Workflow & Definition of Done (`AGENTS.md` & `docs/IMPLEMENTATION-PLAN.md`)
1. Inspect the existing repository before changing anything; preserve its conventions, dependencies, hooks, scripts, and existing working features.
2. Read the relevant requirements and acceptance criteria before implementation.
3. Keep customer-facing pages and admin routes clearly separated.
4. Keep secrets out of code; never invent restaurant address, opening hours, delivery zones, prices, food claims, awards, or reviews (use clearly marked sample content until supplied).
5. Support Khmer Unicode correctly; test Khmer fonts, line-height, wrapping, and mobile layouts.
6. Phased verification checklist:
   - Setup & Design Tokens: Next.js App Router + strict TypeScript + Tailwind CSS, CSS variables, Khmer & English Google Fonts, local food photography in `public/images/`.
   - Core Primitives & Navigation: `LocaleContext`, `CartContext`, `i18n`, `currency.ts`, `validation.ts`, `ui/*`, `Header`, `CartDrawer`, `Footer`.
   - Public Pages: `/`, `/menu`, `/menu/[slug]`, `/about`, `/gallery`, `/reservations`, `/contact`, `/cart`, `/checkout`.
   - Admin Foundation: `/admin` isolated visual foundation with explicit static preview disclaimer and separate `OrderStatus` + `PaymentStatus` badges.
   - Verification: Run `npx tsc --noEmit`, `npm run lint`, and `npm run build`, plus responsive layout (`375px`, `768px`, `1280px+`) and Khmer rendering checks. Never claim a test or check passed unless it was actually run and passed.

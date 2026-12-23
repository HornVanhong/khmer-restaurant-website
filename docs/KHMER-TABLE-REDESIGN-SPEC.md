# Khmer Table — Premium Restaurant Redesign Specification

**Role:** Design Director & Senior Frontend Design Architect  
**Project:** Khmer Table / ខ្មែរ ថេប៊ល *(temporary placeholder brand)*  
**Status:** Design Specification — Awaiting Owner Approval Before Implementation  
**Scope:** Visual & Structural Redesign of Existing Static Next.js Website (No backend/API changes, no invented restaurant facts, preserve all existing functionality)  
**Visual Reference:** `uploaded_media_1798020604329.jpg` (Dark Cinematic Luxury Hero → Warm Ivory Editorial Transition)  
**Locales:** English (`en`) & Khmer (`km`)

---

## Phase 1 — Audit of the Existing Website

### 1.1 Repository Structure & Architecture Inspected
- **Framework & Dependencies (`package.json`):** Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.5` (`@tailwindcss/postcss`), `lucide-react` `1.96.0`. No external UI libraries are installed or required.
- **Layouts & Routing:**
  - `src/app/layout.tsx`: Root layout loading 4 Google Fonts (`Cormorant_Garamond`, `Plus_Jakarta_Sans`, `Noto_Serif_Khmer`, `Kantumruy_Pro`) and wrapping `<SiteProvider>`.
  - `src/app/(web)/layout.tsx`: Public layout wrapping `<Shell>{children}</Shell>`.
  - Public routes: `/`, `/menu`, `/menu/[slug]` (`generateStaticParams`), `/about`, `/gallery`, `/reservations`, `/contact`, `/cart`, `/checkout`.
  - Admin route: `/admin` (`src/app/admin/page.tsx`) rendered outside `(web)` without the public `Header`/`Footer`.
- **State, Localization, Currency & Data:**
  - `src/context/site.tsx` (`SiteProvider`, `useSite`): Manages `locale` (`'en' | 'km'`, persisted in `localStorage['kt-locale']`, syncs `document.documentElement.lang` and `document.title` via `titleForPath`), `currency` (`'USD' | 'KHR'`), and `cart` (`CartLine[]` with `{ id, slug, quantity, options: { spice, rice, sauce, note } }`, persisted in `localStorage['kt-cart']`).
  - `src/i18n/copy.ts`: Centralized bilingual dictionary (`copy.en`, `copy.km`), `c(locale, key)`, `categoryLabel()`, `spiceLabel()`, `titleForPath()`, `reservationTimeLabel()`.
  - `src/lib/currency.ts`: `formatDemoPrice(priceCents, locale, currency)` using `DEMO_KHR_PER_USD = 4100` and `khmerDigits()` for Khmer numerals (`០–៩`).
  - `src/data/site.ts`: 8 dishes (`fish-amok`, `beef-lok-lak`, `nom-banh-chok`, `kuy-teav`, `khmer-red-curry`, `grilled-beef`, `green-papaya`, `palm-cake` with `available: false`), 7 categories, `nav`, `photo()`.
  - `public/images/`: 9 local assets (`hero-khmer-dining.jpg`, `story-dining-room.jpg`, `ingredients-kroeung.jpg`, `dish-fish-amok.jpg`, `dish-beef-lok-lak.jpg`, `dish-nom-banh-chok.jpg`, `dish-kuy-teav.jpg`, `dish-khmer-red-curry.jpg`, `dish-sankhya-lapov.jpg`) + `public/favicon.ico`.
- **Shared & Page Components:**
  - `src/components/shell.tsx`: `Header`, `Footer`, `Shell`, `Notice`, `DishCard`.
  - `src/components/pages.tsx`: Monolithic file containing `Home`, `MenuPage`, `Detail`, `About`, `Gallery`, `Reservation`, `Contact`, `CartPage`, `Checkout`, `Admin`.

### 1.2 Existing Components & Functionality to Reuse
- `SiteProvider` / `useSite` (`src/context/site.tsx`) — preserve cart serialization, option-aware line keys, `locale` persistence, `<html lang>` sync, and `currency` state.
- `copy.ts` (`src/i18n/copy.ts`) — preserve centralized `CopyKey` architecture and helpers (`c`, `categoryLabel`, `spiceLabel`, `titleForPath`, `reservationTimeLabel`), extending keys cleanly for any new UI micro-copy (e.g., tagline, scroll cue) while preserving all existing keys.
- `formatDemoPrice` (`src/lib/currency.ts`) & `dishes`/`categories` (`src/data/site.ts`) — preserve integer minor units (`priceCents`), `DEMO_KHR_PER_USD = 4100`, and all Cambodian dish names and placeholder/demo notices.
- All interactive flows: Menu category/search/availability filtering, Dish Detail options/add-ons/kitchen note, Cart quantity/removal, Checkout pickup/delivery conditional fields + Cambodian phone validation + static KHQR demo preview, Reservation two-step review/confirmation + Cambodian phone validation, Gallery category filter + keyboard-accessible lightbox (`Esc`, `ArrowLeft`, `ArrowRight`, `Tab` focus trap, focus return), Contact inquiry demo state, and Admin 3-table preview + currency toggle.

### 1.3 Design Problems & Opportunities Found in Current Implementation
1. **Flat Hero vs. Reference Luxury Drama:** Current `Home` places a pale-blue `.notice` bar above a standard 50/50 white/ivory hero with sharp rectangular (`border-radius: 0`) buttons and a disjointed bottom caption box. It lacks the atmospheric depth, dark espresso vignette, cinematic full-bleed photography, gold two-tone typography, and organic transition shown in the visual reference.
2. **Header Branding & Craft:** Current `Header` uses plain text `KHMER TABLE` without the geometric Khmer *Romduol* diamond emblem, places a cold-blue `.notice` banner across the top of the page, and uses sharp rectangular buttons rather than refined champagne-gold pill CTAs and hairline-bordered controls.
3. **Monolithic Code & Appended Patch CSS:** `src/components/pages.tsx` is a single dense file and `src/app/globals.css` has accumulated layered overrides (`/* Phase 3.6 quality fixes */`) with inconsistent spacing, unstyled `<hr>` elements, stacked vertical radio buttons on Checkout (`.form label { display: grid }`), and plain text cells in Admin rather than refined status pills.
4. **Inconsistent Card/Section Refinement:** Menu cards, Dish Detail option selectors, About narrative blocks, Gallery editorial mosaic, and Footer columns can be elevated from basic utility layouts into calm, architectural Modern Khmer Luxury compositions without adding bloat or boxed SaaS clutter.
5. **Remaining Minor UX/Localization Polish:**
   - Dish Detail add-on labels (`rice`/`sauce`) in `km` + `KHR` and Reservation confirmation time (`12:00` → localized `slotLunch`) can be refined cleanly.
   - `public/images/` lacks dedicated unique photos for `grilled-beef` and `green-papaya` (currently reusing `dish-beef-lok-lak.jpg` and `ingredients-kroeung.jpg`), which should be flagged in Image Requirements.

---

## Phase 2 — New Design Direction & Complete Design System

### 2.1 Creative Concept: "Nocturnal Velvet Meets Warm Limestone"
Translating the visual reference into a cohesive full-site experience:
- **Dramatic Opening, Calm Editorial Body:** The website opens with an intimate, candlelit Phnom Penh dining atmosphere—deep espresso-charcoal shadows (`#0E0C0A`) dissolving across teakwood into warm steamed Fish Amok photography, anchored by luminous champagne-gold (`#D4AF6A`) typography and pill CTAs.
- **Architectural Ivory Continuity:** A gentle organic curve bridges the nocturnal hero into the sun-warmed limestone ivory (`#FAF7F2`) and stone (`#F2ECE1`) interior sections, balanced by deep botanical forest green (`#122B22`) editorial anchors—preserving the project's Modern Khmer Luxury DNA (`Deep Forest Green`, `Warm Ivory`, `Dark Walnut`, `Antique Gold`).
- **Restraint Over Ornamentation:** The geometric 4-petal Khmer floral diamond emblem appears only in the brand lockup and subtle section marks; the bottom hero curve may feature an ultra-faint (`<= 6%` opacity) fine-line architectural watermark—never heavy borders, bevels, or clip-art clutter.

### 2.2 Color Palette & Design Tokens (`:root`)

```css
:root {
  /* Nocturnal Hero & Dark Luxury Surfaces (from Reference Image) */
  --bg-hero: #0E0C0A;              /* Deep Charcoal Espresso — hero left canvas & vignette */
  --bg-hero-elevated: #191410;     /* Dark Teak — dark glass pills, subtle dark panels */
  --bg-hero-scrim: linear-gradient(
    90deg,
    rgba(14, 12, 10, 0.96) 0%,
    rgba(14, 12, 10, 0.88) 42%,
    rgba(14, 12, 10, 0.44) 68%,
    rgba(14, 12, 10, 0.14) 100%
  );

  /* Light Editorial Surfaces */
  --bg-canvas: #FAF7F2;            /* Warm Ivory — primary editorial page background */
  --bg-surface: #FFFFFF;           /* Crisp Linen — cards, inputs, modals */
  --bg-surface-muted: #F2ECE1;     /* Stone Ivory — alternating bands & summary panels */
  --bg-surface-warm: #EAE1D3;      /* Warm Sand — subtle hover/active surfaces */

  /* Brand Anchors (Deep Forest & Dark Walnut) */
  --brand-forest: #122B22;         /* Deep Forest Green — dark philosophy band, footer, admin rail */
  --brand-forest-hover: #1A3D30;   /* Forest Hover */
  --brand-forest-soft: #E6ECE9;    /* Soft Sage Wash */
  --brand-walnut: #2C1E16;         /* Dark Walnut — headings on light surfaces */
  --brand-walnut-muted: #5C4B41;   /* Warm Umber */

  /* Champagne / Antique Gold Accents (Reference + WCAG AA pairs) */
  --accent-gold: #D4AF6A;          /* Luminous Champagne Gold — primary hero CTA, split title, emblem, dark-bg text */
  --accent-gold-hover: #DFBE7D;    /* Champagne Hover */
  --accent-gold-line: #B8934E;     /* Hairline Gold — eyebrow rules, active underlines */
  --accent-gold-ink: #82611E;      /* Deep Antique Gold — >= 4.9:1 AA-compliant text/badges on #FAF7F2 */
  --accent-gold-tint: #F6EFE0;     /* Pale Gold Wash — Recommended/Popular pill bg */

  /* Text Hierarchy */
  --text-primary: #1F1712;         /* Espresso Ink (~15.8:1 on #FAF7F2) */
  --text-secondary: #5A4A40;       /* Muted Walnut (~7.1:1 on #FAF7F2) */
  --text-tertiary: #726258;        /* Warm Taupe (~5.1:1 on #FAF7F2, >= 4.5:1 on #F2ECE1) */
  --text-inverse: #FAF7F2;         /* Warm Ivory on dark (~17.5:1 on #0E0C0A, ~14.5:1 on #122B22) */
  --text-inverse-muted: #CFC6B8;   /* Soft Stone on dark (~11:1 on #0E0C0A) */

  /* Borders & Hairlines */
  --border-subtle: #E4DDD0;        /* Standard 1px light hairline */
  --border-strong: #C9BCAE;        /* Input border / strong divider */
  --border-dark: rgba(212, 175, 106, 0.28);      /* Gold-tinted dark hairline */
  --border-dark-soft: rgba(250, 247, 242, 0.14); /* Ivory-tinted dark hairline */

  /* Semantic Status Tokens */
  --status-success-bg: #E7F0EB;
  --status-success-ink: #1B4D36;
  --status-warning-bg: #F9F0DC;
  --status-warning-ink: #7A5410;
  --status-danger-bg: #F9E6E4;
  --status-danger-ink: #8C2620;
  --status-info-bg: #EBF0F2;
  --status-info-ink: #22465C;
  --status-neutral-bg: #ECE7DF;
  --status-neutral-ink: #4F443D;

  /* Radii & Shadows */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-pill: 9999px;
  --shadow-sm: 0 2px 10px rgba(14, 12, 10, 0.05);
  --shadow-md: 0 14px 36px rgba(14, 12, 10, 0.10);
  --shadow-dark: 0 18px 44px rgba(0, 0, 0, 0.36);

  /* Motion */
  --ease-luxury: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 180ms;
  --duration-base: 300ms;
  --duration-slow: 500ms;
}
```

### 2.3 Typography Pairing & Bilingual Khmer Safeguards
Preserve the verified `next/font/google` stack in `src/app/layout.tsx`:
- **English Display:** `Cormorant_Garamond` (`400, 500, 600`, `italic 400`, `--font-en-display`) — provides both the crisp upright serif for `Khmer Table` and the editorial italic for *`Taste the Soul of Cambodia`*.
- **English Body & UI:** `Plus_Jakarta_Sans` (`400, 500, 600, 700`, `--font-en-sans`, `tabular-nums`).
- **Khmer Display:** `Noto_Serif_Khmer` (`500, 600, 700`, `--font-km-display`).
- **Khmer Body & UI:** `Kantumruy_Pro` (`400, 500, 600, 700`, `--font-km-sans`).

**Type Scale & Khmer Rules:**
- **Hero Display:** EN `clamp(42px, 5.2vw, 72px)` (`line-height: 1.04`, `-0.015em`) | KM `clamp(32px, 4vw, 48px)` (`line-height: 1.52`, `letter-spacing: 0`)
- **Hero Italic Tagline:** EN `clamp(22px, 2.3vw, 30px)` italic `Cormorant Garamond` | KM `clamp(19px, 2vw, 24px)` upright `Noto Serif Khmer` (`font-style: normal`, `line-height: 1.6`) — *never force CSS `italic` slant on Khmer script*.
- **H1 (Inner Pages):** EN `clamp(32px, 3.6vw, 46px)` (`1.12`) | KM `clamp(26px, 3.2vw, 34px)` (`1.55`)
- **H2 (Section Titles):** EN `clamp(26px, 2.8vw, 36px)` (`1.18`) | KM `clamp(22px, 2.6vw, 28px)` (`1.60`)
- **H3 (Card / Pillar Titles):** EN `22px` (`1.28`) | KM `19px` (`1.65`)
- **Body:** EN `16px` (`1.65`) | KM `15.5px` (`1.80`, `letter-spacing: 0`)
- **Eyebrow:** EN `11px`, `uppercase`, `letter-spacing: 0.2em` | KM `13px`, `text-transform: none`, `letter-spacing: 0`, `line-height: 1.75`
- **All secondary-locale dish titles** must carry `lang={locale === 'en' ? 'km' : 'en'}` so Khmer script always receives Khmer font fallback and `line-height >= 1.65`.

### 2.4 Navigation & Responsive Mobile Menu
- **Two Adaptive Header Modes (Single `Header` Component):**
  - **Overlay Dark Mode (`/` at scroll top):** Transparent/subtle gradient `rgba(14, 12, 10, 0.55)` over the dark hero, transitioning smoothly (`300ms`) on scroll (`scrollY > 48`) to frosted dark espresso `rgba(14, 12, 10, 0.92)` with `1px` gold-tinted bottom border (`--border-dark-soft`).
  - **Editorial Light Mode (All inner pages `/menu`, `/about`, `/gallery`, `/reservations`, `/contact`, `/cart`, `/checkout`):** Frosted Warm Ivory `rgba(250, 247, 242, 0.95)` with `backdrop-filter: blur(14px)` and `1px solid var(--border-subtle)`.
- **Header Anatomy (`80px` desktop / `64px` mobile, `max-width: 1280px` inner `.wrap`):**
  - **Left:** Custom inline SVG 4-petal Khmer floral diamond emblem (`28×28px`, `--accent-gold` on dark / `--accent-gold-ink` on light) + stacked lockup: `KHMER TABLE` (`Cormorant Garamond` `18px`, `letter-spacing: 0.08em`) + sub-caption `CAMBODIAN DINING · SAMPLE` (`9.5px`, `letter-spacing: 0.22em`; in `km`: `ម្ហូបកម្ពុជា · គំរូ` with `letter-spacing: 0`).
  - **Center (`>= 1024px`):** `Home`, `Menu`, `About`, `Gallery`, `Contact`. Active item has `2px` `--accent-gold` bottom bar (`--accent-gold-ink` on light header).
  - **Right Controls:**
    1. Language toggle: Globe icon (`lucide-react` `Globe`, `16px`) + `ខ្មែរ` / `EN` compact pill (`min-height: 40px` desktop, `44px` mobile).
    2. Currency pill (`USD / KHR ▾`, `ChevronDown`): translucent dark pill on dark hero, subtle hairline pill on light pages.
    3. Cart icon (`ShoppingBag` or `ShoppingCart`) with circular champagne-gold count badge (`#D4AF6A` bg, `#16120F` text, visible `0` or live count `tabular-nums`).
    4. Primary Header CTA (`Reserve a Table`): Champagne-gold pill (`#D4AF6A`, `#16120F` ink) on dark hero; Deep Forest pill (`#122B22`, `#FAF7F2` ink) on light pages.
- **Mobile Drawer (`<= 1023px`):**
  - Full-width slide-down drawer matching header theme (dark espresso over `/` hero, warm ivory on light routes), `48px` minimum tap height per link, active route gold accent bar, plus inline `Reserve a Table` pill CTA and `USD / KHR` toggle. Closes automatically on route change, link click, or `Esc`.

### 2.5 Buttons, Links & Interactive States
- **Pill Luxury Language (matching reference image):** Primary and secondary hero/header/section CTAs adopt `border-radius: var(--radius-pill)` (`9999px`) with generous horizontal padding (`13px 26px`, `min-height: 46px`), subtle `translateY(-1px)` lift under `@media (hover: hover) and (prefers-reduced-motion: no-preference)`, and crisp `2px` gold focus-visible rings (`3px` offset).
- **Button Variants:**
  - `Primary Gold (on dark surfaces)`: `bg: #D4AF6A`, `text: #16120F`, hover `#DFBE7D`.
  - `Primary Forest (on light surfaces)`: `bg: #122B22`, `text: #FAF7F2`, hover `#1A3D30`.
  - `Secondary Dark Glass (on dark surfaces)`: `bg: rgba(25, 20, 16, 0.55)`, `border: 1px solid rgba(212, 175, 106, 0.55)`, `text: #FAF7F2`, hover `border-color: #D4AF6A; bg: rgba(212, 175, 106, 0.12)`.
  - `Secondary Ivory Outline (on light surfaces)`: `bg: transparent`, `border: 1px solid var(--border-strong)`, `text: var(--brand-forest)`, hover `bg: var(--bg-surface-muted)`.
  - `Disabled`: `opacity: 0.45`, `cursor: not-allowed`, no hover lift.

### 2.6 Photography Direction, Image Proportions & Spacing
- **Mood:** Warm natural/directional side light, dark teak wood tables, matte charcoal stoneware, banana-leaf greens, brass flatware, zero harsh studio flash.
- **Aspect Ratios:** Hero full-bleed (`min-height: 86vh`, desktop `16:9` / `16:10` framing, mobile `4:5` food focus below copy), Dish Cards `4:3`, Story Portrait `4:5`, Dish Detail `4:3`, Gallery Mosaic alternating `4:5`, `3:2`, and `4:3`.
- **Section Rhythm:** Desktop `88px–104px` vertical section padding; Tablet `64px–72px`; Mobile `48px–56px`; Max container width `1280px` (`padding-inline: 32px` desktop, `24px` tablet, `20px` mobile).

### 2.7 Accessibility & Animation Guidelines
- **Contrast:** All body/UI text `>= 4.5:1`; gold text on `#FAF7F2` strictly uses `--accent-gold-ink` (`#82611E`); gold text on `#0E0C0A` / `#122B22` uses `--accent-gold` (`#D4AF6A`).
- **Demo Notice Placement:** Relocate the cold-blue top `.notice` strip from above the sticky header into an understated pill/bar inside the hero footer or top of inner pages so the transparent luxury header sits cleanly at `y = 0` just like the reference design, while keeping sample/demo disclosures unmistakable.
- **Reduced Motion:** Scroll-cue dot bounce and image hover zoom (`scale(1.03)`) run only under `@media (prefers-reduced-motion: no-preference)`.
- **Touch Targets:** Minimum `44×44px` on all interactive controls across mobile/tablet.

---

## Phase 3 — Page-by-Page Design Specification

### 3.1 Homepage (`/`) — Primary Showcase

1. **Full-Bleed Cinematic Dark Hero (`min-height: clamp(640px, 88vh, 860px)`):**
   - **Background Layer:** `/images/hero-khmer-dining.jpg` positioned `object-fit: cover; object-position: 68% center` over `#0E0C0A`, covered by `--bg-hero-scrim` so the left 48% reads as deep nocturnal espresso while the right 52% showcases the illuminated Fish Amok, woven bamboo rice basket, and chili dipping bowl.
   - **Left Editorial Stack (`max-width: 560px`, `padding-top: 96px` to clear transparent header):**
     - **Eyebrow:** `1px` gold hairlines (`36px` wide) flanking `AUTHENTIC CAMBODIAN CUISINE` (from `copy[locale].homeEyebrow`, stripped of bulky brackets while retaining clear sample indicator).
     - **Display Headline (`<h1>`):** Two-tone split: `Khmer` (`#FAF7F2`) + `Table` (`#D4AF6A`) in `en`; `ខ្មែរ` (`#FAF7F2`) + `ថេប៊ល` (`#D4AF6A`) or existing localized headline with gold accent phrase in `km`.
     - **Italic Tagline:** *`Taste the Soul of Cambodia`* (new localized key in `copy.ts`: `en` italic `Cormorant Garamond`, `km` upright `Noto Serif Khmer`).
     - **Supporting Lead:** Concise 2-line description (`story` + `homeIntro`), plus a subtle muted sample badge (`Sample concept · Demo prices · Not a live restaurant`) in warm stone (`--text-inverse-muted`).
     - **CTA Pair:** `Explore Our Menu →` (Primary Gold Pill) + `Reserve a Table` (Secondary Dark-Glass Gold-Bordered Pill).
     - **Bottom-Left Scroll Cue (`desktop/tablet >= 768px`):** Anchor link `#signatures` with vertical gold hairline, pill scroll-mouse icon (`18×30px`), and `Scroll Down` localized label.
   - **Bottom Wave Transition:** Full-width SVG organic wave (`fill: #FAF7F2`) smoothly bridging the dark hero to the Warm Ivory canvas, with an ultra-subtle (`opacity: 0.055`, `aria-hidden="true"`) fine-line botanical/heritage watermark on the right edge.
   - **Mobile Adaptation (`<= 767px`):** Vertical stack inside dark hero: editorial text over dark scrim on top, followed cleanly by the `4:3` illuminated Fish Amok crop below before the ivory curve transition—zero overlapping text over bright dish highlights.

2. **Band 2 — Signatures from Cambodia (`#signatures`, `--bg-canvas`):**
   - Header row: Deep gold-ink eyebrow (`CURATED WITH CARE`), `<h2>` (`Signatures from Cambodia`), subtle pill (`Sample menu · Demo pricing`), and `View full menu →` link with sliding arrow hover.
   - 3-column desktop (`2` tablet, `1` mobile) borderless editorial grid displaying **Fish Amok**, **Beef Lok Lak**, and **Nom Banh Chok**: `4:3` photography (`rounded-[8px]`), single top-left pill badge (`Recommended`/`Popular` in `--accent-gold-tint`), bilingual title (`H3` primary + muted secondary with `lang`), 2-line clamped description (`pb-1`), tabular demo price (`formatDemoPrice`), and pill `+ Add` / `− qty +` stepper.

3. **Band 3 — Restaurant Story (`--bg-surface-muted` Stone Ivory):**
   - Asymmetric `5 : 7` split (`story-grid` upgraded): `4:5` framed `/images/story-dining-room.jpg` (`rounded-[8px]`) on left; right column with eyebrow, `<h2>`, narrative paragraph, pulled blockquote framed by top & bottom `1px` `--accent-gold-line` rules (removing heavy `.panel` box background), and secondary pill CTA `Read our story`.

4. **Band 4 — Culinary Philosophy (`--brand-forest` Deep Forest `#122B22`):**
   - Dark botanical anchor band creating strong contrast against the Stone Ivory above and Warm Ivory below.
   - Gold eyebrow (`--accent-gold`), ivory `<h2>`, and 3 open architectural columns separated by `1px` `--border-dark-soft` vertical hairlines (*Fresh pounded kroeung*, *Slow-simmered broths*, *Seasonal Mekong produce*).

5. **Band 5 — Curated Gallery Preview (`--bg-canvas`):**
   - Editorial 4-tile asymmetric mosaic (`grid-template-columns: 1.2fr 0.9fr 0.9fr` on desktop with `story-dining-room.jpg`, `dish-fish-amok.jpg`, `dish-beef-lok-lak.jpg`, `ingredients-kroeung.jpg`, `rounded-[8px]`, hover zoom `1.03x`), linking to `/gallery`.

6. **Band 6 — Guest Impressions (`--bg-surface-muted`):**
   - Eyebrow pill `SAMPLE TESTIMONIALS — DEMO CONTENT`, `<h2>`, and 3 borderless quote columns separated by `1px` gold-accented left rules (`--accent-gold-line`).

7. **Band 7 — Location, Hours & Dark Footer (`--bg-canvas` + `#0E0C0A` / `#122B22`):**
   - Clean 2-column visit strip (`max-width: 1280px`): Address/contact placeholder on left with Primary Forest Pill `Contact & location`; Stone Ivory (`--bg-surface-muted`) Opening Hours card on right with `1px` top gold accent border and `Book a table →` link.
   - **4-Column Luxury Footer (`--brand-forest` `#122B22`):** Brand lockup with 4-petal emblem + sample disclaimer, Explore links, Sample Hours & Address, and Sample Contact + muted `/admin` preview link.

---

### 3.2 Menu (`/menu`)
- **Header & Notice:** Light frosted header; editorial `.page-head` with gold-ink eyebrow, `H1` (`Our Menu`), and subtle inline demo-price pill notice (`USD sample prices · Optional KHR display`).
- **Sticky Filter Bar (`top: 80px` desktop / `64px` mobile):**
  - Search input (`48px` height, `rounded-[8px]`, clear `×` button) + accessible toggle-switch styling for `Available only`.
  - Horizontal scrollable pill chips (`flex-shrink: 0`, `min-height: 44px`, Deep Forest active fill).
- **Grid & States:** 3-col desktop / 2-col tablet / 1-col mobile `DishCard` grid; unavailable dish (`Palm Sugar Cake`) renders subtle ivory scrim (`opacity: 0.72` on image) + `Unavailable · Demo` pill and disabled `Add` button; empty search state renders centered warm stone panel with `Reset filters` pill button.

### 3.3 Dish Detail (`/menu/[slug]`)
- **Breadcrumb:** Clean hairline-spaced breadcrumb (`Menu / Signature Mains / Fish Amok`).
- **7 : 5 Desktop Split (stacked mobile):**
  - Left: `4:3` rounded (`8px`) dish photo (`object-cover`).
  - Right: Gold badge + `Sample dish` eyebrow, bilingual `H1` + secondary name (`lang`), prominent tabular price (`formatDemoPrice` reacting live to `USD/KHR` and selected add-ons), narrative description, Stone Ivory dietary/allergen box (`1px` left gold rule), **pill-style Spice Level radio group** (`Mild`, `Medium`, `Khmer Authentic`), clean aligned checkbox rows for **Add-ons** (`Steamed jasmine rice` + localized `formatDemoPrice(150, ...)` and `Extra kroeung sauce` + localized `formatDemoPrice(100, ...)`), full-width controlled Kitchen Note input, and Purchase Row (`44×44px` stepper + full-width Primary Forest Pill `Add to cart` / disabled `Currently unavailable`).
- **Related Dishes Strip:** Below a `1px` `--border-subtle` hairline, 3 complementary dishes from `dishes` (`DishCard` grid) encouraging continued exploration.

### 3.4 About (`/about`)
- **Editorial Opening (`--bg-surface-muted`):** Centered narrow reading measure (`max-width: 760px`) with gold eyebrow, `H1`, and lead philosophy paragraph.
- **Alternating 2-Column Craft Narrative (`--bg-canvas`):**
  1. Left `4:5` `/images/ingredients-kroeung.jpg` + Right `Craft shaped by place` copy.
  2. Left `Room to gather` + `[Sample Chef Profile]` architectural note + Right `4:5` `/images/story-dining-room.jpg`.
- **Closing Dark Band (`--brand-forest`):** `Come to the table` with Primary Gold Pill (`Explore Menu`) + Secondary Dark-Glass Pill (`Reserve a Table`).

### 3.5 Gallery (`/gallery`)
- **Filterable Asymmetric Mosaic:** Pill category tabs (`All`, `Signature cuisine`, `Dining room`, `Craft & ingredients`); 3-col editorial grid (`rounded-[8px]`, borderless `<button>` cards with subtle hover zoom and localized bilingual captions).
- **Accessible Lightbox Modal:** Fixed full-viewport backdrop (`rgba(14, 12, 10, 0.94)`), explicit grid classes (`.lightbox-close` top-right `col 3 / row 1`, `.lightbox-prev` left `col 1 / row 2`, `<img>` centered `col 2 / row 2`, `.lightbox-next` right `col 3 / row 2`, localized caption `col 2 / row 3`), focus trap + restore, `Esc` / `ArrowLeft` / `ArrowRight` / backdrop-click close.

### 3.6 Reservations (`/reservations`)
- **Header & Static Preview Banner:** `Asia/Phnom Penh · ICT (UTC+7)` eyebrow, `H1`, warm amber `--status-warning-bg` demo notice.
- **7 : 5 Split:**
  - Left (`--bg-surface` crisp card with `1px` `--border-subtle`, `rounded-[12px]`): 2-col Party Size & Date picker (`min` today), borderless `.slots` time-slot pill chips (`12:00`, `18:30`, `20:00` with `gap: 10px` and Deep Forest active fill), Seating Preference select (`· គំរូ` / `· SAMPLE`), Full Name & Cambodian Phone (`0...` / `+855...`), Special Requests textarea, `--status-danger-ink` inline error, Primary Forest Pill `Request table (demo)`.
  - Two-step Review & Confirmation states showing localized `reservationTimeLabel(locale, time)` (`ថ្ងៃត្រង់ · ១២:០០` in `km`) and `PENDING · DEMO` pill.
  - Right Info Rail (`--bg-surface-muted`): Sample Opening Hours & Sample Booking Policy.

### 3.7 Contact (`/contact`)
- **5 : 7 Split:** Left stack with Sample Address/Hours/Telegram placeholder card + refined stylized static Map Placeholder frame (`min-height: 240px`, centered typography, `1px` dashed antique-gold border, zero fabricated coordinates); Right static Inquiry Form (`Name`, `Phone or email`, `Topic`, `Message`, `Send demo inquiry` pill CTA, polite `role="status"` confirmation).

### 3.8 Cart (`/cart`)
- **Editorial Header:** `Your Bag` (`H1`) + `Sample items · Demo prices`.
- **8 : 4 Split (when non-empty):**
  - Left: Clean hairline-separated `CartRow` items (`96×80px` rounded thumbnail, primary/secondary dish title, localized unit price + spice/addon chips via `formatDemoPrice` + kitchen note, `44×44px` `− / +` stepper + `Remove` pill, tabular line subtotal).
  - Right (`--bg-surface-muted` sticky summary card, `rounded-[12px]`): Tabular subtotal (`formatDemoPrice`), server-calculation note, Primary Forest Pill `Proceed to checkout`.
- **Empty State:** Stone Ivory centered card (`rounded-[12px]`) with subtle bag icon and `Explore Menu` pill CTA.

### 3.9 Checkout (`/checkout`)
- **Warning Banner (`--status-warning-bg`):** Explicit Phase 1 static preview notice.
- **7 : 5 Split:**
  - Left Form:
    - **Fulfillment Method:** Styled inline radio pill-cards (`display: flex; align-items: center; gap: 10px`, `18×18px` radio control, `1px` border highlighting active Deep Forest/Gold selection) for `Pickup · Sample` and `Delivery · Sample`. Conditional `Street address`, `Sangkat`, `Khan`, `Landmark` fields appear cleanly on `Delivery`.
    - **Contact:** `Full name` + `Cambodian phone` (`0...` / `+855...` regex).
    - **Payment Method:** Inline radio cards for `Cash` and `KHQR Preview (Not Live)`. Selecting `KHQR` reveals a crisp framed static placeholder card (`DEMO ONLY — NOT A LIVE PAYMENT QR`, legible `DEMO KHQR` badge centered over subtle watermark grid, and explicit `PENDING_VERIFICATION / UNPAID` explanation).
    - `--status-danger-ink` inline validation message + Primary Forest Pill `Place demo order` (disabled when cart is empty).
  - Right Sticky Summary: Itemized snapshot with localized add-on prices, hairline divider (`1px solid var(--border-subtle)`), tabular subtotal, and `Sample delivery fee: TBD`.
  - **Confirmation View:** Separate `OrderStatus: PENDING` and `PaymentStatus: UNPAID` status pills, itemized snapshot, and `Back to menu` pill CTA.

### 3.10 Admin (`/admin`)
- **Isolated Visual Shell:** Keeps `/admin` outside `(web)` public layout.
- **240px Deep Forest Sidebar (`#122B22`):** Brand lockup (`Khmer Table` + `SAMPLE`), accessible `#FAF7F2` anchor links (`Overview`, `Orders`, `Menu`, `Reservations`) with `--brand-forest-hover` pill states, `Back to public site` link, and `Demo display rate: 1 USD = 4,100 KHR` footnote.
- **Workspace (`--bg-canvas`):** Top toolbar with Static Visual Foundation banner + working `ខ្មែរ/EN` switcher + `USD / KHR` toggle; 4 `tabular-nums` KPI cards (`rounded-[8px]`); 3 responsive `.table-wrap` tables (`Recent sample orders` with separate `StatusPill` badges for `OrderStatus` and `PaymentStatus`, `Sample menu items`, `Sample reservations`).

---

## Phase 4 — Implementation Handoff for Codex

### 4.1 Component Reuse & Refactoring Plan
- **Reuse Unchanged Logic:** `src/context/site.tsx` (`SiteProvider`, `useSite`), `src/lib/currency.ts` (`formatDemoPrice`), `src/data/site.ts` (`dishes`, `categories`, `DEMO_KHR_PER_USD`).
- **Required Redesign / Refactoring (Modularize cleanly without altering business behavior):**
  1. **Brand Mark & Shared Primitives (`src/components/ui/` or `src/components/primitives.tsx`):**
     - `BrandLogo` (inline SVG 4-petal Khmer geometric emblem + `KHMER TABLE` / `CAMBODIAN DINING` lockup, supporting `dark` and `light` variants).
     - `StatusPill` (typed status badges for `PENDING`, `PREPARING`, `READY`, `UNPAID` using `--status-*` tokens).
  2. **Header & Footer (`src/components/shell.tsx`):**
     - Update `Header` to detect homepage hero (`pathname === '/'`) and scroll position (`window.scrollY > 48`) to switch between transparent dark-hero overlay and frosted Warm Ivory sticky bar.
     - Add `Globe` icon to `.locale` button, `ChevronDown` to `.currency-toggle` pill, champagne-gold cart badge, and `pill` CTA styling.
     - Keep `Notice` inside pages (subtle hero/page-head placement) rather than above the sticky header so the transparent hero sits cleanly at the top edge (`y = 0`).
     - Upgrade `Footer` to 4 balanced columns (`Brand`, `Explore`, `Hours & Address`, `Contact & Admin preview`).
  3. **Homepage & Page Components (`src/components/home/` + `src/components/pages.tsx` split or refactored cleanly):**
     - Implement the full-bleed dark hero (`HeroSection`) with left scrim, hairline-flanked eyebrow, two-tone `Khmer` / `Table` headline, italic tagline, pill CTAs, scroll cue, and bottom SVG wave into `#FAF7F2`.
     - Add `RelatedDishes` strip on `Detail`, horizontal inline radio cards on `Checkout`, stylized `MapPlaceholder` on `Contact`, `StatusPill` badges + language switcher on `Admin`, and fix `DishCard` `removeOne` / `Gallery` `aria-label` localization.
  4. **Stylesheet (`src/app/globals.css`):**
     - Consolidate the appended patch blocks into one clean, readable token-driven stylesheet implementing the Phase 2.2 CSS custom properties, pill buttons, dark-hero scrim, wave curve, responsive `1023px` / `767px` breakpoints, Khmer `lang="km"` rules, and `@media (prefers-reduced-motion: reduce)` safeguards.

### 4.2 Required Changes vs. Optional Enhancements
- **Required Changes:**
  - Full Phase 2 token set (`--bg-hero`, `--accent-gold`, `--text-inverse`, `--status-*`, `--radius-pill`).
  - Homepage dark full-bleed hero with transparent overlay `Header`, geometric Khmer diamond SVG emblem, split two-tone display title, italic tagline, pill CTAs, and ivory curve transition.
  - Consistent pill CTA language, `StatusPill` badges in Checkout/Admin, inline styled radio/checkbox cards on Detail & Checkout, and full bilingual `copy.ts` parity (including new `homeTagline`, `scrollDown`, and localized `aria-label` fixes).
  - Resolve remaining Phase 3.6 items (`DishCard` `removeOne`, `Gallery` `aria-label`, Reservation `reservationTimeLabel` consistency, add-on `formatDemoPrice` Khmer digits).
- **Optional Enhancements (can follow if approved):**
  - Slide-over `CartDrawer` (`420px`) complementing `/cart`.
  - Subtle architectural line-art watermark SVG (`<= 6%` opacity) in the hero bottom ivory wave shoulder.
  - Admin section active tab highlighting in the sidebar.

### 4.3 Image & Asset Requirements
- Existing 9 local JPEGs in `public/images/` cover `hero-khmer-dining.jpg`, `story-dining-room.jpg`, `ingredients-kroeung.jpg`, `dish-fish-amok.jpg`, `dish-beef-lok-lak.jpg`, `dish-nom-banh-chok.jpg`, `dish-kuy-teav.jpg`, `dish-khmer-red-curry.jpg`, and `dish-sankhya-lapov.jpg`.
- **Gap to Note:** `grilled-beef` currently shares `dish-beef-lok-lak.jpg` and `green-papaya` shares `ingredients-kroeung.jpg` in `src/data/site.ts`. Keep those mappings for static preview until dedicated photography for Khmer Grilled Beef and Green Papaya Salad is supplied.

### 4.4 Responsive Requirements
- **Desktop (`>= 1024px`, verified at `1280×800`):** Full 1-row transparent/frosted header, split dark hero (`min-height: 86vh`) with scroll cue, 3-col menu, 4-col footer, `7:5` Detail/Reservation/Checkout splits.
- **Tablet (`768px–1023px`, verified at `768×1024`):** Compact header (`<= 1023px` mobile toggle + drawer), 2-col menu & KPIs, scaled hero headline (`clamp`) keeping Fish Amok prominent on the right or neatly framed below text.
- **Mobile (`<= 767px`, verified at `375×812`):** `64px` header, dark hero text stacked cleanly above `4:3` Fish Amok crop, `flex-shrink: 0` scrollable menu filter chips (`44px` min height), 1-col grids, mobile nav drawer with `Reserve a Table` + `USD/KHR` toggle, zero horizontal overflow.

### 4.5 Technical Risks & Guardrails (Functionality That Must Not Change)
- **Risk 1 (Hero Text Contrast Over Photography):** Responsive resizing could shift food highlights behind left-column white text. *Mitigation:* Enforce `--bg-hero-scrim` gradient overlay and stack text above image on `<= 767px`.
- **Risk 2 (Header Contrast Transition):** Transparent header over `/` must never leave dark text on dark photo or white text on ivory inner pages. *Mitigation:* Scope `.header.header-hero` strictly to `pathname === '/' && !scrolled` and force explicit `.header-light` tokens on all other routes.
- **Risk 3 (Khmer Script Clipping & Italic Distortion):** Applying `Cormorant Garamond` italic or tight `-0.015em` tracking to Khmer strings breaks rendering. *Mitigation:* Explicitly enforce `html[lang="km"] { letter-spacing: 0; font-style: normal }` on `.hero-tagline`, `h1–h3`, and `.eyebrow`.
- **Non-Negotiable Functional Invariants:** Preserve static-only boundaries (no backend/auth/live KHQR), `localStorage` cart & locale persistence, `CartOptions` handling, separate `OrderStatus` & `PaymentStatus`, Cambodian phone regex validation, and zero invented business facts.

### 4.6 Verification Plan After Codex Implementation
1. Run `npm run typecheck`, `npm run lint`, and `npm run build`.
2. Verify all 10 routes in headless Chrome across `en` & `km` and `1280×800`, `768×1024`, `375×812`, checking `0` console errors, `0` broken images, `0` horizontal overflow, and visual fidelity against `uploaded_media_1798020604329.jpg`.

# Gemini UI/UX Audit Report — Khmer Table (Phase 2)

**Auditor:** Gemini (UI/UX Auditor)  
**Date:** 2026-12-23  
**Scope:** Static UI inspection of all implemented routes, components, styles, data, localization, typography, accessibility, and local assets against [`docs/MODERN-KHMER-LUXURY-UI-SPEC.md`](./MODERN-KHMER-LUXURY-UI-SPEC.md), [`docs/DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md), and [`AGENTS.md`](../AGENTS.md).  
**Method:** Complete code, CSS, layout, asset, and requirements inspection across `src/` and `public/` (no source code was modified; live browser rendering was not run in this environment and remains required for Phase 4 visual QA).

---

## Executive Summary

The Phase 1 static implementation covers all 10 routes (`/`, `/menu`, `/menu/[slug]`, `/about`, `/gallery`, `/reservations`, `/contact`, `/cart`, `/checkout`, `/admin`), establishes a clean Warm Ivory (`#FAF7F2`) + Deep Forest (`#122B22`) + Dark Walnut (`#2C1E16`) direction, loads the four specified English/Khmer Google Fonts, and preserves static-only placeholder boundaries.

However, the audit identified **4 Critical**, **6 High**, **4 Medium**, and **2 Low** severity issues that block visual quality, navigation, Khmer typography, accessibility, and design-system fidelity:

1. **Navigation & Footer are disconnected:** `Shell`, `Header`, and `Footer` exist in `src/components/shell.tsx` but are never mounted in any layout, leaving every page without navigation, the Khmer/English switcher, the cart indicator, or the footer.
2. **Broken Gallery Lightbox & Button Cards:** `.lightbox` has no CSS rules in `src/app/globals.css`, and gallery `<button>` cards lack button resets (rendering inside default browser button frames).
3. **Unused Local Food Photography:** All 9 Cambodian food and dining-room images in `public/images/` are unused; generic external Unsplash IDs are hardcoded instead.
4. **Incomplete Localization & Broken Khmer Typography:** `<html lang="en">` never switches to `"km"`, Khmer fallback fonts and Khmer line-heights/letter-spacing rules are missing on headings/eyebrows/secondary labels, and most pages remain hardcoded in English.
5. **Contrast & Interactive State Defects:** Primary/secondary buttons inside `.section.dark` (on `/about`) and `.eyebrow` on dark surfaces fail WCAG contrast (making `.section.dark .button.secondary` completely unreadable), `DishCard`'s `− 1 +` control is a single button that always increments, and Dish Detail options/notes are discarded on Add to Cart.

---

## Audit Coverage Matrix

| Route / Area | File(s) Inspected | Overall Status | Highest Severity |
|---|---|---|---|
| Root Layout & Fonts | `src/app/layout.tsx`, `src/app/globals.css`, `src/context/site.tsx` | Needs fixes | Critical |
| Shared Shell (`Header`, `Footer`, `DishCard`, `Notice`) | `src/components/shell.tsx`, `src/app/(web)/*` | Broken wiring | Critical |
| Homepage (`/`) | `src/app/(web)/page.tsx`, `src/components/pages.tsx` (`Home`) | Partial | Critical |
| Menu (`/menu`) | `src/app/(web)/menu/page.tsx`, `src/components/pages.tsx` (`MenuPage`) | Partial | Critical |
| Food Detail (`/menu/[slug]`) | `src/app/(web)/menu/[slug]/page.tsx`, `src/components/pages.tsx` (`Detail`) | Functional gaps | High |
| About (`/about`) | `src/app/(web)/about/page.tsx`, `src/components/pages.tsx` (`About`) | Contrast & layout issues | High |
| Gallery (`/gallery`) | `src/app/(web)/gallery/page.tsx`, `src/components/pages.tsx` (`Gallery`) | Broken modal & cards | Critical |
| Reservations (`/reservations`) | `src/app/(web)/reservations/page.tsx`, `src/components/pages.tsx` (`Reservation`) | Missing spec states | Medium |
| Contact (`/contact`) | `src/app/(web)/contact/page.tsx`, `src/components/pages.tsx` (`Contact`) | Localization & UX gaps | High |
| Cart (`/cart`) | `src/app/(web)/cart/page.tsx`, `src/components/pages.tsx` (`CartPage`) | Option & UX gaps | High |
| Checkout (`/checkout`) | `src/app/(web)/checkout/page.tsx`, `src/components/pages.tsx` (`Checkout`) | Empty-cart & KHQR UI gaps | High |
| Admin Foundation (`/admin`) | `src/app/admin/page.tsx`, `src/components/pages.tsx` (`Admin`) | Incomplete foundation | Medium |

---

## Prioritized Findings

### Critical

#### C1. Shared `Header`, `Footer`, Language Switcher, and Bag Link Are Never Rendered
- **Affected files:** `src/app/(web)/` (missing `src/app/(web)/layout.tsx`), `src/app/layout.tsx`, `src/components/shell.tsx` (`Shell`, `Header`, `Footer`).
- **Details:** `Shell` (`Header` + `{children}` + `Footer`) is exported from `src/components/shell.tsx`, but `src/app/(web)/layout.tsx` does not exist and `src/app/layout.tsx` renders `<SiteProvider>{children}</SiteProvider>` directly. As a result, zero pages render the sticky header, navigation links, Khmer/English switcher, bag badge, mobile menu drawer, or footer.
- **Recommendation:**
  1. Create `src/app/(web)/layout.tsx` that wraps `{children}` in `<Shell>` (and keep `/admin` outside `(web)` with its own isolated admin layout per `docs/IMPLEMENTATION-PLAN.md` §3).
  2. Add a `<a href="#main-content" className="skip-link">` skip link inside `Shell` targeting `#main-content` on each page.

#### C2. Gallery Lightbox Has No CSS Rules and Renders Inline Below the Grid
- **Affected files:** `src/components/pages.tsx` (`Gallery`), `src/app/globals.css`.
- **Details:** `Gallery` renders `<div role="dialog" aria-modal="true" aria-label="Gallery image" ... className="lightbox">`, but `.lightbox` is undefined in `src/app/globals.css`. Clicking a gallery item inserts an unstyled inline block at the bottom of the page instead of a full-screen Dark Forest overlay modal (`rgba(18, 43, 34, 0.92)`), and background scrolling/tabbing is unrestricted.
- **Recommendation:**
  1. Define `.lightbox` in `src/app/globals.css` as `position: fixed; inset: 0; z-index: 60; background: rgba(18, 43, 34, 0.92); color: var(--text-inverse); display: grid; grid-template-rows: auto 1fr auto; place-items: center; padding: 24px;`.
  2. Constrain the enlarged image (`max-width: min(1100px, 90vw); max-height: 75vh; object-fit: contain; border-radius: var(--radius-sm)`).
  3. Add backdrop click-to-close, focus entry into the dialog when opened, focus restoration to the clicked thumbnail on close, and descriptive `aria-label`s on `Previous image` / `Next image` controls.

#### C3. All 9 Local Cambodian Food & Dining Assets in `public/images/` Are Unused
- **Affected files:** `src/data/site.ts` (`dishes`, `photo`), `src/components/shell.tsx` (`DishCard`), `src/components/pages.tsx` (`Home`, `About`, `Gallery`), `public/images/*`.
- **Details:** `public/images/` already contains 9 project assets (`dish-fish-amok.jpg`, `dish-beef-lok-lak.jpg`, `dish-nom-banh-chok.jpg`, `dish-kuy-teav.jpg`, `dish-khmer-red-curry.jpg`, `dish-sankhya-lapov.jpg`, `hero-khmer-dining.jpg`, `ingredients-kroeung.jpg`, `story-dining-room.jpg`), yet `src/data/site.ts` and `src/components/pages.tsx` pull generic Unsplash photos via external URLs (`images.unsplash.com/photo-...`). Furthermore, `DishCard` in `src/components/shell.tsx` bypasses `photo()` and hardcodes an Unsplash URL directly.
- **Recommendation:**
  1. Point Hero to `/images/hero-khmer-dining.jpg`, Story to `/images/story-dining-room.jpg`, Culinary Craft/Gallery to `/images/ingredients-kroeung.jpg` and local dish assets, and each matching dish to `/images/dish-*.jpg` (e.g., mapping `palm-cake` or Sankhya Lapov to `/images/dish-sankhya-lapov.jpg` with matching bilingual metadata, and adding/mapping local images for any remaining dishes rather than relying on external Unsplash URLs).
  2. Use a single image helper or `next/image` with explicit `sizes` across `Home`, `DishCard`, `Detail`, `About`, `Gallery`, and `CartPage`.

#### C4. Majority of Customer-Facing UI Strings Are Hardcoded in English (Incomplete Localization)
- **Affected files:** `src/data/site.ts` (`nav`, `categories`, `translations`), `src/components/shell.tsx` (`Header`, `Footer`, `DishCard`), `src/components/pages.tsx` (all page components).
- **Details:** `translations` in `src/data/site.ts` defines only 12 keys. Switching to Khmer (`km`) leaves almost the entire interface in English:
  - Header/Footer nav (`Home`, `Menu`, `About`, `Gallery`, `Contact`, `Explore`, `Visit · Sample details`, `Admin visual preview`).
  - Homepage sections (`View full menu →`, `Read our story`, `Explore gallery →`, `Chef & Culinary Philosophy` pillars, `Guest impressions`, `Location & Opening Hours`, eyebrows).
  - Menu & Dish Detail (`All`, category chips, `Available only`, `Reset filters`, `Recommended`/`Popular`/`Unavailable`, `USD demo`, `Menu` breadcrumb, `Spice level`, `Mild`/`Medium`/`Khmer Authentic`, `Jasmine rice`, `Extra kroeung sauce`, `Kitchen note`, `Add to cart`, `Currently unavailable`, `Dietary note`).
  - 100% of `About`, `Gallery`, `Reservation`, `Contact`, `Checkout`, and `Admin`.
- **Recommendation:** Implement typed bilingual dictionaries (`src/i18n/types.ts`, `src/i18n/en.ts`, `src/i18n/km.ts`) enforced by a shared `TranslationDictionary` type (as specified in `docs/MODERN-KHMER-LUXURY-UI-SPEC.md` §9), and localize category labels, badges, validation messages, buttons, and confirmation states cleanly without machine-translated awkwardness.

---

### High

#### H1. Khmer Typography Rules Never Activate and Headings Clip/Misrender Khmer Script
- **Affected files:** `src/app/layout.tsx`, `src/context/site.tsx` (`SiteProvider`), `src/app/globals.css`, `src/components/shell.tsx` (`DishCard`), `src/components/pages.tsx` (`Detail`).
- **Details:**
  1. `src/app/layout.tsx` hardcodes `<html lang="en">`, and `SiteProvider` never sets `document.documentElement.lang = locale`. Thus `body:lang(km)` in `src/app/globals.css` never matches.
  2. `h1, h2, h3` set `font: 500 58px/1.08 var(--font-en-display)` (omitting `--font-km-display` in the font stack) and keep tight Latin line-heights (`1.08`, `1.2`, `1.3`). In Khmer script, line-heights below `1.55` risk clipping upper vowels and lower *choeng* subscripts.
  3. `.eyebrow` (`letter-spacing: .14em; text-transform: uppercase`) and `.brand` (`letter-spacing: .06em`) do not reset `letter-spacing: 0` when rendering Khmer.
  4. Secondary Khmer text rendered when `locale === 'en'` (`dish-meta > small`, `.muted-text`) lacks `lang="km"` and Khmer sans font/line-height rules.
- **Recommendation:**
  1. Sync `document.documentElement.lang = locale` inside a `useEffect` in `SiteProvider`.
  2. Set dual-script font stacks: `--font-display: var(--font-en-display), var(--font-km-display), serif` and `--font-sans: var(--font-en-sans), var(--font-km-sans), sans-serif`, reversing font priority when `html[lang="km"]`.
  3. Add `html[lang="km"]` rules matching `docs/DESIGN-SYSTEM.md` §2: `letter-spacing: 0`, `text-transform: none` on `.eyebrow`, Hero `44px/30px` (`line-height: 1.55`), H1 `34px/26px` (`1.55`), H2 `26px/22px` (`1.60`), H3 `20px/18px` (`1.65`), Body `15.5px/15px` (`1.75`), UI/Price `14px` (`1.70`).
  4. Mark secondary Khmer labels with `lang="km"` and `line-height: 1.65`.

#### H2. Dark-Section Buttons & Eyebrows Fail Contrast (Secondary CTA Is Completely Invisible)
- **Affected files:** `src/app/globals.css`, `src/components/pages.tsx` (`Home`, `About`), `src/components/shell.tsx` (`Footer`).
- **Details:**
  - On `About` (`/about`), `.section.dark` (`background: var(--brand-forest)` `#122B22`) contains `<Link className="button" href="/menu">` and `<Link className="button secondary" href="/reservations">`. Because `.button` is `#122B22` on `#122B22` and `.button.secondary` has `color: var(--brand-forest)` (`#122B22`) on transparent `#122B22`, the primary button blends into the background and the secondary button (`Reserve a Table`) has **1:1 contrast (completely invisible text)**.
  - `.section.dark .eyebrow` (used on `Home` Culinary Philosophy band) inherits `--accent-gold-ink` (`#856522`) on `#122B22` (`~2.6:1`), failing WCAG AA.
  - `.footer .brand small` inherits `--accent-gold-ink` on `#122B22`, also failing contrast.
  - `--text-tertiary` (`#76675D`) used inside `.panel` (`#F2ECE1` Stone Ivory) drops below `4.5:1` (`~4.2:1`).
- **Recommendation:**
  1. Add `.section.dark .eyebrow` and `.footer .brand small` with `color: var(--accent-gold-bright)` (`#D4B46E`, `~7.4:1`).
  2. Style `.section.dark .button` with high-contrast ivory/gold (`background: var(--bg-canvas); color: var(--brand-forest); border-color: var(--bg-canvas)`) and `.section.dark .button.secondary` with `color: var(--text-inverse); border-color: rgba(250, 247, 242, 0.48)`.
  3. Add `--text-inverse`, `--text-inverse-muted`, `--accent-gold-tint`, `--border-dark`, and `--status-*` tokens from `docs/DESIGN-SYSTEM.md` §1 to `:root`.

#### H3. `DishCard` Inline `− 1 +` Stepper Is a Single Button That Always Increments
- **Affected files:** `src/components/shell.tsx` (`DishCard`).
- **Details:** When an item is in the cart, `DishCard` renders `<button className="add" onClick={() => add(dish.slug)}>{`−  ${cart[dish.slug]}  +`}</button>`. Clicking `−` actually **increases** the quantity instead of decrementing it, and screen-reader users hear `"− 1 +"` with no way to decrement from `/menu` or `/`.
- **Recommendation:** Replace the single button with a dedicated `QuantityStepper` component (`−` button calling `qty(slug, count - 1)` with `aria-label`, `span` count with `aria-live="polite"`, and `+` button calling `qty(slug, count + 1)` with `aria-label`), keeping touch targets `>= 44×44px` on mobile.

#### H4. Food Detail Options, Add-ons, and Kitchen Notes Are Dropped When Added to Cart
- **Affected files:** `src/components/pages.tsx` (`Detail`, `CartPage`, `Checkout`), `src/context/site.tsx` (`SiteProvider`).
- **Details:** `Detail` (`/menu/[slug]`) lets the customer pick `Spice level`, `Jasmine rice (+$1.50)`, `Extra kroeung sauce (+$1.00)`, and a `Kitchen note`, and calculates `price` locally. However, clicking `Add to cart` only calls `add(d.slug)` in a loop, ignoring all selected options, extra cents, and kitchen note. `CartPage` and `Checkout` then render base dish price only.
- **Recommendation:** Upgrade `CartContext` items from `Record<string, number>` to structured line items (`id`, `slug`, `quantity`, `spiceLevel`, `addons[]`, `kitchenNote`, `unitPriceCents` computed from dish + option catalog) and display selected option chips + accurate line totals in `CartPage`, `CartDrawer`, and `Checkout`.

#### H5. Gallery Cards Render Inside Unstyled Browser `<button>` Boxes and Break Image Sizing
- **Affected files:** `src/components/pages.tsx` (`Gallery`), `src/app/globals.css`.
- **Details:** In `Gallery`, each card is a `<button>` containing `<img>` and `<span>`, but `src/app/globals.css` has no button reset (`border`, `background`, `padding`) on `.gallery-grid button`. Consequently, gallery photos sit inside default grey HTML buttons with centered text. Additionally, `.gallery-grid img:nth-child(2)` only matches direct `<img>` children (working on `Home` but not inside `<button>` on `Gallery`), and the grid uses a fixed `3`-column layout (`1.1fr .9fr 1fr`) instead of the specified asymmetric mosaic (`4:5`, `3:2`, `16:9`, `24px` gap).
- **Recommendation:** Reset `.gallery-grid button` (`border: 0; background: transparent; padding: 0; text-align: left; display: grid; gap: 10px`), move aspect-ratio rules onto `.gallery-card` / `.gallery-card img` rather than `img:nth-child(2)`, and implement clean hover zoom (`1.03x` gated by `@media (hover: hover)`) and visible focus ring.

#### H6. Checkout Allows Empty-Cart Submission and Lacks the Watermarked KHQR Demo Card & Item Snapshot Summary
- **Affected files:** `src/components/pages.tsx` (`Checkout`).
- **Details:**
  1. When the cart is empty, clicking `Place demo order` still submits the form and shows `"KT-DEMO-8921"` with `$0.00`.
  2. Selecting `KHQR Preview (Not Live)` shows a single text line inside `.notice-box` instead of the specified clearly watermarked static placeholder QR card (`DEMO ONLY — NOT A LIVE PAYMENT QR`) with `PENDING_VERIFICATION` / `UNPAID` explanation.
  3. The confirmation view omits the submitted item snapshot summary (`name × qty`, options, subtotal), and `Order Status: PENDING` / `Payment Status: UNPAID` render as plain bold text instead of separate `StatusPill` badges.
- **Recommendation:** Disable `Place demo order` (or show an empty-cart guard + `Explore menu` CTA) when `rows.length === 0`, build a dedicated `KhqrDemoPreview` static card with explicit `DEMO ONLY` watermark, render separate `OrderStatus` and `PaymentStatus` `StatusPill` components, and show the itemized order snapshot on confirmation.

---

### Medium

#### M1. Responsive Breakpoints, Touch Targets (`< 44px`), and Header Scrollbar Overflow Misalignment
- **Affected files:** `src/app/globals.css`, `src/components/shell.tsx` (`Header`), `src/components/pages.tsx` (`Admin`).
- **Details:**
  1. **Breakpoints:** `src/app/globals.css` breaks at `800px` and `560px` instead of the spec's `1023px` (tablet) and `767px` (mobile). Between `801px` and `1023px`, the full desktop nav + `Reserve a Table` button crowds the header.
  2. **Touch targets:** `.locale`, `.bag`, `.add`, `.chip`, and mobile nav links fall under the `44×44px` minimum touch target on mobile.
  3. **Mobile Drawer:** In `Header` (`src/components/shell.tsx`), clicking `Reserve a Table` inside `.mobile-nav` does not call `setOpen(false)`, and `.mobile-nav` has no max-height or backdrop.
  4. **Header alignment:** `.header` uses `padding: 0 max(32px, calc((100vw - 1280px)/2))`, which differs from `.wrap` (`max-width: 1280px`) whenever scrollbars take space.
  5. **Admin table overflow:** `.table` in `Admin` has no `overflow-x: auto` wrapper, risking horizontal overflow at `375px`.
- **Recommendation:** Align breakpoints to `@media (max-width: 1023px)` and `@media (max-width: 767px)`, enforce `min-height: 44px` on interactive mobile controls, wrap header inner content in `.wrap`, close mobile nav on Reserve click, and wrap admin tables in `.table-wrap { overflow-x: auto }`.

#### M2. Missing Header Active Indicator, Currency (`USD / KHR`) Toggle, and Slide-Over `CartDrawer`
- **Affected files:** `src/components/shell.tsx` (`Header`, `DishCard`), `src/components/pages.tsx` (`MenuPage`, `Detail`, `CartPage`, `Checkout`), `src/data/site.ts`.
- **Details:**
  - `Header` does not highlight the active page (`usePathname()`) with the `1px` bottom `--accent-gold` bar (`docs/MODERN-KHMER-LUXURY-UI-SPEC.md` §3.1).
  - There is no compact `USD / KHR` informational toggle in `Header` (`DEMO_KHR_PER_USD = 4100`), even though `translations.en.currency` (`Approx. demo KHR`) exists in `src/data/site.ts`.
  - There is no slide-over `CartDrawer` (`420px` desktop) for quick bag inspection after adding a dish.
- **Recommendation:** Add `usePathname()` active nav indicator, `USD / KHR` display toggle in `SiteProvider` + `Header` (updating prices with `≈ ... ៛ · Approx. Demo`), and a focus-trapped `CartDrawer` component.

#### M3. Incomplete Page-Level UI Elements & States Across Menu, Detail, About, Reservations, and Admin
- **Affected files:** `src/components/pages.tsx` (`Home`, `MenuPage`, `Detail`, `About`, `Reservation`, `Admin`), `src/app/globals.css`.
- **Details:**
  - **Homepage (`/`):** Gallery Preview shows 3 images instead of 4; Footer has 3 columns instead of 4 (`Brand`, `Navigation`, `Hours & Address`, `Contact + Admin link`); `h1`/`h2`/`h3` sizes (`58px`/`38px`/`25px`) drift from `docs/DESIGN-SYSTEM.md` (`56px`/`32px`/`22px`).
  - **Menu (`/menu`):** Missing search clear (`×`) button, missing loading skeleton state (`4:3` + 3 shimmer bars), missing styled toggle switch for `Available only`, and missing `line-clamp-2 pb-1` on dish descriptions.
  - **Food Detail (`/menu/[slug]`):** Missing secondary thumbnails, missing **Related Dishes Strip** (3 complementary dishes below a `1px` `--border-subtle` rule), and `Spice level` uses raw browser radio inputs instead of styled pill toggles.
  - **About (`/about`):** Collapses craft and dining-room sections into one column alongside a single image instead of alternating 2-column image/text blocks and `3:4` `[Sample Chef Profile]` cards.
  - **Reservations (`/reservations`):** Uses `<select>` for Time instead of interactive *Lunch* & *Dinner* time-slot pills; confirmation view omits submitted reservation details (`date`, `time`, `party size`, `seating`, `name`, `phone`).
  - **Admin (`/admin`):** Lacks the `64px` Ivory topbar, interactive sidebar links (`Overview`, `Orders`, `Menu`, `Reservations`), mock Menu table, mock Reservation table, and distinct `StatusPill` styling.
- **Recommendation:** Implement the missing sections and states per `docs/MODERN-KHMER-LUXURY-UI-SPEC.md` §§3–7 while keeping all data mock-only.

#### M4. Form Validation Relies Solely on Native Browser Tooltips Without Accessible Inline Errors
- **Affected files:** `src/components/pages.tsx` (`Reservation`, `Contact`, `Checkout`), `src/app/globals.css`.
- **Details:** Forms rely purely on HTML5 `required` and `pattern` attributes, providing no `--status-danger-ink` inline field errors, no `aria-invalid` / `aria-describedby` bindings, and no clear explanation of accepted Cambodian phone formats (`0...` or `+855...` with 8–9 trailing digits) when validation fails. Also `<fieldset>` elements in `Detail` and `Checkout` use unstyled browser borders.
- **Recommendation:** Add explicit client-side validation with localized inline error messages, `aria-invalid` + `aria-describedby`, styled `--border-subtle` / borderless `<fieldset>` controls, and shared `validateCambodianPhone` helper (`src/lib/validation.ts`).

---

### Low

#### L1. Missing Design-System Motion Gate (`@media (hover: hover)`) & Tabular Numerals
- **Affected files:** `src/app/globals.css`.
- **Details:** `.dish-image:hover img { transform: scale(1.03) }` is not wrapped in `@media (hover: hover) and (prefers-reduced-motion: no-preference)`, and price/KPI elements lack `font-variant-numeric: tabular-nums`.
- **Recommendation:** Gate hover transforms behind `@media (hover: hover) and (prefers-reduced-motion: no-preference)` and add `font-variant-numeric: tabular-nums` to prices, cart totals, and admin KPIs.

#### L2. Missing Route-Specific `<title>` / SEO Metadata
- **Affected files:** `src/app/(web)/*/page.tsx`, `src/app/admin/page.tsx`.
- **Details:** Only `src/app/layout.tsx` defines `metadata`, so all 10 routes share the exact same `<title>` (`Khmer Table — Sample Restaurant Experience`).
- **Recommendation:** Export concise route-specific `metadata` on each page route (and `generateMetadata` on `/menu/[slug]`) per `PRD.md` §6.

---

## Summary of Priority Implementation Order for Phase 3 (Codex)

1. **Structural & Wiring Fixes (Critical):** Mount `Shell` via `src/app/(web)/layout.tsx`, style `.lightbox` + gallery button cards, switch all imagery to local `/images/*` assets, and introduce typed `src/i18n/en.ts` + `src/i18n/km.ts` dictionaries.
2. **Typography, Contrast & Core Interactions (High):** Sync `<html lang>` in `SiteProvider`, apply Khmer font/line-height/letter-spacing rules, fix `.section.dark` button & eyebrow contrast, fix `DishCard` `− / +` stepper buttons, persist Dish Detail options/notes in `CartContext`, and guard empty-cart Checkout + build static watermarked `KhqrDemoPreview`.
3. **Responsive Polish, Missing States & Accessibility (Medium/Low):** Align breakpoints (`1023px` / `767px`) and `44×44px` tap targets, add `CartDrawer`, `USD / KHR` toggle, active nav bar, Menu search clear/skeleton, Detail related dishes + pill radios, Reservation time-slot pills + summary, Admin mock Menu/Reservation tables + `StatusPill`s, inline form errors, `tabular-nums`, and per-route metadata.

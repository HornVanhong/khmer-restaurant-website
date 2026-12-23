# Frontend Implementation Plan — Khmer Table (Static UI Only)

**Author:** Codex (Frontend Developer) & Orca (Coordinator)  
**Design Source of Truth:** [`docs/MODERN-KHMER-LUXURY-UI-SPEC.md`](./MODERN-KHMER-LUXURY-UI-SPEC.md) & [`docs/DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md)  
**Requirements Source:** [`docs/requirements/PRD.md`](./requirements/PRD.md) & [`docs/requirements/FRD.md`](./requirements/FRD.md)

---

## 1. AI Collaboration & Conflict-Prevention Rules
- **Gemini (UI/UX Designer & Reviewer):** Maintains design specifications in `docs/`, reviews visual consistency, Khmer/English typography, and responsive layouts.
- **Codex (Frontend Developer):** Implements Next.js + TypeScript + Tailwind CSS in `src/` following the approved Gemini specs, builds reusable components, runs checks, and fixes bugs.
- **Single Source of Truth:** Both agents read `AGENTS.md`, `PRD.md`, `FRD.md`, `docs/MODERN-KHMER-LUXURY-UI-SPEC.md`, `docs/DESIGN-SYSTEM.md`, and `docs/IMPLEMENTATION-PLAN.md`.
- **Conflict Prevention:** Keep design decisions in `docs/` and code in `src/`. Never have two agents edit the same files concurrently. Never overwrite existing documentation or discard uncommitted work.

---

## 2. Strict Static UI Boundaries (Phase 1–6)
- **Out of Scope:** No `/api/*` routes, no PostgreSQL/Prisma, no authentication enforcement, no real KHQR payment verification or webhooks, no real order/reservation persistence, and no external third-party integrations.
- **In Scope:** Typed mock data (`src/data/*`), read-only selectors (`src/lib/mock-services.ts`), typed domain contracts (`src/types/*`), `en`/`km` translation dictionaries (`src/i18n/*`), integer minor-unit USD pricing (`priceCents`) with configurable informational demo KHR display (`DEMO_KHR_PER_USD = 4100`), and `localStorage`-backed `LocaleContext` & `CartContext`.

---

## 3. Target Architecture (`src/`)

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

---

## 4. Phased Delivery & Verification Checklist
1. **Setup & Design Tokens:** Next.js App Router + strict TypeScript + Tailwind CSS, CSS variables, Khmer & English Google Fonts, local food photography in `public/images/`.
2. **Core Primitives & Navigation:** `LocaleContext`, `CartContext`, `i18n`, `currency.ts`, `validation.ts`, `ui/*`, `Header`, `CartDrawer`, `Footer`.
3. **Public Pages:** `/`, `/menu`, `/menu/[slug]`, `/about`, `/gallery`, `/reservations`, `/contact`, `/cart`, `/checkout`.
4. **Admin Foundation:** `/admin` isolated visual foundation with explicit static preview disclaimer and separate `OrderStatus` + `PaymentStatus` badges.
5. **Verification:** `npx tsc --noEmit`, `npm run lint`, `npm run build`, responsive layout & Khmer rendering check, then commit & push to `origin main`.

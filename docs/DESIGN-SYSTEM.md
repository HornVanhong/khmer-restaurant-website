# Design System — Khmer Table (Modern Khmer Luxury)

Canonical visual tokens, Khmer/English typography rules, elevation, motion, and component state specifications authored by **Gemini (UI/UX Designer)**.

---

## 1. Color System & CSS Custom Properties (`:root`)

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

### Contrast & Accessibility Rules
- On `#FAF7F2` / `#FFFFFF`: use `--text-primary`, `--text-secondary`, or `--accent-gold-ink` (`>= 4.7:1`). Never use `#B08D44` for small text on ivory.
- On `#122B22` / `#2C1E16`: use `--text-inverse`, `--text-inverse-muted`, or `--accent-gold-bright` (`~7.4:1`).
- Focus ring: `2px solid var(--accent-gold-ink)` (light) / `2px solid var(--accent-gold-bright)` (dark) with `2px` offset.

---

## 2. Typography (`next/font/google`)

1. **English Display:** `Cormorant_Garamond` (`400, 500, 600`, italic `400`, `--font-en-display`)
2. **English Body & UI:** `Plus_Jakarta_Sans` (`400, 500, 600, 700`, `--font-en-sans`, `tabular-nums`)
3. **Khmer Display:** `Noto_Serif_Khmer` (`500, 600, 700`, `--font-km-display`)
4. **Khmer Body & UI:** `Kantumruy_Pro` (`400, 500, 600, 700`, `--font-km-sans`)

### Khmer Script Safeguards
- Set `<html lang="km">` or `<html lang="en">` dynamically.
- **Always** use `letter-spacing: 0` (`tracking-normal`) and normal casing on Khmer text—never `uppercase` or `tracking-widest`.
- Khmer line-heights: `1.55–1.65` for display headings, `1.75–1.85` for body, buttons, and inputs.
- Avoid fixed single-line heights with `overflow-hidden`; add `pb-1` on `line-clamp-2` Khmer blocks.
- Keep Khmer font weights in `400–700`.

### Type Scale (Desktop / Mobile)
- **Hero:** EN `56px / 36px` (`1.08`) | KM `44px / 30px` (`1.55`)
- **H1:** EN `42px / 30px` (`1.15`) | KM `34px / 26px` (`1.55`)
- **H2:** EN `32px / 24px` (`1.22`) | KM `26px / 22px` (`1.60`)
- **H3:** EN `22px / 19px` (`1.30`) | KM `20px / 18px` (`1.65`)
- **Body Large:** EN `18px / 16px` (`1.60`) | KM `17px / 16px` (`1.80`)
- **Body Default:** EN `16px / 15px` (`1.60`) | KM `15.5px / 15px` (`1.75`)
- **UI / Price:** `14px` (`1.45` EN / `1.70` KM)
- **Eyebrow:** EN `12px` uppercase `tracking-[0.14em]` | KM `13px` normal case `tracking-normal`

---

## 3. Component State Standards
Every interactive component must implement:
- **Default**, **Hover**, **Focus-visible** (`2px` outline ring), **Active** (`scale-[0.99]` on buttons), **Disabled** (`opacity-45 cursor-not-allowed`), **Loading** (skeleton shimmer or `aria-busy="true"` spinner), **Empty**, and **Error** (`--status-danger-ink` + explicit inline message).
- All transitions/animations must degrade cleanly under `@media (prefers-reduced-motion: reduce)`.

## Informational currency preview

The header's USD/KHR toggle is a display-only demonstration. It uses a fixed illustrative rate of **1 USD = 4,100 KHR** (`DEMO_KHR_PER_USD` in `src/data/site.ts`) and rounds the displayed riel to the nearest whole number. USD cents remain the canonical sample price. This is not an exchange quote and must not be used for checkout or financial settlement; obtain an owner-approved rate and rounding policy before any production currency feature.

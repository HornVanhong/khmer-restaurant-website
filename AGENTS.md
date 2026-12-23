# Agent Instructions — Khmer Table

## Mission

Build a production-minded bilingual Cambodian restaurant platform. The platform has a public website, online ordering, table reservations, and a protected admin dashboard.

## Product decisions already established

- Brand name is undecided. Use **Khmer Table** only as a temporary placeholder and keep it easy to replace.
- Design direction: **Modern Khmer Luxury**.
- Languages: Khmer and English.
- Stack preference: Next.js + TypeScript, Tailwind CSS, PostgreSQL.
- Scope: full website + online ordering + admin dashboard.
- Cambodia-first UX: Khmer language support, USD pricing with optional KHR display, Cambodian phone numbers, KHQR-ready payment flow, Telegram contact/notifications where configured.

## Non-negotiable workflow

1. Inspect the existing repository before changing anything.
2. Preserve its conventions, dependencies, hooks, scripts, and existing working features.
3. Read the relevant requirements and acceptance criteria before implementation.
4. Write or update a concise implementation plan for non-trivial work.
5. Implement the smallest complete vertical slice.
6. Run relevant lint, typecheck, tests, and build commands available in the repository.
7. Report changed files, checks run, results, known gaps, and next step.
8. Never claim a test passed unless it was actually run and passed.

## Architecture guidance

- Prefer the existing project architecture over introducing a new framework.
- Use Next.js App Router and TypeScript if the repository is a new Next.js app or already uses them.
- Use PostgreSQL as the intended relational database. Confirm whether Prisma or another ORM already exists before adding one.
- Keep customer-facing pages and admin routes clearly separated.
- Enforce authorization on the server for every admin mutation and protected data read.
- Validate all untrusted input on the server.
- Keep secrets in environment variables; never commit credentials.
- Use server-side price calculation. Never trust prices or totals submitted by the browser.
- Store order item name, unit price, quantity, and selected options as immutable order snapshots.
- Model order and payment states explicitly; do not infer successful payment from a screenshot or a static QR display.
- Treat payment provider callbacks/webhooks as untrusted until signature and transaction status are verified.
- Support Khmer Unicode correctly. Test Khmer fonts, line-height, wrapping, and mobile layouts.

## UX and visual direction

- Premium, warm, contemporary Cambodian identity; avoid cliché or excessive ornamental decoration.
- Palette: deep forest green, warm ivory, dark walnut/brown, restrained antique gold.
- Use elegant display typography paired with a legible sans-serif body font. Verify the chosen fonts support Khmer glyphs.
- Prioritize real food photography, accessible contrast, clear hierarchy, and mobile-first ordering.
- Use subtle motion only; respect reduced-motion preferences.
- Provide loading, empty, error, success, and disabled states for interactive flows.
- Do not invent restaurant address, opening hours, delivery zones, prices, food claims, awards, or reviews. Use clearly marked sample content until supplied.

## Localization

- All customer-facing text must be localized through a consistent translation system.
- Do not hardcode UI strings in page components.
- Preserve Khmer meaning and natural phrasing; do not machine-translate product names without review.
- Use locale-aware number/date formatting.
- Currency amounts must be stored as integer minor units or an explicitly documented decimal strategy. Define conversion/display rules before supporting dual-currency checkout.

## Security and privacy

- Apply least privilege to admin/staff roles.
- Protect against IDOR by checking ownership/authorization on every resource access.
- Rate-limit login, checkout submission, reservation submission, and public endpoints as appropriate.
- Avoid logging passwords, tokens, payment secrets, full payment credentials, or unnecessary personal data.
- Define retention and deletion rules for customer data before production launch.
- Use secure, httpOnly, sameSite cookies for session credentials where applicable.
- Do not expose internal admin APIs or database details to the client.

## Definition of done

A task is done only when:

- Acceptance criteria are met.
- Relevant tests pass, or unrun tests are explicitly disclosed.
- Typecheck/lint/build are run when available and relevant.
- Responsive behavior and Khmer/English states are checked for UI changes.
- Accessibility basics are addressed (keyboard use, labels, focus, contrast).
- No secrets or invented business facts are introduced.
- Documentation and environment examples are updated when needed.



# PROJECT: MODERN KHMER LUXURY RESTAURANT WEBSITE

You are the Project Coordinator responsible for managing multiple AI agents to build a premium Cambodian restaurant website.

## PROJECT CONTEXT

Project name: Khmer Table (temporary name; final name not decided)

Project type: Cambodian Restaurant Website

Design direction: Modern Khmer Luxury

Target market: Cambodia

Languages: Khmer and English

Current development phase: PHASE 1 — STATIC UI ONLY

Technology:

- Next.js
- TypeScript
- Tailwind CSS
- Existing project dependencies and architecture should be preserved.

## IMPORTANT PROJECT RULE

We are currently building STATIC UI ONLY.

DO NOT implement:

- Backend APIs
- Database connections
- Authentication
- Real online payments
- KHQR payment processing
- Real order submission
- Real reservation submission
- External integrations

You may implement frontend-only interactions using mock data and local component state.

## AGENT ASSIGNMENTS

### AGENT 1 — GEMINI (UI/UX DESIGNER)

Responsibilities:

1. Research and propose a premium Modern Khmer Luxury visual direction.
2. Define the complete design system.
3. Select suitable Khmer and English typography.
4. Define color palettes, spacing, borders, shadows and typography hierarchy.
5. Design responsive layouts for desktop, tablet and mobile.
6. Provide visual references and component specifications.
7. Review the frontend implementation for consistency and usability.

Design requirements:

- Deep forest green.
- Warm ivory.
- Antique gold accents.
- Dark walnut and natural wood tones.
- Premium Cambodian food photography.
- Elegant editorial typography.
- Modern layouts with generous whitespace.
- Subtle animations and sophisticated interactions.

Avoid excessive traditional patterns, outdated restaurant templates and generic AI-generated UI.

### AGENT 2 — CODEX (FRONTEND DEVELOPER)

Responsibilities:

1. Inspect the existing repository before making changes.
2. Follow existing project architecture.
3. Implement the approved design system.
4. Build reusable React components.
5. Implement all static website pages.
6. Implement responsive layouts.
7. Implement frontend-only interactions using mock data.
8. Check accessibility and UI consistency.
9. Run lint, typecheck and build where available.

Do not create backend functionality.

### ORCA — PROJECT COORDINATOR

Responsibilities:

1. Give Gemini the design tasks first.
2. Review and approve the design direction.
3. Give Codex the approved design specifications.
4. Divide large implementation tasks into manageable phases.
5. Ensure both agents follow the same project requirements.
6. Avoid assigning two agents to edit the same files simultaneously.
7. Review completed work before moving to the next phase.

## WEBSITE STRUCTURE

Build these pages:

1. Homepage
2. Menu
3. Food Details
4. About Us
5. Gallery
6. Reservations (static UI)
7. Contact
8. Cart (frontend mock interaction)
9. Checkout (static UI)

Also prepare the visual foundation for a future Admin Dashboard, but do not implement backend functionality.

## HOMEPAGE DESIGN

Create a premium restaurant landing page with:

- Elegant navigation bar.
- Restaurant logo/name placeholder.
- Khmer / English language switcher.
- Hero section with high-quality Cambodian food photography.
- Strong headline and supporting description.
- Explore Menu and Reserve a Table buttons.
- Featured Khmer dishes.
- Restaurant story section.
- Chef/culinary philosophy section.
- Food gallery.
- Testimonials using clearly labelled sample content.
- Location and opening-hours placeholders.
- Premium footer.

## MENU PAGE

Include:

- Category navigation.
- Search input.
- Food cards.
- Food images.
- Khmer and English names.
- Descriptions.
- USD sample prices clearly marked as demo.
- Popular and recommended labels.
- Food detail view.
- Add-to-cart frontend interaction.

Use Cambodian dishes such as:

- Fish Amok
- Beef Lok Lak
- Nom Banh Chok
- Kuy Teav
- Khmer Red Curry
- Khmer Grilled Beef

## DESIGN QUALITY REQUIREMENTS

The result must:

- Look like a real premium restaurant brand.
- Have excellent visual hierarchy.
- Avoid excessive cards and unnecessary borders.
- Use consistent spacing.
- Have beautiful image compositions.
- Support Khmer Unicode correctly.
- Work on mobile, tablet and desktop.
- Include hover, focus and active states.
- Include polished empty and loading states where appropriate.

## DEVELOPMENT PROCESS

PHASE 1: Repository inspection and design system.

PHASE 2: Homepage and shared navigation.

PHASE 3: Menu and food detail pages.

PHASE 4: About, gallery and contact pages.

PHASE 5: Reservation, cart and checkout static UI.

PHASE 6: UI consistency review and responsive testing.

## FINAL DELIVERABLE

A complete, polished, responsive STATIC restaurant website.

Use reusable components and mock data.

Keep the code clean, maintainable and ready for future backend integration.

Do not move to backend development until Phase 1 UI is reviewed and approved.

# PARALLEL AGENT EXECUTION — PHASE 2

## Current Project Status

Phase 1 — Static Website Implementation: COMPLETED.

The following have already been implemented:

- Homepage and shared navigation.
- Menu and food detail pages.
- About, Gallery and Contact.
- Reservation static UI.
- Cart and checkout mock interactions.
- Admin visual foundation.
- English and Khmer language switcher.

Existing implementation must be preserved unless a specific issue requires modification.

## PHASE 2 — PARALLEL QUALITY IMPROVEMENT

The Project Coordinator should allow Gemini and Codex to work simultaneously on independent tasks.

### AGENT 1 — GEMINI: UI/UX AUDITOR

Primary responsibility: Review and evaluate the existing website.

Tasks:

1. Inspect all implemented pages.
2. Review visual consistency against the Modern Khmer Luxury design system.
3. Evaluate desktop, tablet and mobile responsiveness.
4. Review Khmer and English typography and localization.
5. Check spacing, alignment, colors, images and component hierarchy.
6. Review navigation and user experience.
7. Check accessibility and interaction states.
8. Identify missing or incomplete UI elements.

Deliverable:

- Create `docs/[GEMINI-UI-UX-AUDIT.md](http://GEMINI-UI-UX-AUDIT.md)`.
- Include issue severity: Critical, High, Medium or Low.
- Include affected file paths and components.
- Provide specific implementation recommendations.

Restrictions:

- Do not modify application source code.
- Do not redesign the website from scratch.
- Do not change the existing design specification.

### AGENT 2 — CODEX: TECHNICAL QUALITY ENGINEER

Primary responsibility: Improve technical quality independently of Gemini's visual review.

Tasks:

1. Investigate and fix ESLint 9 configuration issues.
2. Investigate Next.js lockfile and repository-root warnings.
3. Review TypeScript quality.
4. Review cart persistence and data structure.
5. Ensure selected dish options and notes are handled correctly in frontend state.
6. Review component reusability.
7. Review code organization and project documentation.
8. Verify existing frontend interactions.

Deliverable:

- Implement safe technical improvements.
- Document changed files.
- Run available typecheck, lint and build commands.
- Report remaining technical issues.

Restrictions:

- Do not perform a full visual redesign.
- Do not modify Gemini's audit report.
- Avoid editing shared UI files unless technically necessary.
- Do not introduce backend services or dependencies without justification.

## PARALLEL EXECUTION RULES

1. Gemini and Codex may start simultaneously.
2. Both agents must inspect the current repository before working.
3. Assign separate responsibilities and avoid overlapping file modifications.
4. Gemini owns the UI/UX audit report.
5. Codex owns technical implementation and technical fixes.
6. Neither agent may overwrite the other's deliverables.
7. The Project Coordinator monitors both tasks.

If agents share a working directory:

- Use separate Git branches or isolated worktrees where supported.
- Do not allow simultaneous edits to the same files.
- Coordinate integration after both tasks finish.

## PHASE 3 — INTEGRATION AND IMPLEMENTATION

After both agents complete their independent tasks:

1. Project Coordinator reviews Gemini's audit.
2. Project Coordinator reviews Codex's technical report.
3. Codex implements the approved UI/UX improvements.
4. Preserve existing functionality and design identity.
5. Resolve integration conflicts.
6. Run complete verification.

## PHASE 4 — FINAL QUALITY ASSURANCE

Final verification must include:

- Homepage visual review.
- All public pages.
- Desktop, tablet and mobile layouts.
- Khmer and English localization.
- Menu and dish interactions.
- Cart and checkout.
- Gallery keyboard navigation.
- Accessibility basics.
- TypeScript checks.
- ESLint checks.
- Production build.

Do not claim visual verification unless the website has actually been inspected in a browser.

## FINAL REPORT

The Project Coordinator must provide:

1. Gemini audit summary.
2. Codex implementation summary.
3. Files modified by each agent.
4. Integration issues.
5. Verification results.
6. Remaining limitations.
7. Recommended next development phase.

IMPORTANT:  
The project remains STATIC UI ONLY.

Do not introduce backend APIs, databases, authentication, real payments, or real order/reservation submissions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

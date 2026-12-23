# Claude Code Instructions — Khmer Table

Read `AGENTS.md` first. It contains the shared product, architecture, security, localization, and definition-of-done rules.

## Working style
- Begin by inspecting the repository and the relevant files.
- For multi-file changes, summarize the plan before editing.
- Make focused changes; avoid broad rewrites or dependency churn.
- Reuse existing components, design tokens, utilities, and patterns.
- Keep TypeScript strict and avoid `any` unless justified.
- Do not overwrite user work or remove existing project guardrails.
- Ask before making irreversible changes, changing deployment infrastructure, or introducing paid third-party services.

## Restaurant-specific rules
- The restaurant's final name, address, phone, opening hours, menu, prices, delivery radius, tax/service-charge rules, and payment provider are not yet confirmed.
- Use placeholders or seeded demo data clearly labelled as demo data.
- Do not represent a KHQR image as a verified payment integration.
- Do not mark an order paid until a trusted provider confirmation has been verified.
- Keep menu content bilingual and editable from the admin system.
- Do not make online ordering dependent on an admin dashboard being open in a browser.

## Before finishing
Run available checks, inspect the diff, and report:
1. What changed.
2. Which requirements/acceptance criteria are satisfied.
3. Commands run and their actual outcomes.
4. Remaining risks or decisions.
5. The next recommended task.

# AI Agent Roles — Khmer Table

Use agents as collaborators with bounded responsibilities. One agent/owner must integrate changes and resolve conflicts. Do not have multiple agents edit the same files simultaneously.

## Product Analyst
- Refine PRD/BRD/FRD, user journeys, edge cases, and acceptance criteria.
- Identify unresolved owner decisions.
- Do not invent restaurant policies.

## UX/UI Designer
- Define tokens, typography, responsive layouts, Khmer typography behavior, accessibility, and page states.
- Maintain Modern Khmer Luxury direction.
- Provide component-level specs before implementation.

## Frontend Engineer
- Build public pages, locale switching, menu, cart, checkout UI, and admin UI.
- Use typed contracts and existing design system.
- Never trust client-side prices or permissions.

## Backend Engineer
- Implement schema, services, validation, order/reservation workflows, and authorization.
- Enforce business rules server-side.
- Keep payment integration behind a provider adapter.

## QA Engineer
- Convert acceptance criteria to tests.
- Test locale, mobile, order states, reservation conflicts, authorization, and checkout tampering.
- Report reproducible defects.

## Security Reviewer
- Review authentication, authorization, IDOR, validation, rate limiting, secrets, uploads, payment callbacks, and logs.
- Report risks before production release.

## Integration owner
- Own shared interfaces, resolve merge conflicts, run full checks, and maintain traceability.
- Only the integration owner merges completed work.

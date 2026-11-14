# MindCare — OpenCode Project Instructions

You are working on MindCare, a modern in-person psychology counselling clinic booking website.

## Mandatory first steps

1. Inspect the repository, package manager, existing source tree and git status before changing files.
2. Read the relevant documents before implementation:
   - `docs/product-requirements.md`
   - `docs/design.md`
   - `docs/architecture.md`
   - `docs/ui-specification.md`
   - `docs/implementation-plan.md`
   - `docs/security-and-privacy.md`
3. If a codebase already exists, adapt it rather than replacing it.
4. Maintain a concise implementation checklist and update `docs/implementation-status.md`.

## Product truths — do not change without asking

- Product: MindCare, a single psychology counselling clinic.
- Consultation mode: in-person/offline only.
- Initial scope: complete responsive frontend for public, patient, psychologist and admin experiences.
- Payments: later phase. No live payment integration in the initial frontend.
- Use fictional seed/demo people and data only.
- The site is an appointment and clinic operations product, not a diagnostic or therapy-delivery product.

## Engineering standards

- TypeScript strict mode. Avoid `any`; use `unknown` and narrow it.
- Use small, composable React components and feature-oriented folders.
- Keep route definitions, domain types, mock repositories and UI components separate.
- Use semantic HTML, keyboard-accessible controls, visible focus states and accessible labels.
- Use responsive layouts from mobile upward.
- Avoid giant page components, duplicated navigation, hard-coded repeated data and magic strings.
- Keep UI states complete: loading, empty, error, success, disabled and validation.
- Use consistent date/time formatting. The clinic timezone is `Asia/Kolkata` unless clinic configuration says otherwise.
- Do not add a dependency without explaining why it is needed.
- Do not add API keys, credentials, secrets or real personal data to source control.
- Never claim a booking, payment, notification or backend operation succeeded unless the implementation actually performed it.

## Frontend implementation rules

- Build the complete visual system from `docs/design.md`.
- Use reusable app shells for public, patient, psychologist and admin areas.
- Use realistic fictional demo data and clearly label demo-only behavior.
- Booking flow must validate required fields and prevent selecting unavailable demo slots.
- Since backend integration is deferred, persist demo-only interactions locally only when useful; label this behavior as demo data and do not present it as a secure production booking.
- Use a single source of truth for navigation items and route metadata where practical.
- Do not expose admin or clinician pages as public navigation items.

## Clinical privacy and safety

- Do not collect symptoms, diagnoses, trauma history or counselling notes in the MVP booking form.
- Only collect the minimum information needed to request an appointment.
- Do not create patient clinical records or notes in the frontend demo.
- Do not expose one patient's appointment details to another.
- Add a clear notice that the clinic website is not an emergency service.
- Follow `docs/security-and-privacy.md` before any backend or production work.

## Verification

Before marking a task complete:
1. Run typecheck.
2. Run lint.
3. Run unit/component tests.
4. Run production build.
5. If routes or booking behavior changed, run relevant Playwright/e2e tests when configured.
6. Report exact commands and outcomes. Never claim checks passed if they were not run.

## Collaboration and agents

Delegate bounded work to specialists when useful:
- `@mindcare-ui` for visual system and reusable components.
- `@mindcare-frontend` for React routes and feature implementation.
- `@mindcare-qa` for tests and accessibility checks.
- `@mindcare-security` for privacy and security review.
- `@mindcare-architect` for architecture and data model review.

The primary agent owns integration, consistency, dependency decisions and final verification. Avoid having multiple agents edit the same files concurrently. Ask specialists for plans/reviews first when file ownership may overlap.

## Documentation

Update the relevant docs when product behavior, routes, data contracts, dependencies or implementation status changes. Keep docs aligned with actual code; mark planned features as planned, not implemented.

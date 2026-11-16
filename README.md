# MindCare — Psychology Clinic Booking Website

A single-clinic, in-person psychology counselling appointment platform.

## Product scope

- Public clinic website: home, about, services, psychologist directory, psychologist profiles, contact and booking.
- Patient portal: dashboard, appointments, profile and notifications.
- Psychologist portal: dashboard, schedule, appointments, availability and professional profile.
- Clinic admin portal: dashboard, appointments, psychologists, patients, services, availability, reviews and settings.
- First milestone: complete responsive frontend with realistic demo data.
- Later milestones: Supabase authentication/database, transactional booking, notifications and (optionally) Razorpay.

## Start here

1. Read `AGENTS.md`.
2. Read `docs/design.md`, `docs/product-requirements.md` and `docs/architecture.md`.
3. Read `docs/implementation-plan.md` and `docs/implementation-status.md`.
4. Use OpenCode's `@mindcare-orchestrator` agent or the `/mindcare-build` command.
5. Phases 0–6 (complete demo frontend) are implemented. Phase 7 (Supabase) is the next planned
   milestone; do not start it without explicit approval.
6. Verify the app with the commands in `docs/development-workflow.md`.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run lint
npm run test
npm run build
npm run preview
```

Demo roles are selected on `/login` (no password). All data is fictional and stored only in the
browser; there is no backend, authentication provider, notification delivery or payment.
`docs/implementation-status.md` records what is implemented, current verification results and
known limitations.

## OpenCode files

- `.opencode/agents/` — specialist agents.
- `.opencode/skills/` — reusable project skills.
- `.opencode/commands/` — repeatable workflows.
- `opencode.json` — project instructions and OpenCode configuration.

## Important product boundaries

- This is one clinic, not a marketplace.
- Consultations are in person only.
- Do not implement video/audio sessions.
- Payments are intentionally deferred. Show clear “Pay at clinic” / “Payment integration coming later” UX where relevant; do not simulate a successful online payment.
- Do not build diagnosis, treatment recommendations, clinical note-taking or AI mental-health advice into the booking MVP.
- Do not use real patient information. Seed only clearly fictional demo data.

## Recommended stack

React + Vite + TypeScript, Tailwind CSS, shadcn/ui-compatible components, React Router, TanStack Query, React Hook Form, Zod, Lucide icons, Supabase (later), PostgreSQL (later), Vitest, React Testing Library and Playwright.

The implementation agent must inspect the existing repository before scaffolding and preserve existing working code where possible.

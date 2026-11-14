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
3. Read `docs/implementation-plan.md`.
4. Use OpenCode's `@mindcare-orchestrator` agent or the `/mindcare-build` command.
5. Implement Phase 0 and Phase 1 only unless explicitly asked to continue.
6. Verify the app with the commands in `docs/development-workflow.md`.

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

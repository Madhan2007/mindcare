# Implementation Plan — MindCare

## Guiding rule

Build in vertical slices. Finish and verify each phase before moving to the next. Do not build all pages as disconnected static mockups.

## Phase 0 — Repository inspection and scaffold

1. Inspect existing files, package manager, Node version and git status.
2. If empty, scaffold React + Vite + TypeScript.
3. Configure Tailwind using the current official Vite integration.
4. Add React Router, Lucide, React Hook Form, Zod and testing tools only as needed.
5. Add scripts: `dev`, `build`, `preview`, `typecheck`, `lint`, `test`.
6. Add `.gitignore`, `.env.example` and README.
7. Confirm app starts and builds.

Exit criteria:
- Clean scaffold.
- Strict TypeScript.
- Build and lint scripts work.
- No secrets committed.

## Phase 1 — Design system and shared shell

1. Add color, typography, spacing, radius and shadow tokens from `design.md`.
2. Implement buttons, cards, badges, fields, dialogs, toasts, skeletons and empty states.
3. Implement public header/footer and responsive mobile navigation.
4. Implement patient, psychologist and admin shells.
5. Add route-level loading and 404/unauthorized states.
6. Verify mobile and desktop.

Exit criteria:
- Shared components are reusable.
- Keyboard navigation works.
- Layout is responsive.
- Visual tokens are centralized.

## Phase 2 — Public website

Implement:
- Home
- About
- Services
- Psychologist directory
- Psychologist profile
- Contact
- Login/register presentation

Use mock repository interfaces and fictional sample data. No real authentication yet.

Exit criteria:
- All public links work.
- Directory search/filter works.
- Profile CTAs enter the booking flow.
- No invented real credentials or reviews.

## Phase 3 — Booking flow (demo only)

1. Service selection.
2. Psychologist selection where applicable.
3. Date selection.
4. Available demo slot selection.
5. Minimal patient details.
6. Review summary.
7. Demo-only confirmation state.

Exit criteria:
- Invalid/inactive/unavailable selections are blocked.
- Required fields validate.
- Demo confirmation explicitly says no real request was sent.
- No payment flow or fake payment success.

## Phase 4 — Patient portal (demo)

- Dashboard.
- Appointment list.
- Appointment details.
- Profile.
- Notifications.

Exit criteria:
- Role-aware navigation.
- Empty and populated states.
- Demo-only data clearly identified.

## Phase 5 — Psychologist portal (demo)

- Dashboard.
- Schedule.
- Appointment list/details.
- Availability editor.
- Public profile editor.

Exit criteria:
- Schedule interactions work with mock data.
- Demo data is clearly identified.
- No clinical notes feature.

## Phase 6 — Admin portal (demo)

- Dashboard.
- Appointment management.
- Psychologist CRUD.
- Patient directory.
- Service CRUD.
- Availability and clinic hours.
- Review moderation UI.
- Settings.

Exit criteria:
- Tables have search/filter/empty states.
- Forms validate.
- Destructive actions require confirmation.

## Phase 7 — Supabase integration

Do only after frontend flows are stable:
1. Create Supabase project.
2. Add environment variables via `.env.local`.
3. Create migrations and seed fictional demo data.
4. Add Auth and role provisioning.
5. Add RLS policies and tests.
6. Implement repositories.
7. Implement booking transaction/RPC.
8. Replace mock repositories with Supabase repositories.
9. Add integration tests.

Exit criteria:
- RLS tests pass.
- No service-role key in browser.
- Booking concurrency is safe.
- Demo mode is removed or clearly separated from production.

## Phase 8 — Notifications and deployment

- Email confirmation/reminder provider.
- Discreet message templates.
- Retry/idempotency.
- Vercel deployment.
- Production environment configuration.
- Domain, privacy and terms review.
- Monitoring and backup checks.

## Phase 9 — Payments (explicitly deferred)

Only implement after clinic policy is decided:
- Razorpay checkout.
- Server-side order creation and signature verification.
- Webhook verification and idempotency.
- Refund/cancellation rules.
- Reconciliation and receipts.

Never trust client-side payment success.

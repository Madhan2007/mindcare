# Implementation Status

This file is maintained by the implementation agent.

## Current milestone

Phase 0–6 are implemented as a **frontend-only demo**. There is no backend, authentication
provider, payment provider or notification delivery in this build. Every record is fictional and
stored in the browser.

## Phase checklist

- [x] Phase 0 — Repository inspection and scaffold
- [x] Phase 1 — Design system and shared shell
- [x] Phase 2 — Public website
- [x] Phase 3 — Demo booking flow
- [x] Phase 4 — Patient portal
- [x] Phase 5 — Psychologist portal
- [x] Phase 6 — Admin portal
- [ ] Phase 7 — Supabase integration (not started)
- [ ] Phase 8 — Notifications and deployment (not started)
- [ ] Phase 9 — Payments (deferred by product decision)

## What is implemented

### Stack and foundation

- React 19, Vite, TypeScript strict mode, Tailwind CSS v4 (CSS-first `@theme` tokens).
- React Router 7 with route-level code splitting (`React.lazy` + a shared `Suspense` boundary).
- TanStack Query for repository-backed data and mutations.
- React Hook Form + Zod for the booking details, registration and admin edit forms.
- Lucide React icons; DM Serif Display + Inter via Google Fonts with system fallbacks.
- Scripts: `dev`, `build`, `preview`, `typecheck`, `lint`, `test`, `test:watch`.

### Design system (`src/components/ui`, `src/styles/index.css`)

- Colour, type, radius, shadow and spacing tokens from `docs/design.md`.
- `Button`, `buttonClasses`, `Card`, `Badge`/`StatusBadge`, `Avatar`, `Container`, `Section`,
  `PageHeader`, form fields (`FormField`, `Input`, `Select`, `Textarea`), `Dialog`,
  `ConfirmDialog`, `Toast`, `DataTable`, `MetricCard`, `EmptyState`, `ErrorState`, `Skeleton`.
- Focus-visible styles globally, reduced-motion support, skip link, semantic landmarks.

### Layouts and navigation

- `PublicLayout` with header, mobile drawer, footer, emergency notice and policy links.
- `PatientLayout`, `PsychologistLayout` and `AdminLayout` via a shared `DashboardShell`
  (desktop sidebar, mobile drawer, role label, sign-out).
- Role guards (`RequireRole`) for UX only; they are explicitly not a security boundary.
- Branded 404, access-denied and route-error pages.

### Public site

- `/` home: hero, trust strip, services preview, psychologist preview, first-visit steps,
  clinic section, FAQs, final CTA, footer.
- `/about`, `/services`, `/psychologists`, `/psychologists/:slug`, `/contact`.
- `/book` psychologist chooser and the `/book/:psychologistId` four-step flow:
  service → date & time → details → review → demo confirmation.
- `/login` demo role switcher (patient, psychologist, admin) and `/register` (demo only,
  validates and saves a demo patient locally).
- `/policies/privacy|terms|cancellation|emergency`.

### Booking integrity (demo scope)

- Slot generation in `src/features/availability/slots.ts` respects weekly windows, breaks,
  leave, clinic closures, service duration, notice period and existing appointments.
- The repository re-checks service/psychologist state, slot availability, notice period and
  overlapping appointments immediately before writing, even though the UI already filtered.
- Unavailable slots are disabled with a reason; today's past times are disabled.
- The confirmation screen states clearly that nothing was sent to the clinic and no payment
  was taken.
- Cancellation/reschedule use the demo 24-hour notice rule and are enforced in the repository.

### Patient portal

- Dashboard with next appointment, counts and coming-up list.
- Appointment list with status filters, appointment detail with ownership check.
- Reschedule dialog with re-checked availability; cancel with confirmation.
- Minimal contact profile editing; demo notifications list.

### Psychologist portal

- Today's agenda, upcoming requests and operational counts.
- 7/14-day schedule agenda and searchable/status-filtered appointment list.
- Weekly working windows, breaks and leave/exception editor.
- Public profile editor with live preview.
- Status actions limited to valid transitions. Completion and no-show are only offered after
  the appointment start time, and the repository enforces the same rule.

### Admin portal

- Operational dashboard with labelled demo metrics and today's schedule.
- Appointment table with search, status, psychologist and date filters; deep link from the
  dashboard via `?status=requested`.
- Psychologist management (edit, activate/deactivate with confirmation).
- Patient directory (minimum contact fields only).
- Service create/edit/activate with validation.
- Clinic hours, closures and per-psychologist availability overview.
- Review moderation (approve/reject) for optional, consented sample reviews.
- Clinic settings incl. timezone, confirmation policy, cancellation notice and demo reset.

### Data and demo state

- Domain types in `src/types/domain.ts`; repository interfaces in `src/data/repositories`.
- Eight mock repositories over an in-memory store persisted to `localStorage`
  (`mindcare.demo-state`, versioned) with simulated latency (disabled in tests).
- Demo session stored separately (`mindcare.demo-session`) and labelled as UX-only.
- Seed data: 1 clinic, 5 services, 4 psychologists, 5 patients and fictional appointments,
  reviews and notifications relative to the clinic date.
- Admin → Settings → Reset demo data restores the seed.

## Verification

Last verified: 16 Nov 2026

| Command | Result |
|---|---|
| `npm run typecheck` | Pass (exit 0, no diagnostics) |
| `npm run lint` | Pass (exit 0, 0 errors, 14 warnings) |
| `npm run test` | Pass (4 files, 28 tests) |
| `npm run build` | Pass (exit 0, 423 ms) |

Build output: main bundle `dist/assets/index-*.js` 403.96 kB (124.82 kB gzip); CSS 60.49 kB
(10.66 kB gzip). Each route is a separate lazy chunk, so the 500 kB warning no longer appears.

Manual browser checks (Playwright against the Vite dev server):

- All public, patient, psychologist and admin routes render with zero console errors.
- Role guards redirect unauthenticated visitors to `/login` and block cross-role access.
- Full demo booking completed, then verified in the patient portal; the booked time was
  blocked on a second attempt and overlapping 30-minute slots were also blocked.
- Patient reschedule and cancel confirmed; status changes propagate to the psychologist view.
- Admin confirmation of a requested appointment updates filters and counts.
- Clinic settings saved and reloaded; demo reset restored seed data.
- No horizontal overflow at 390 px or 768 px across all routes.
- Basic accessibility audit on representative pages: one `h1` each, no duplicate DOM ids,
  no unlabeled form controls, no empty buttons/links, no images without `alt`.

## Known limitations and warnings

- No backend, real authentication, RLS, email/SMS or payment. Demo state is not secure or
  authoritative; a production booking must be re-validated server-side in a transaction.
- Client route guards are UX only; do not treat them as authorization.
- Clinic name, address, phone, email, fees and confirmation policy are placeholders flagged in
  the UI. Psychologists, qualifications, experience and reviews are fictional demo content.
- Clinic timezone changes are stored but slot logic assumes `Asia/Kolkata` formatting strings in
  a few display labels (for example "IST"); review before enabling other timezones.
- Lint reports 14 warnings and no errors. They are Fast Refresh export-shape advisories,
  ref-cleanup advisories in drawer focus handling, `useMemo` dependency advisories for
  `?? []` fallbacks, and one React Compiler notice about React Hook Form `watch`.
- `npm audit` previously reported moderate advisories in dev-only tooling; not addressed yet.
- Automated accessibility testing (axe) and Playwright end-to-end specs are not configured.
  The current browser checks were performed manually through the Playwright MCP session.
- No analytics, monitoring, backup or deployment configuration exists yet.

## Decisions and blockers

Decisions taken:

- Scaffolded manually because the repository already contained documentation; the Vite template
  would have prompted in a non-empty directory.
- Tailwind v4 CSS-first tokens instead of a JS config.
- Removed deprecated `baseUrl` from `tsconfig.json` (required by TypeScript 6); `paths` are
  resolved relative to the tsconfig.
- No date library: timezone-aware helpers in `src/lib/datetime.ts` using `Intl`.
- Initials-based avatars and an abstract SVG clinic scene instead of invented portraits.
- Demo interactions persist to `localStorage` with explicit "demo only" labelling.

Open product inputs (blocking production, not the demo):

- Legal clinic name, address, phone, email, opening hours and map location.
- Real psychologist identities, portraits, verified qualifications and registrations.
- Confirmed cancellation/notice policy, fee display and payment-at-clinic policy.
- Verified local emergency contacts for the emergency notice.
- Whether new requests stay manual or auto-confirm.

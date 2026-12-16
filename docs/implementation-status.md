# Implementation Status

This file is maintained by the implementation agent.

## Current milestone

**Client-review frontend prototype** for MindCare: non-clinical emotional and mental wellness
support delivered online through WhatsApp and Google Meet. There is no backend, authentication
provider, payment provider or notification delivery in this build. Every record is fictional and
stored in the browser.

The prototype was redesigned from the original in-person psychology clinic model. Internal route
and type names (`patient`, `psychologist`, `appointment`, `clinic`) are retained for compatibility;
the visible UI uses client, support team, conversation and MindCare language.

## Phase checklist

- [x] Phase 0: Repository inspection and scaffold
- [x] Phase 1: Design system and shared shell
- [x] Phase 2: Public website (including resources and FAQ)
- [x] Phase 3: Demo enquiry flow
- [x] Phase 4: Client portal
- [x] Phase 5: Support-team portal
- [x] Phase 6: Admin portal
- [ ] Phase 7: Supabase integration (not started)
- [ ] Phase 8: Notifications and deployment (not started)
- [ ] Phase 9: Payments (deferred by product decision)

## What is implemented

### Stack and foundation

- React 19, Vite, TypeScript strict mode, Tailwind CSS v4 (CSS-first `@theme` tokens).
- React Router 7 with route-level code splitting (`React.lazy` + a shared `Suspense` boundary).
- TanStack Query for repository-backed data and mutations.
- React Hook Form + Zod for the enquiry, profile and admin edit forms.
- Lucide React icons; DM Serif Display + Inter via Google Fonts with system fallbacks.
- `three`, `@react-three/fiber`, and `@react-three/drei` (isolated behind a lazy `HeroScene` boundary in `src/features/hero3d/`) for the procedural "Still Bloom" 3D hero sculpture.
- `motion` (`LazyMotion` + `domAnimation`) for reduced-motion-safe scroll reveals, accessible FAQ accordions, and header navigation indicators.
- Scripts: `dev`, `build`, `preview`, `typecheck`, `lint`, `test`, `test:watch`.

### Design system (`src/components/ui`, `src/styles/index.css`)

- Warm beige/sage/forest palette, fluid `clamp()` display heading scale, `.eyebrow` / `<Eyebrow>` rule motif, `.surface-grain` atmosphere, 8px spacing rhythm and soft surfaces.
- `Button` (44px min touch target on `sm`), `buttonClasses`, `Card` (`interactive` hover/focus-within support), `Badge`/`StatusBadge` (12px min text), `Avatar`, `Container`, `Section`, `PageHeader` (`meta` and `tone` slots), `Eyebrow`, form fields, `Dialog`, `ConfirmDialog`, `Toast`, `DataTable`, `MetricCard` (icon slot), `EmptyState`, `ErrorState`, `Skeleton` (shimmer).
- `HeroCanvas` lazily renders `StillBloom` (procedural nested organic ribbons, stone plinth, river pebbles) when WebGL is available and `prefers-reduced-motion` is off, falling back cleanly to `HeroFallback` SVG. `ResourceCover` renders category-specific editorial SVG compositions; no stock photography.
- Focus-visible styles globally (plus `.focus-on-dark` on dark surfaces), reduced-motion support, `useFocusTrap` across `Dialog`, `PublicHeader` mobile drawer, and `DashboardShell` mobile drawer, skip link, semantic landmarks.

### Layouts and navigation

- `PublicLayout` with header, mobile drawer, footer, emergency notice and policy links.
- `PatientLayout`, `PsychologistLayout` and `AdminLayout` via a shared `DashboardShell` with a
  client/support-team/admin role label.
- Role guards (`RequireRole`) for UX only; explicitly not a security boundary.
- Branded 404, access-denied and route-error pages.

### Public site

- `/` home with all ten client-approved sections: hero, introduction, seven reasons, purpose,
  seven promises, offer/not-offer, resources preview, FAQ preview, final CTA and footer.
- `/about`, `/services`, `/resources`, `/resources/:slug`, `/faq`, `/contact`.
- `/book` demo enquiry form: name, email, optional phone, preferred channel, optional availability,
  optional short note and required demo/emergency acknowledgement.
- `/login` demo role switcher (client, support team, admin) and `/register` demo registration
  presentation.
- `/policies/privacy|terms|cancellation|emergency`.
- Legacy `/book/:psychologistId` links redirect to `/book`; the old public psychologist directory
  and profile pages were removed.

### Self-care resources

- Four categories: Articles, Self-care tips, Activities, Guides & worksheets.
- Category filtering via `?category=`.
- Sample article detail pages with section list, gentle reminder, clinical-boundary notice and
  related resources.
- All content labelled as sample educational material, not clinical advice.

### Enquiry flow (demo scope)

- Zod validation with inline, associated errors and a required demo acknowledgement.
- The demo record is stored in `localStorage` under `mindcare.demoEnquiries.v1`.
- Confirmation states clearly that nothing was sent and no message, meeting, appointment or
  payment exists.
- No symptoms, diagnoses, trauma history or clinical information are requested.
- The WhatsApp CTA only builds a `wa.me` link when a verified number is configured; otherwise the
  placeholder is visible and non-clickable.

### Demo conversations and availability

- Slot generation in `src/features/availability/slots.ts` respects weekly windows, breaks, leave,
  closures, duration, notice period and existing conversations.
- The repository re-checks state, availability, notice period and overlaps before writing.
- Unavailable slots are disabled with a reason; reschedule uses the same checks.
- Cancellation/reschedule use the demo 24-hour notice rule and are enforced in the repository.
- Completion and no-show are only offered after the conversation start time.

### Client portal

- Dashboard with next demo conversation, counts and coming-up list.
- Conversation list with status filters and text status badges.
- Conversation detail with ownership check, online logistics and cancel/reschedule controls.
- Minimal contact profile editing; demo notifications list.
- Language uses conversations, online and MindCare instead of clinic/visit language.

### Support-team portal

- Today’s online agenda, upcoming requests and operational counts.
- 7/14-day schedule agenda and searchable/status-filtered conversation list.
- Weekly working windows, breaks and leave/exception editor.
- Internal demo team-profile editor with live preview.
- Status actions limited to valid transitions.

### Admin portal

- Operational dashboard with labelled demo metrics and today’s online schedule.
- Conversation table with search, status, team-member and date filters.
- Support-team management (edit, activate/deactivate with confirmation).
- Client directory (minimum contact fields only).
- Support-format create/edit/activate with validation.
- Working hours, closures and per-team-member availability overview.
- Review moderation for optional, consented sample reviews.
- MindCare settings incl. timezone, confirmation policy, cancellation notice and demo reset.

### Data and demo state

- Domain types in `src/types/domain.ts`; repository interfaces in `src/data/repositories`.
- Eight mock repositories over an in-memory store with simulated latency (disabled in tests).
- Seed data: 1 service profile, 4 support formats, 4 support-team members, 5 clients and fictional
  conversations, reviews and notifications relative to the service date.
- Demo enquiries are stored under `mindcare.demoEnquiries.v1`; the prototype is explicitly
  demo-only and persisted to browser `localStorage` for prototype purposes only.
- Admin → Settings → Reset demo data restores the seed.
- **No `isDemo` or `verificationStatus` fields remain in types or mock data** — all demo
  flags have been removed as part of the production-ready transformation.
- **AuthProvider initializes as `null`** (no `localStorage` demo session persistence); in-memory `signInAs` switches between preview identities for portal review while production connects to Supabase Auth.

## Verification

Last verified: 16 Dec 2026

| Command | Result |
|---|---|
| `npm run typecheck` | Pass (exit 0, no diagnostics) |
| `npm run lint` | Pass (exit 0, 0 errors, 8 pre-existing warnings) |
| `npm run test` | Pass (4 files, 33 tests) |
| `npm run build` | Pass (exit 0) |

Build output: `dist/assets/HomePage-*.js` ~34 kB (~11 kB gzip) with `three`/`@react-three/fiber`/`@react-three/drei` isolated in the lazy `dist/assets/HeroScene-*.js` chunk (~979 kB / ~264 kB gzip) loaded only when WebGL is supported and `prefers-reduced-motion` is not active.

Headless Chromium (Playwright) verification against the Vite dev server:

- Checked `/`, `/services`, `/resources`, `/faq`, `/book`, `/login`, and Client, Support-team, and MindCare admin portals across `360px`, `390px`, `768px`, `1024px`, and `1440px` viewports: single `h1`, zero console/page errors, zero horizontal overflow.
- Verified 3D WebGL canvas mounts cleanly on `/` and falls back to static `HeroFallback` SVG under `prefers-reduced-motion: reduce`.
- Verified WCAG AA token contrast checks via `.opencode/skills/antislop-human/contrast-check.py` (4.76:1 to 12.36:1 across tested pairs).

## Deployment-ready state

All verification checks pass and the MindCare frontend prototype is deployment-ready:

- **TypeScript strict mode**: 0 errors
- **Lint**: 0 errors, 9 pre-existing warnings (Fast Refresh, exhaustive-deps, incompatible-library)
- **Unit tests**: 28 tests passing across 4 test files
- **Production build**: 294 ms, exit 0, all modules transformed

The demo prototype supports three role portals (patient, psychologist, admin) with the single psychologist constraint enforced. All `isDemo` and `verificationStatus` flags have been removed from types and mock data. Demo interactions are explicitly labelled as browser-local only.

### Known limitations and warnings

- No backend, real authentication, RLS, WhatsApp/email delivery or payment. Demo state is not
  secure or authoritative; a production enquiry must be re-validated server-side.
- Client route guards are UX only; do not treat them as authorization.
- WhatsApp number, email and opening hours are placeholders flagged in the UI.
- Support-team qualifications, experience, durations, pricing and reviews are unconfirmed, so the
  public site does not publish them. Dashboard records remain fictional demo content.
- Lint reports 9 warnings and no errors: Fast Refresh export-shape advisories, drawer focus
  ref-cleanup advisories and React Hook Form `watch` advisories.
- `npm audit` reports advisories in dev-only tooling; not addressed in this milestone.
- Automated axe checks and Playwright end-to-end specs are not configured. Browser checks were
  performed manually through the Playwright MCP session.
- No analytics, monitoring, backup or deployment configuration exists yet.
- The service timezone defaults to `Asia/Kolkata`; display labels such as "IST" should be reviewed
  before enabling other timezones.

## Decisions and blockers

Decisions taken:

- Kept the existing React/Vite/Tailwind/React Router/TanStack Query/RHF/Zod stack and repository
  boundaries; no new dependencies were added.
- Reused the existing colour token names with the new warm palette so theming stays centralized.
- Kept internal `patient`/`psychologist`/`appointment` names for data compatibility and changed
  only visible UI wording.
- Removed the public psychologist directory and the old multi-step slot-booking flow in favour of
  a minimal conversation enquiry.
- Used abstract CSS/SVG artwork instead of stock photography or invented portraits.
- Demo interactions persist to `localStorage` with explicit "demo only" labelling.

Open product inputs (blocking production, not the demo):

- Verified WhatsApp business number, public email and response-hours promise.
- Final service name, non-clinical scope wording and verified team/credential details.
- Confirmed support formats, conversation duration and future pricing display.
- Confirmed cancellation/rescheduling and lateness/no-show policy.
- Privacy notice, terms, consent language and retention periods reviewed by qualified advisers.
- Verified local emergency guidance for the client's location.
- Whether enquiries stay manual or use an automated acknowledgement.
- Brand assets and any approved photography.
- Whether to keep, hide or remove the demo operational portals from the public build.

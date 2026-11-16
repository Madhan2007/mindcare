# Acceptance Criteria — MindCare

Status legend: `[x]` verified in this milestone, `[~]` partially delivered or spot-checked,
`[ ]` not delivered yet.

Verified on 16 Nov 2026 against the demo frontend. See `docs/implementation-status.md` for
commands, results and limitations.

## Global

- [x] All pages use the MindCare design tokens.
- [x] Header/footer and role shells are consistent.
- [x] Responsive at 360px, 390px, 768px, 1024px and 1440px (no horizontal overflow at 360/390/768
      across all routes; 1024 and 1440 reviewed visually).
- [~] Keyboard navigation and visible focus states work (skip link, mobile drawer focus
      open/close/return and focus-visible styles verified; not exhaustively audited on every
      control).
- [x] No console errors on primary routes.
- [x] 404 and unauthorized pages exist.
- [x] Demo content is labelled and fictional.

## Public website

- [x] Home page contains all planned sections.
- [x] Services page lists available demo services.
- [x] Psychologist directory supports search and filters.
- [x] Psychologist profile pages show profile and booking CTA.
- [x] Contact page shows clinic placeholder details without inventing real contact data.
- [x] Footer includes privacy, terms and emergency notice.

## Booking

- [x] Booking flow can be completed using demo data.
- [x] Service and psychologist selection are validated.
- [x] Unavailable slots cannot be selected (past, booked and overlapping times are disabled with a
      reason; the repository re-checks before writing).
- [x] Patient contact form validates.
- [x] Review step shows all appointment details.
- [x] Confirmation says “Demo only — not sent to clinic”.
- [x] No online payment integration or fake payment confirmation exists.

## Patient portal

- [x] Dashboard shows next appointment or empty state.
- [x] Appointment list supports status filters.
- [x] Details page shows logistics only.
- [x] Profile form validates.
- [x] Demo mode is visible.

## Psychologist portal

- [x] Dashboard shows today's schedule.
- [x] Schedule presents a grouped agenda over a selectable 7/14-day range (calendar grid view is
      not implemented in this milestone).
- [x] Appointment statuses are visible.
- [x] Availability editor supports demo changes.
- [x] No clinical notes are collected.
- [x] Completion/no-show actions are only offered after the appointment start time.

## Admin portal

- [x] Dashboard demo metrics are labelled.
- [x] Appointment table supports search/filter.
- [x] Psychologist and service forms validate.
- [x] Patient table exposes only minimum demo information.
- [x] Destructive actions require confirmation.
- [x] Settings page has explicit placeholder values.

## Quality

- [x] TypeScript strict check passes.
- [x] Lint passes (0 errors; 14 warnings documented in `docs/implementation-status.md`).
- [x] Unit/component tests pass (4 files, 28 tests).
- [x] Production build passes.
- [ ] Critical booking flow has an end-to-end test when Playwright is configured (Playwright test
      suite not yet configured; the flow was exercised manually through browser automation).

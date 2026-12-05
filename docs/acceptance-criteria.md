# Acceptance Criteria — MindCare

Status legend: `[x]` verified in this milestone, `[~]` partially delivered or spot-checked,
`[ ]` not delivered yet.

Verified on 5 Dec 2026 against the redesigned client-review frontend. See
`docs/implementation-status.md` for commands, results and limitations.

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

- [x] Home page contains all ten approved sections in order.
- [x] About, support formats, resources, FAQ and contact pages are complete and linked.
- [x] Resource listing supports category filtering via `?category=`.
- [x] Resource detail pages include sample labels, boundaries and related resources.
- [x] Contact page shows labelled WhatsApp/email placeholders without inventing real data.
- [x] Footer includes privacy, terms, cancellation and emergency notices.
- [x] WhatsApp CTA does not create a `wa.me` link until a verified number is configured.

## Enquiry

- [x] Enquiry flow can be completed using demo data and saves to browser storage only.
- [x] Required fields validate with inline errors.
- [x] Demo acknowledgement and emergency boundary are required/visible.
- [x] Confirmation says the request was saved in this browser only and nothing was sent.
- [x] No symptoms, diagnoses or clinical history are requested.
- [x] No online payment integration or fake payment confirmation exists.
- [x] Older `/book/:psychologistId` links redirect to `/book`.

## Client portal

- [x] Dashboard shows the next demo conversation or an empty state.
- [x] Conversation list supports status filters.
- [x] Details page shows logistics only and checks ownership.
- [x] Profile form validates.
- [x] Demo mode is visible.

## Support-team portal

- [x] Dashboard shows today's online schedule.
- [x] Schedule presents a grouped agenda over a selectable 7/14-day range (calendar grid view is
      not implemented in this milestone).
- [x] Conversation statuses are visible.
- [x] Availability editor supports demo changes.
- [x] No clinical notes are collected.
- [x] Completion/no-show actions are only offered after the conversation start time.

## Admin portal

- [x] Dashboard demo metrics are labelled.
- [x] Conversation table supports search/filter.
- [x] Support-team and support-format forms validate.
- [x] Client table exposes only minimum demo information.
- [x] Destructive actions require confirmation.
- [x] Settings page has explicit placeholder values.

## Quality

- [x] TypeScript strict check passes.
- [x] Lint passes (0 errors; 10 warnings documented in `docs/implementation-status.md`).
- [x] Unit/component tests pass (4 files, 28 tests).
- [x] Production build passes.
- [ ] Critical enquiry flow has an end-to-end test when Playwright is configured (Playwright test
      suite not yet configured; the flow was exercised manually through browser automation).

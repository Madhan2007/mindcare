# Acceptance Criteria — MindCare

## Global
- [ ] All pages use the MindCare design tokens.
- [ ] Header/footer and role shells are consistent.
- [ ] Responsive at 360px, 390px, 768px, 1024px and 1440px.
- [ ] Keyboard navigation and visible focus states work.
- [ ] No console errors on primary routes.
- [ ] 404 and unauthorized pages exist.
- [ ] Demo content is labelled and fictional.

## Public website
- [ ] Home page contains all planned sections.
- [ ] Services page lists available demo services.
- [ ] Psychologist directory supports search and filters.
- [ ] Psychologist profile pages show profile and booking CTA.
- [ ] Contact page shows clinic placeholder details without inventing real contact data.
- [ ] Footer includes privacy, terms and emergency notice.

## Booking
- [ ] Booking flow can be completed using demo data.
- [ ] Service and psychologist selection are validated.
- [ ] Unavailable slots cannot be selected.
- [ ] Patient contact form validates.
- [ ] Review step shows all appointment details.
- [ ] Confirmation says “Demo only — not sent to clinic”.
- [ ] No online payment integration or fake payment confirmation exists.

## Patient portal
- [ ] Dashboard shows next appointment or empty state.
- [ ] Appointment list supports status filters.
- [ ] Details page shows logistics only.
- [ ] Profile form validates.
- [ ] Demo mode is visible.

## Psychologist portal
- [ ] Dashboard shows today's schedule.
- [ ] Schedule supports list/calendar presentation.
- [ ] Appointment statuses are visible.
- [ ] Availability editor supports demo changes.
- [ ] No clinical notes are collected.

## Admin portal
- [ ] Dashboard demo metrics are labelled.
- [ ] Appointment table supports search/filter.
- [ ] Psychologist and service forms validate.
- [ ] Patient table exposes only minimum demo information.
- [ ] Destructive actions require confirmation.
- [ ] Settings page has explicit placeholder values.

## Quality
- [ ] TypeScript strict check passes.
- [ ] Lint passes.
- [ ] Unit/component tests pass.
- [ ] Production build passes.
- [ ] Critical booking flow has an end-to-end test when Playwright is configured.

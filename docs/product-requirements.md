# Product Requirements — MindCare

## 1. Product summary

MindCare is a responsive website for one psychology counselling clinic. It helps prospective patients learn about the clinic, review its psychologists and services, and request in-person appointments. It also gives clinic staff role-specific tools to manage appointments and availability.

## 2. Goals

1. Make the clinic trustworthy, welcoming and easy to contact.
2. Make psychologist expertise and credentials understandable.
3. Make in-person appointment booking straightforward.
4. Reduce manual appointment coordination for clinic staff.
5. Provide role-appropriate views for patients, psychologists and administrators.
6. Protect personal information through data minimization and clear access boundaries.

## 3. Non-goals for the initial release

- Multiple clinic marketplace or provider comparison across clinics.
- Online video/audio counselling.
- Diagnosis, symptom scoring, treatment recommendations or crisis triage.
- Clinical records, session notes or prescription management.
- AI therapist/chatbot.
- Live payment gateway. Payment is deferred.
- Native mobile apps.

## 4. Personas and permissions

### Visitor
- View public pages, services, psychologist profiles and clinic contact details.
- Start the appointment request flow.
- Cannot access private dashboards.

### Patient
- Manage their own basic profile.
- Create an appointment request.
- View, reschedule or cancel their own eligible appointments.
- See only their own appointment history and notifications.

### Psychologist
- View appointments assigned to them.
- View limited appointment logistics needed to provide the service.
- Manage their own availability subject to clinic policy.
- Update appointment status where authorized.
- Cannot browse all patients or access unrelated clinician schedules unless authorized.

### Clinic administrator
- Manage clinic users, psychologist profiles, services, schedules and appointments.
- View operational reports.
- Access only information necessary for clinic operations.
- Sensitive clinical information is outside this product's MVP scope.

## 5. Public pages

| Page | Route | Requirements |
|---|---|---|
| Home | `/` | Hero, clinic value proposition, services preview, psychologist preview, process, FAQs, CTA |
| About | `/about` | Mission, values, clinic approach, team |
| Services | `/services` | Service descriptions, duration, audience, fee display policy |
| Psychologists | `/psychologists` | Directory, filters, profile cards |
| Psychologist profile | `/psychologists/:slug` | Photo, name, verified credentials, expertise, languages, experience, availability CTA |
| Booking | `/book/:psychologistId` | Service, date, slot, contact details, review and request confirmation |
| Contact | `/contact` | Address, opening hours, phone/email, map placeholder/link, directions |
| Login | `/login` | Authentication UI |
| Register | `/register` | Minimal patient registration |

## 6. Patient portal

- `/patient/dashboard`: next appointment, quick actions, booking summary.
- `/patient/appointments`: upcoming and past appointments with status filters.
- `/patient/appointments/:id`: date, time, clinician, service, clinic location and policy.
- `/patient/profile`: name, email, phone and communication preference.
- `/patient/notifications`: booking and clinic updates.

Patients must not see clinical notes or another patient's information.

## 7. Psychologist portal

- `/psychologist/dashboard`: today's schedule and upcoming appointments.
- `/psychologist/schedule`: calendar/list views.
- `/psychologist/appointments`: assigned appointments and statuses.
- `/psychologist/availability`: working days, time windows, breaks and leave requests.
- `/psychologist/profile`: public professional profile fields.

## 8. Admin portal

- `/admin/dashboard`: appointment counts, today's schedule, operational summary.
- `/admin/appointments`: searchable/filterable appointment table.
- `/admin/psychologists`: add/edit/deactivate professional profiles.
- `/admin/patients`: minimum patient account details needed for operations.
- `/admin/services`: service name, description, duration and fee display.
- `/admin/availability`: clinic hours, psychologist availability and holidays.
- `/admin/reviews`: moderate submitted reviews; reviews are optional and require consent.
- `/admin/settings`: clinic name, address, contact, timezone and booking policies.

## 9. Booking requirements

- Patient selects a psychologist and a clinic service.
- Patient selects a date and one available start time.
- The UI displays the clinic's timezone and in-person location.
- Patient provides only minimum contact details required to coordinate the visit.
- Patient reviews all details before submitting.
- Booking statuses: `requested`, `confirmed`, `completed`, `cancelled`, `no_show`.
- The initial frontend may use clearly labelled mock data only.
- Later backend must re-check availability atomically at submission time.
- Never trust a slot merely because it appeared available in a browser.
- Reschedule/cancel actions must respect configurable notice periods.
- Do not allow overlapping appointments for the same psychologist.
- A clinic may choose manual confirmation or automatic confirmation; make this a configurable policy. Initial demo can show request-submitted status.

## 10. UX states

Every data-driven page must handle:
- Loading
- Empty state
- Error state with recovery action
- Success/confirmation
- Disabled/unavailable state
- Form validation errors
- Mobile navigation state

## 11. Content and trust

- Use calm, non-judgmental language.
- Never promise a cure or guaranteed outcome.
- Do not use manipulative urgency or fear-based copy.
- Credentials shown in demo must be clearly fictional placeholders, not fabricated real-world claims.
- Testimonials must be clearly marked as sample content until real, consented testimonials are provided.
- Include privacy, terms, cancellation policy and emergency disclaimer links.

## 12. Success criteria

- A visitor can reach a psychologist profile in no more than two navigation steps from the home page.
- The booking flow clearly communicates service, clinician, date, time and location before submission.
- All key pages work at mobile, tablet and desktop widths.
- Keyboard users can navigate all controls.
- No private dashboard data is exposed on public pages.
- All demo-only functionality is explicitly labelled.

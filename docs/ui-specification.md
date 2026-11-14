# UI Page Specification — MindCare

This document translates the design system into implementation-ready page requirements.

## Shared public shell

Header:
- Wordmark on left.
- Desktop links: Home, About, Services, Psychologists, Contact.
- Primary CTA: Book an appointment.
- Mobile menu button with accessible label and expanded state.

Footer:
- Wordmark and short clinic description.
- Contact details (use clearly labelled placeholders until clinic details are supplied).
- Opening hours placeholder.
- Links: Privacy, Terms, Cancellation policy.
- Emergency notice: this website is not an emergency service.

## Home `/`

Hero:
- Eyebrow, headline, concise supporting paragraph.
- Primary CTA to `/psychologists` or booking flow.
- Secondary CTA to `/about`.
- Editorial image with alt text.
- Avoid fake social proof.

Sections:
- Service cards.
- Psychologist cards.
- First-visit steps.
- Clinic environment/location.
- FAQs.
- Final booking CTA.

## About `/about`

- Clinic mission and approach.
- What a first visit may look like.
- Values: respect, confidentiality, evidence-informed practice, inclusivity.
- Team introduction.
- Avoid claiming certifications or outcomes not provided by clinic owner.

## Services `/services`

Each service card:
- Service title.
- Plain-language description.
- Who it may be suitable for (non-diagnostic wording).
- Duration (demo values clearly identified).
- Fee or “Contact clinic for fees” depending on supplied business policy.
- CTA to find a psychologist.

## Psychologist directory `/psychologists`

- Introductory heading and filters.
- Responsive card grid.
- Search by name.
- Filter by specialty and language.
- Clear reset-filters action.
- Empty state if no profiles match.

## Psychologist detail `/psychologists/:slug`

- Profile hero with portrait.
- Name, professional title and credentials.
- About, specialties, languages and experience.
- Availability preview only when based on real/mock schedule data.
- CTA to book.
- Do not invent license numbers, credentials, testimonials or ratings.

## Booking `/book/:psychologistId`

Stepper:
1. Service.
2. Date and time.
3. Patient details.
4. Review.
5. Confirmation.

Required form data should be minimal: name, email, phone, selected service, selected slot, and optional non-sensitive logistics message. Do not ask “What is wrong?” or request symptoms/diagnoses.

Review summary:
- Psychologist.
- Service and duration.
- Date/time and timezone.
- Clinic address.
- In-person label.
- Cancellation/rescheduling policy.
- Payment policy: “Payment at clinic” only if clinic confirms; otherwise “Payment details will be provided by the clinic.”

Demo confirmation:
- Prominent label: “Demo only — this request has not been sent to the clinic.”
- Do not imply a real appointment was created.

## Patient portal

Dashboard:
- Greeting using first name from demo profile.
- Next appointment card.
- Upcoming appointment list.
- Empty state with booking CTA.

Appointments:
- Upcoming/past tabs or filters.
- Status badges with text.
- Appointment details drawer/page.
- Cancel/reschedule controls with confirmation and policy.

Profile:
- Basic contact details only.
- Editable fields with validation.

## Psychologist portal

Dashboard:
- Today's schedule.
- Upcoming appointments.
- Availability summary.

Schedule:
- Day/week list or calendar.
- Appointment status and time.
- Empty state.

Availability:
- Weekly working hours editor (demo-only in Phase 1).
- Breaks and unavailable dates.
- Clear save/cancel affordances.

## Admin portal

Shell:
- Sidebar: Overview, Appointments, Psychologists, Patients, Services, Availability, Reviews, Settings.
- Top bar: page title, search where useful, profile menu.
- Mobile sidebar drawer.

Dashboard:
- Demo counts: today's appointments, requested, confirmed, completed.
- Next appointments list.
- Do not call sample metrics live data.

Appointments:
- Search by patient name or appointment ID.
- Filters by date, status and psychologist.
- Responsive table/cards.
- Detail view and status actions.

Psychologists:
- Profile table/cards.
- Add/edit/deactivate UI.
- Clearly identify sample profiles.

Patients:
- Minimal account list; avoid clinical information.

Services:
- Service CRUD form and active/inactive status.

Availability:
- Clinic hours, holidays and psychologist hours.

Reviews:
- Only show demo sample reviews with clear labels; provide moderation controls.

Settings:
- Clinic details and booking policy fields.

## Demo personas

Use fictitious names such as:
- Ananya Rao — demo psychologist.
- Dr. Kiran Mehta — demo psychologist.
- Meera Iyer — demo patient.

These are placeholders only. Add a visible “Demo data” note in dashboards and do not present invented credentials as real.

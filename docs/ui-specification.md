# UI Page Specification — MindCare

This document translates the design system into implementation-ready page requirements for the
client-review prototype. The service is **non-clinical online emotional and mental wellness
support** delivered through WhatsApp and Google Meet.

## Shared public shell

Header:
- MindCare wordmark with leaf/conversation mark and the descriptor.
- Desktop links: Home, About, Support, Resources, FAQ, Contact.
- Primary CTA: **Request a conversation**.
- Signed-in demo users also see a link into their demo area.
- Mobile menu button with accessible label, expanded state, Escape handling, scroll lock and
  focus return.

Footer:
- Wordmark, short description of online non-clinical support and the demo label.
- Contact channels: WhatsApp, email and online conversation hours. Placeholders must stay
  visibly labelled until verified details are supplied.
- Links: Privacy, Terms, Cancellation, Emergency guidance.
- Emergency notice: this website is not an emergency service.
- Do not invent phone numbers, addresses, social accounts or opening hours.

## Home `/`

Sections, in order:

1. **Hero** — “A space where you can feel heard.” with **Get in Touch** and
   **Explore Our Support** CTAs. Abstract CSS/SVG artwork, no stock photography.
2. **Introduction** — “Your feelings deserve a space.”
3. **Why consider emotional wellness support** — seven calm, non-clinical reasons.
4. **Our purpose** — full-width forest section with the client statement.
5. **Our promises** — seven commitments.
6. **What we offer / what we do not offer** — two balanced cards plus emergency notice.
7. **Self-care resources preview** — four categories and three featured sample resources.
8. **FAQ preview** — six honest answers and a link to the full FAQ.
9. **Final CTA** — “You don’t have to figure everything out alone.”
10. **Footer** — contact channels, explore links, policies, emergency notice and demo label.

Rules: no invented statistics, ratings, guarantees, urgency or social proof.

## About `/about`

- MindCare mission, purpose and non-clinical approach.
- What online conversations may feel like.
- Values: respect, discretion, honesty about boundaries and inclusivity.
- Team introduction without invented qualifications or registrations.
- Link to support formats and the enquiry form.

## Support formats `/services`

Each card:
- Format title (for example Introductory conversation, Ongoing conversations).
- Plain-language description.
- Who it may suit, using non-diagnostic wording.
- Delivery: WhatsApp or Google Meet, online only.
- Fee: “Contact us to enquire” until the client confirms pricing.
- CTA to request a conversation.

Do not display invented duration, audience or pricing as confirmed fact.

## Resources `/resources`

- Introductory heading and four category filters: Articles, Self-care tips, Activities,
  Guides & worksheets.
- Category filtering via `?category=`.
- Responsive grid: 1 column mobile, 2 tablet, 3 desktop.
- Cards show category, reading time, summary and abstract decorative cover art.
- Every resource is labelled sample educational content.
- Empty state when a category has no resources.

## Resource detail `/resources/:slug`

- Title, category, reading time and summary.
- In-page section list.
- Body content written as gentle education, not clinical advice.
- Clinical-boundary notice and emergency notice.
- Related resources.
- No newsletter signup, account requirement or gated download in this phase.

## FAQ `/faq`

- Honest answers about what MindCare is and is not, channels, confidentiality boundaries, fees,
  cancellation and emergency limitations.
- Accordion/disclosure items must be keyboard accessible and announce expanded state.
- Link to contact/enquiry and policies.

## Contact `/contact`

- Opening statement: “You can start with a simple hello.”
- WhatsApp CTA. When no verified number is configured, show a labelled placeholder and do not
  create a `wa.me` link.
- Email, online hours and response expectations, using placeholders where unconfirmed.
- Guidance not to share sensitive clinical detail in a first message.
- Link to the enquiry form.
- No invented map, street address or social accounts for an online-only service.

## Enquiry `/book`

The public action is **Request a conversation**, not a live booking.

1. Name, email, optional phone.
2. Preferred channel: WhatsApp, Google Meet, email or phone.
3. Optional availability and an optional short note.
4. Required acknowledgement that this is a demo request and that MindCare is not an emergency
   service.
5. Validation with inline, associated error messages.
6. Demo confirmation: the record is saved in this browser only; nothing was sent; no meeting,
   appointment or payment exists.

Do not ask for symptoms, diagnoses, trauma history, medication or clinical history.

Older `/book/:psychologistId` links redirect to `/book`.

## Login `/login` and register `/register`

- Demo role switcher: client, support team, MindCare admin. No password.
- Copy must state that this is demo-only and that client route guards are UX only.
- Registration explains the future minimal-account model; it does not create a secure account.
- Do not show admin or support-team routes in public navigation.

## Client portal

- `/patient/dashboard`: greeting, next demo conversation, quick request action and counts.
- `/patient/appointments`: upcoming and past conversations with text status badges.
- `/patient/appointments/:id`: date, time, team member, format, online logistics and policy.
  Ownership is checked; another client’s record is refused.
- `/patient/profile`: minimum contact fields and communication preference.
- `/patient/notifications`: demo conversation updates and MindCare notices.

Use conversation, online and MindCare language. No clinical notes or records exist.

## Support-team portal

- `/psychologist/dashboard`: today’s online schedule and pending requests.
- `/psychologist/schedule`: 7/14-day agenda.
- `/psychologist/appointments`: assigned conversations with status filters.
- `/psychologist/availability`: working windows, breaks and leave/exception editor.
- `/psychologist/profile`: internal demo team profile; no invented public credentials.

Only the minimum client contact details needed to arrange a conversation are shown.

## Admin portal

Shell:
- Sidebar: Overview, Conversations, Support team, Clients, Support formats, Availability,
  Reviews, Settings.
- Top bar: page title and profile menu.
- Mobile sidebar drawer.

- `/admin/dashboard`: labelled demo counts, today’s online schedule and operational links.
- `/admin/appointments`: searchable, filterable conversation table with empty states.
- `/admin/psychologists`: internal support-team records and activation state.
- `/admin/patients`: minimum client contact records.
- `/admin/services`: support-format catalogue with display-only fee policy.
- `/admin/availability`: working hours, closures and team exceptions in the MindCare timezone.
- `/admin/reviews`: moderation of optional, consented sample reviews.
- `/admin/settings`: MindCare identity, contact placeholders, timezone and demo reset.

Seeded metrics must be labelled as sample data, never live performance.

## Demo personas

Use fictitious names such as Ananya Rao, Dr. Kiran Mehta and Meera Iyer. These are placeholders
only. Add a visible “Demo data” note in dashboards and never present invented credentials as real.

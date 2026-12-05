# Product Requirements — MindCare

## 1. Product summary

MindCare is a responsive website for one emotional and mental wellness support service. It helps
visitors learn about the service, read self-care resources and start an introductory conversation
online through WhatsApp or Google Meet. It also provides demo client, support-team and admin views
for reviewing a future operations model.

The support is **non-clinical**. It is not diagnosis, psychotherapy, psychiatric care, medication
advice or crisis support.

## 2. Goals

1. Make MindCare feel trustworthy, warm, discreet and easy to approach.
2. Explain honestly what the service does and does not offer.
3. Make a first contact simple: start with a simple hello.
4. Offer sample self-care resources and clear FAQs.
5. Provide role-appropriate demo views for clients, support team and administrators.
6. Protect personal information through data minimization and clear boundaries.

## 3. Non-goals for the initial release

- Multiple-clinic marketplace or provider comparison.
- Clinical diagnosis, symptom scoring, treatment recommendations or crisis triage.
- Clinical records, session notes, prescriptions or medical history.
- AI therapist, chatbot, diagnostic or triage features.
- Live payment gateway. Payment is deferred.
- Native mobile apps.
- Public psychologist directory, professional credentials or public pricing until confirmed.

## 4. Personas and permissions

### Visitor
- View public pages, support formats, resources, FAQs and contact channels.
- Start the appointment enquiry flow.
- Cannot access private dashboards.

### Client
- Manage their own basic contact profile.
- View, reschedule or cancel their own demo conversations.
- See only their own demo conversation history and updates.

### Support team
- View conversations assigned to them.
- View limited logistics needed to arrange the conversation.
- Manage their own demo availability.
- Update conversation status where authorized.
- Cannot browse all clients or unrelated schedules unless authorized.

### MindCare administrator
- Manage demo users, support-team profiles, support formats, schedules and conversations.
- View operational demo reports.
- Access only information necessary for operations.
- Clinical information is outside this product's scope.

## 5. Public pages

| Page | Route | Requirements |
|---|---|---|
| Home | `/` | Hero, introduction, seven reasons, purpose, seven promises, offer/not-offer, resources preview, FAQ preview, final CTA, footer |
| About | `/about` | Mission, approach, values and team introduction without invented credentials |
| Support formats | `/services` | Format descriptions, online delivery, who it may suit, fee display policy |
| Resources | `/resources` | Sample articles, self-care tips, activities and guides & worksheets with category filtering |
| Resource detail | `/resources/:slug` | Educational sample content, section list, boundaries and related resources |
| FAQ | `/faq` | Honest answers about scope, channels, confidentiality, fees and emergencies |
| Contact | `/contact` | WhatsApp/email contact, online hours, discretion guidance and enquiry CTA |
| Enquiry | `/book` | Minimal demo request form and clearly labelled demo confirmation |
| Login | `/login` | Demo role selection for review |
| Register | `/register` | Minimal future client account presentation |
| Policies | `/policies/*` | Privacy, terms, cancellation and emergency guidance |

## 6. Client portal

- `/patient/dashboard`: next demo conversation, quick actions, summary.
- `/patient/appointments`: upcoming and past conversations with status filters.
- `/patient/appointments/:id`: date, time, team member, format, online logistics and policy.
- `/patient/profile`: name, email, phone and communication preference.
- `/patient/notifications`: demo conversation and MindCare updates.

Clients must not see clinical notes or another client's information.

## 7. Support-team portal

- `/psychologist/dashboard`: today's online schedule and upcoming requests.
- `/psychologist/schedule`: calendar/list views.
- `/psychologist/appointments`: assigned conversations and statuses.
- `/psychologist/availability`: working days, time windows, breaks and leave requests.
- `/psychologist/profile`: internal demo team profile.

## 8. Admin portal

- `/admin/dashboard`: conversation counts, today's schedule, operational summary.
- `/admin/appointments`: searchable/filterable conversation table.
- `/admin/psychologists`: support-team records and activation.
- `/admin/patients`: minimum client contact details needed for operations.
- `/admin/services`: support-format name, description, duration and fee display.
- `/admin/availability`: working hours, team availability and closures.
- `/admin/reviews`: moderate submitted reviews; reviews are optional and require consent.
- `/admin/settings`: MindCare identity, contact, timezone and enquiry policies.

## 9. Enquiry requirements

- Visitor provides a name, email, optional phone, preferred channel, optional availability and an
  optional short note.
- The UI explains that the service is online, non-clinical and not an emergency service.
- The visitor reviews all details before submitting.
- Demo statuses and terminology use conversation language: `requested`, `confirmed`,
  `completed`, `cancelled`, `no_show`.
- The initial frontend uses clearly labelled demo data only.
- A later backend must re-check availability atomically at submission time and never trust a
  slot merely because it appeared available in a browser.
- Reschedule/cancel actions must respect configurable notice periods.
- Do not allow overlapping conversations for the same team member.
- A future service may choose manual confirmation or automatic confirmation; the demo shows
  request-submitted status.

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
- Credentials, durations, prices and provider details must remain unpublished until confirmed.
- Testimonials must be clearly marked as sample content until real, consented testimonials are
  provided.
- Include privacy, terms, cancellation policy and emergency disclaimer links.
- Never display a WhatsApp number, email, meeting link or address that has not been supplied.

## 12. Success criteria

- A visitor can reach a support format, resource or enquiry page in no more than two navigation
  steps from the home page.
- The enquiry flow clearly communicates service, online format, contact channel and what happens
  next before submission.
- All key pages work at mobile, tablet and desktop widths.
- Keyboard users can navigate all controls.
- No private dashboard data is exposed on public pages.
- All demo-only functionality is explicitly labelled.
- No message delivery, meeting link, booking confirmation, credential or payment success is
  fabricated.

# MindCare — Emotional & Mental Wellness Support (Client Review Prototype)

A responsive frontend prototype for MindCare, a non-clinical emotional and mental wellness
support service delivered online through WhatsApp and Google Meet.

> **Prototype status.** This build is for client review. It is a frontend-only demo with
> fictional data, placeholder contact details and browser-local state. It does not send
> messages, create Google Meet links, book real appointments, take payments or store clinical
> records. See [Demo limitations](#demo-limitations) and
> [Client confirmations needed](#client-confirmations-needed).

## Product scope

- **Public site:** home, about, support formats, self-care resources, FAQ, contact and a
  demo enquiry form.
- **Client portal:** overview, demo conversations, profile and updates.
- **Support-team portal:** today's schedule, agenda, assigned conversations, availability and
  internal team profile.
- **MindCare admin portal:** operational overview, conversations, support team, clients,
  support formats, availability, reviews and settings.
- **Support formats:** warm, non-clinical conversations over WhatsApp or Google Meet.
  Consultations are online only.
- **Resources:** sample articles, self-care tips, activities and guides & worksheets, clearly
  labelled as educational sample content.
- **Later milestones:** Supabase authentication/database, consent-based notifications and
  (optionally) Razorpay. None of these are implemented.

## Start here

1. Read `AGENTS.md`.
2. Read `docs/design.md`, `docs/product-requirements.md` and `docs/architecture.md`.
3. Read `docs/implementation-status.md` for the current build and verification results.
4. Use the specialist agents documented in `.opencode/agents/` when useful.
5. Phase 7 (Supabase) is not started; do not begin it without explicit approval.

## Local development

```bash
npm install
npm run dev        # Vite prints the local URL
npm run typecheck
npm run lint
npm run test
npm run build
npm run preview
```

Demo roles are selected on `/login` (no password). All data is fictional and stored only in the
browser. There is no backend, authentication provider, notification delivery or payment.

## Routes

| Area | Routes |
|---|---|
| Public | `/`, `/about`, `/services`, `/resources`, `/resources/:slug`, `/faq`, `/contact`, `/login`, `/register`, `/policies/privacy`, `/policies/terms`, `/policies/cancellation`, `/policies/emergency` |
| Enquiry | `/book` (demo request form), `/book/:psychologistId` redirects to `/book` |
| Client portal | `/patient/dashboard`, `/patient/appointments`, `/patient/appointments/:id`, `/patient/profile`, `/patient/notifications` |
| Support team | `/psychologist/dashboard`, `/psychologist/schedule`, `/psychologist/appointments`, `/psychologist/availability`, `/psychologist/profile` |
| Admin | `/admin/dashboard`, `/admin/appointments`, `/admin/psychologists`, `/admin/patients`, `/admin/services`, `/admin/availability`, `/admin/reviews`, `/admin/settings` |

Internal route and role names (for example `/patient` and `patient`) are kept for compatibility
with the original data model; the visible UI uses client, conversation and support-team language.

## Demo limitations

- **No external sends.** The enquiry form validates and saves a demo record in
  `localStorage` (`mindcare.demoEnquiries.v1`). No message, email, WhatsApp notification,
  Google Meet link, appointment or payment is created.
- **No real contact details.** The WhatsApp number and email are explicit placeholders. No
  `wa.me` link is generated until a verified number is configured in
  `src/config/contact.ts`.
- **No Google Meet scheduling.** Meeting links would be shared by the team only after a time is
  agreed. The website never creates or displays a meeting link.
- **No authentication.** `/login` switches between demo roles. Client-side route guards are UX
  only and are not a security boundary.
- **No clinical data.** The enquiry form asks for contact details, a preferred channel and an
  optional short note. It does not ask for symptoms, diagnoses, trauma history, medication or
  clinical history, and no clinical records or notes are stored.
- **No provider credentials.** Provider qualifications, registrations, consultation length and
  pricing are unconfirmed, so the public site does not publish or imply them.
- **Sample content.** Resources, blog-style articles, reviews, metrics and demo profiles are
  clearly labelled sample content.
- **No emergency service.** The site is not monitored for crisis contact and does not display
  unverified crisis phone numbers.

## Client confirmations needed

1. Verified WhatsApp business number and public email address.
2. Whether WhatsApp and Google Meet are the only channels, and the response-hours promise.
3. Final service name, non-clinical scope wording and any verified team/credential details.
4. Confirmed support formats, session duration and future pricing display.
5. Confirmed cancellation/rescheduling and lateness/no-show policy.
6. Privacy notice, terms, consent language and retention periods reviewed by qualified advisers.
7. Verified local emergency guidance appropriate to the client's location.
8. Whether enquiries should stay manual or use an automated acknowledgement.
9. Brand assets (logo, colours, imagery) and any approved client photography.
10. Whether to keep, hide or remove the demo operational portals from the public build.

## Important product boundaries

- This is one service, not a marketplace.
- Support is non-clinical and online only; it is not diagnosis, psychotherapy, psychiatric
  care, medication advice or emergency support.
- Do not add AI mental-health advice, triage or diagnostic features.
- Do not use real personal or clinical information in this prototype.
- Payments are deferred. Do not simulate a successful online payment.
- Preserve the shared design system, repository interfaces and role boundaries when extending
  the app.

## Recommended stack

React + Vite + TypeScript, Tailwind CSS v4, React Router, TanStack Query, React Hook Form, Zod,
Lucide icons, Vitest and React Testing Library. Supabase and PostgreSQL remain planned for a
later phase.

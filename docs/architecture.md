# Technical Architecture — MindCare

## 1. Architecture principles

- Start with a frontend-first modular monolith.
- Keep domain logic independent from UI components.
- Use typed interfaces between UI and data repositories.
- Start with mock repositories; replace them with Supabase repositories in a later phase.
- Keep enquiry/appointment validation on the server/database once backend work begins.
- Avoid premature microservices.

## 2. Stack

### Initial frontend
- React + Vite + TypeScript
- Tailwind CSS
- React Router
- TanStack Query
- React Hook Form + Zod
- Lucide React
- Vitest + React Testing Library
- Playwright for browser-level flows

### Later backend
- Supabase Auth
- Supabase PostgreSQL
- Supabase Row Level Security
- Supabase Edge Functions only where server-side orchestration is required
- Transactional database function for enquiry/appointment creation
- Email and WhatsApp provider integration after consent and sender setup
- Razorpay only in a later payment phase

Do not hardcode a model/provider choice for OpenCode. The developer's configured model should be used.

## 3. Logical architecture

```text
Browser
  |
  v
React application
  |-- Public pages (including resources)
  |-- Client portal
  |-- Support-team portal
  |-- Admin portal
  |
  v
Feature/domain layer
  |-- Authentication
  |-- Support team
  |-- Support formats / services
  |-- Availability
  |-- Conversations / appointments
  |-- Notifications
  |-- Sample resource content
  |
  v
Repository interfaces
  |-- Mock repositories (Phase 1)
  |-- Supabase repositories (later)
  |
  v
Supabase Auth + PostgreSQL + RLS (later)
```

## 4. Suggested project structure

```text
mindcare/
├── public/
├── src/
│   ├── app/
│   │   ├── router/
│   │   ├── providers/
│   │   └── layouts/
│   ├── components/
│   │   ├── ui/
│   │   ├── shared/
│   │   └── feedback/
│   ├── features/
│   │   ├── auth/
│   │   ├── psychologists/
│   │   ├── services/
│   │   ├── availability/
│   │   ├── appointments/
│   │   ├── patient/
│   │   ├── psychologist-portal/
│   │   └── admin/
│   ├── config/
│   ├── content/
│   ├── pages/
│   │   ├── public/
│   │   ├── patient/
│   │   ├── psychologist/
│   │   └── admin/
│   ├── data/
│   │   ├── mock/
│   │   └── repositories/
│   ├── lib/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── supabase/
│   ├── migrations/
│   └── functions/
├── docs/
└── .opencode/
```

## 5. Routing and authorization

- Public routes must be accessible without login.
- Client routes require the internal `patient` role (kept for data-model compatibility).
- Support-team routes require the internal `psychologist` role.
- Admin routes require the `admin` role.
- Add a route guard for UX, but do not treat client route guards as security.
- Later, enforce all authorization in database RLS and trusted server-side functions.
- Unknown routes render a branded 404 page.
- Unauthorized routes render a safe access-denied page.

## 6. Domain boundaries

### Identity
User identity, authentication state and role.

### Support team
Internal support-team record, availability and the minimum public information approved by the
client. No qualifications or credentials are published until verified.

### Support formats / services
Format description, duration, price display policy and active status.

### Availability
Working hours, breaks, holidays, leave and generated slots.

### Conversations / appointments
Client, support-team member, support format, start/end time, channel, status and audit
timestamps. The internal table and type names remain `appointment` for compatibility.

### Notifications
Delivery events and user notification preferences. Never store sensitive clinical content in notification text.

### Payments (deferred)
Payment intent, provider reference and payment status. No card data stored by MindCare.

## 7. Data access pattern

Use repository interfaces, for example:
- `PsychologistRepository`
- `ServiceRepository`
- `AvailabilityRepository`
- `AppointmentRepository`
- `ProfileRepository`

The UI should not directly import mock arrays. Feature hooks call repositories. Later, swap the implementation without rewriting page components.

## 8. Enquiry and conversation concurrency

Availability display is advisory. The booking/enquiry command must:
1. Authenticate the client.
2. Validate the support-team member and support format are active.
3. Validate working hours, closures and team availability.
4. Validate start/end time and format duration.
5. Begin a database transaction.
6. Prevent overlapping active conversations for the team member.
7. Insert the record and audit event.
8. Commit.
9. Send notification asynchronously after commit and only after explicit consent.

Use a PostgreSQL exclusion constraint or a transaction-safe locking strategy to prevent
overlapping time ranges. Explain the chosen approach in the migration and tests. Do not rely on a
frontend check or a non-atomic “check then insert”. The current prototype does not implement
server-side concurrency; it stores demo enquiries in browser storage only.

## 9. Time handling

- Store conversation timestamps as `timestamptz`.
- Store the MindCare timezone as an IANA timezone, default `Asia/Kolkata`.
- Generate and display slots in the MindCare timezone.
- Avoid parsing locale-dependent date strings.
- Test midnight boundaries, daylight-saving behavior for future portability, and timezone conversion.

## 10. Error handling

Use typed domain errors:
- `SLOT_UNAVAILABLE`
- `OUTSIDE_WORKING_HOURS`
- `CLINIC_CLOSED` (internal code for a service-wide closure)
- `SERVICE_INACTIVE`
- `PSYCHOLOGIST_UNAVAILABLE` (internal code for an unavailable team member)
- `UNAUTHORIZED`
- `VALIDATION_ERROR`

Display friendly messages; never leak SQL, stack traces or internal details.

## 11. Environment

- `.env.example` may contain variable names and safe placeholders only.
- `.env` must be gitignored.
- Frontend variables must use the framework's public prefix only for non-secret values.
- Supabase service-role keys must never be sent to the browser.
- No secrets in screenshots, logs, test fixtures or docs.

## 12. Testing strategy

- Unit: slot generation, date calculations, validation and status transitions.
- Component: forms, cards, resources, dashboards, navigation and empty/error states.
- Integration: repositories and booking function.
- E2E: public discovery → demo enquiry → client conversation list; role-based portal access.
- Security: RLS tests for patient, psychologist and admin access.

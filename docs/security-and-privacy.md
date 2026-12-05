# Security, Privacy and Safety — MindCare

## 1. Data minimization

The enquiry MVP collects only:
- Name.
- Email and optional phone as needed to reply.
- Preferred contact channel (WhatsApp, Google Meet, email or phone).
- Optional availability preference.
- Optional short non-clinical note.

Do not collect symptoms, diagnoses, trauma history, medication, detailed mental-health history,
counselling notes or clinical information in the enquiry form. The current prototype stores the
demo enquiry in browser `localStorage` only.

## 2. Authentication and authorization

- Use Supabase Auth in the backend phase.
- Role is assigned/controlled by trusted admin workflows; never trust a client-provided role.
- Client (`patient` internally) can read/update only their own permitted profile fields.
- Client can read only their own conversations.
- Support-team member (`psychologist` internally) can read only conversations assigned to them
  and only the minimum client fields needed for logistics.
- Admin permissions must be restricted to authorized staff.
- Service-role credentials must never be shipped to the browser.
- Client route guards are UX only; database RLS is the security boundary.

## 3. RLS design requirements

Enable RLS on every table exposed through Supabase APIs.

Write tests for:
- Client A cannot read Client B's profile or conversations.
- Client cannot update role or verification status.
- Support-team member A cannot read member B's assigned conversations.
- Support-team member cannot access admin settings or unrelated client data.
- Unauthenticated visitor cannot read private data.
- Public can read only approved active support formats and explicitly public team fields.
- Admin actions are restricted to verified admin identities.

Prefer database views or narrowly scoped RPCs for public content rather than exposing the full
profile table. Public provider credentials remain unpublished until verified.

## 4. Secrets and logging

- Commit `.env.example`, never `.env`.
- Keep service-role keys, WhatsApp provider tokens and email credentials server-side.
- Redact tokens, passwords and sensitive personal data from logs.
- Avoid logging enquiry/conversation payloads in full.
- Do not put personal information in analytics events or URLs.

## 5. Enquiry and conversation integrity

- Validate availability on the server/database.
- Use an atomic transaction or constraint to prevent overlapping conversations.
- Validate status transitions.
- Record who changed status and when.
- Use idempotency for retryable commands and notification jobs.
- Never trust price/duration sent by the browser; load active support-format configuration from
  trusted data.
- Never create or display a Google Meet link unless the team actually created one after agreeing
  a time.

## 6. Consent and communication

- Explain why contact details are collected.
- Separate essential conversation coordination from optional marketing consent.
- Do not pre-check marketing consent.
- Keep messages discreet; do not mention sensitive service details unless the client explicitly
  opts in.
- Provide a clear cancellation and rescheduling policy.
- Do not claim a WhatsApp message, email, reminder or meeting link was sent unless a real
  integration performed it.

## 7. Clinical safety boundaries

- This is not an emergency service.
- Display a concise emergency notice and verified local emergency contacts after the owner
  supplies and verifies them.
- Do not invent crisis phone numbers.
- Do not provide diagnosis, psychotherapy, psychiatric or medication advice.
- Do not use AI to triage, diagnose or assess suicide/self-harm risk in this MVP.
- Do not promise confidentiality beyond MindCare's actual legal and operational policy.
- Do not present the service as a substitute for professional mental healthcare.

## 8. India-specific launch review

Before production launch, the service owner and qualified legal/privacy advisers should review
applicable Indian privacy and healthcare obligations, including the Digital Personal Data
Protection Act and rules in force at launch, professional registration/advertising requirements,
consent language, data retention, grievance handling, vendor contracts and breach response. This
document is engineering guidance, not legal advice.

## 9. Security acceptance checklist

- [ ] RLS enabled on all exposed tables.
- [ ] Role escalation tests pass.
- [ ] Cross-client access tests pass.
- [ ] Support-team scope tests pass.
- [ ] Secrets absent from frontend bundle and git history.
- [ ] Conversation concurrency test passes.
- [ ] Logs do not expose sensitive enquiry details.
- [ ] Privacy notice and consent reviewed by the service owner.
- [ ] Backup and incident response process documented.
- [ ] WhatsApp and email sender configuration reviewed before notifications are enabled.

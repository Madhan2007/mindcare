# Security, Privacy and Safety — MindCare

## 1. Data minimization

The booking MVP should collect only:
- Patient name.
- Email and/or phone as needed for appointment coordination.
- Selected psychologist and service.
- Appointment date/time.
- Optional non-sensitive logistical note (e.g. accessibility or arrival needs).

Do not collect symptoms, diagnoses, trauma history, medication, detailed mental-health history or counselling notes in the booking form.

## 2. Authentication and authorization

- Use Supabase Auth in the backend phase.
- Role is assigned/controlled by trusted admin workflows; never trust a client-provided role.
- Patient can read/update only their own permitted profile fields.
- Patient can read only their own appointments.
- Psychologist can read only appointments assigned to them and only the minimum patient fields needed for logistics.
- Admin permissions must be restricted to authorized staff.
- Service-role credentials must never be shipped to the browser.
- Client route guards are UX only; database RLS is the security boundary.

## 3. RLS design requirements

Enable RLS on every table exposed through Supabase APIs.

Write tests for:
- Patient A cannot read Patient B's profile or appointments.
- Patient cannot update role or verification status.
- Psychologist A cannot read Psychologist B's assigned appointments.
- Psychologist cannot access admin settings or unrelated patient data.
- Unauthenticated visitor cannot read private data.
- Public can read only approved active clinic services and public psychologist profile fields.
- Admin actions are restricted to verified admin identities.

Prefer database views or narrowly scoped RPCs for public profile data rather than exposing the full profile table.

## 4. Secrets and logging

- Commit `.env.example`, never `.env`.
- Keep service-role key and email provider credentials server-side.
- Redact tokens, passwords and sensitive personal data from logs.
- Avoid logging appointment payloads in full.
- Do not put personal information in analytics events or URLs.

## 5. Appointment integrity

- Validate availability on the server/database.
- Use atomic transaction or constraint to prevent double booking.
- Validate appointment status transitions.
- Record who changed status and when.
- Use idempotency for retryable booking commands and notification jobs.
- Never trust price/duration sent by the browser; load active service configuration from trusted data.

## 6. Consent and communication

- Explain why contact details are collected.
- Separate essential booking communication from optional marketing consent.
- Do not pre-check marketing consent.
- Keep reminder messages discreet; do not mention sensitive service details unless the patient explicitly opts in.
- Provide a clear cancellation and rescheduling policy.

## 7. Clinical safety boundaries

- This is not an emergency service.
- Display a concise emergency notice and clinic-provided local emergency contacts after the clinic owner verifies them.
- Do not invent crisis phone numbers.
- Do not provide diagnosis or treatment recommendations.
- Do not use AI to triage, diagnose or assess suicide/self-harm risk in this MVP.
- Do not promise confidentiality beyond the clinic's actual legal and operational policy.

## 8. India-specific launch review

Before production launch, clinic owner and qualified legal/privacy advisers should review applicable Indian privacy and healthcare obligations, including the Digital Personal Data Protection Act and rules in force at launch, professional registration/advertising requirements, consent language, data retention, grievance handling, vendor contracts and breach response. This document is engineering guidance, not legal advice.

## 9. Security acceptance checklist

- [ ] RLS enabled on all exposed tables.
- [ ] Role escalation tests pass.
- [ ] Cross-patient access tests pass.
- [ ] Psychologist scope tests pass.
- [ ] Secrets absent from frontend bundle and git history.
- [ ] Booking concurrency test passes.
- [ ] Logs do not expose sensitive booking details.
- [ ] Privacy notice and consent reviewed by clinic owner.
- [ ] Backup and incident response process documented.

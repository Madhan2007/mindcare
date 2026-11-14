---
name: mindcare-booking-domain
description: Implement MindCare appointment, availability, schedule and booking behavior safely.
---

# MindCare Booking Domain Skill

Read `docs/product-requirements.md`, `docs/architecture.md` and `docs/data-model.md`.

Domain rules:
- One clinic; in-person appointments only.
- Service duration determines appointment end time.
- Availability is based on clinician working hours, breaks, leave, clinic holidays and active appointments.
- An appointment has patient, psychologist, service, start/end, status and timestamps.
- Statuses: requested, confirmed, completed, cancelled, no_show.
- Cancelled appointments release availability.
- Prevent overlapping appointments for the same psychologist.
- Display timezone explicitly; clinic default is Asia/Kolkata.
- Client availability is advisory only.
- Future backend must revalidate and insert atomically in a database transaction/constraint.
- Never treat a demo booking as a real appointment.
- No clinical note or symptom collection in booking forms.
- No payment gateway in the initial milestone.

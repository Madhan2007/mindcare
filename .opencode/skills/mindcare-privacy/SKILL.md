---
name: mindcare-privacy
description: Apply MindCare data minimization, role boundaries and privacy-safe implementation practices.
---

# MindCare Privacy Skill

Read `docs/security-and-privacy.md`.

Rules:
- Collect minimum booking information.
- Do not collect symptoms, diagnoses, trauma history, medications or counselling notes.
- Use fictional demo data.
- Do not put personal information in URLs or logs.
- Never expose secrets in frontend code.
- Supabase service-role key is server-side only.
- Client route guards are not authorization.
- Later backend must use RLS on exposed tables.
- Patient reads only own appointments.
- Psychologist reads only assigned appointments and minimum logistics.
- Admin access is restricted and auditable.
- Notifications should be discreet.
- Do not invent emergency contacts or claim legal compliance.

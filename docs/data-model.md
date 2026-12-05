# Data Model — MindCare

**Status:** Proposed for the Supabase phase. The first UI milestone uses typed mock repositories.

Internal names (`patient`, `psychologist`, `appointment`, `clinic`) are retained in the schema and
TypeScript types for compatibility with the original data model. The visible product language is
client, support team, conversation and MindCare.

## Core tables

### `profiles`
- `id uuid primary key references auth.users(id)`
- `full_name text not null`
- `email text`
- `phone text`
- `role text not null check role in ('patient','psychologist','admin')`
- `created_at timestamptz`
- `updated_at timestamptz`

### `psychologists`
- `id uuid primary key`
- `profile_id uuid unique references profiles(id)`
- `slug text unique not null`
- `professional_title text`
- `biography text`
- `qualifications jsonb` — verified entries only
- `specialties text[]`
- `languages text[]`
- `years_experience integer`
- `is_active boolean`
- `verification_status text`
- timestamps

### `services`
- `id uuid primary key`
- `slug text unique`
- `name text`
- `description text`
- `duration_minutes integer`
- `price_minor_units bigint null`
- `currency char(3)`
- `is_active boolean`
- timestamps

### `psychologist_services`
- `psychologist_id uuid`
- `service_id uuid`
- composite primary key

### `availability_rules`
- `id uuid primary key`
- `psychologist_id uuid`
- `weekday smallint`
- `start_time time`
- `end_time time`
- `effective_from date`
- `effective_until date null`
- `is_active boolean`

### `availability_exceptions`
- `id uuid primary key`
- `psychologist_id uuid null` — null can represent a service-wide closure
- `starts_at timestamptz`
- `ends_at timestamptz`
- `exception_type text check in ('leave','break','clinic_closed','extra_hours')` — `clinic_closed` internally means a service-wide closure
- `reason text null` — operational reason only, not clinical notes

### `appointments`
- `id uuid primary key`
- `patient_id uuid references profiles(id)`
- `psychologist_id uuid references psychologists(id)`
- `service_id uuid references services(id)`
- `starts_at timestamptz`
- `ends_at timestamptz`
- `status text check in ('requested','confirmed','completed','cancelled','no_show')`
- `patient_timezone text`
- `channel text check in ('whatsapp','google_meet','email','phone')` — agreed conversation channel
- `booking_reference text unique` — conversation reference
- `created_at timestamptz`
- `updated_at timestamptz`
- `cancelled_at timestamptz null`
- `cancelled_by uuid null`

### `appointment_events`
- `id uuid primary key`
- `appointment_id uuid`
- `actor_id uuid`
- `event_type text`
- `from_status text null`
- `to_status text null`
- `created_at timestamptz`
- Do not store clinical narrative in event metadata.

### `payments` — deferred
- `id uuid primary key`
- `appointment_id uuid`
- `provider text`
- `provider_reference text`
- `amount_minor_units bigint`
- `currency char(3)`
- `status text`
- timestamps
- Never store card number, CVV or banking credentials.

### `reviews` — optional later
- `id uuid primary key`
- `patient_id uuid`
- `psychologist_id uuid`
- `appointment_id uuid unique`
- `rating smallint`
- `review_text text`
- `consent_to_publish boolean`
- `moderation_status text`
- timestamps

## Relationships

- One auth user has one profile.
- A profile may be a client (`patient`), support-team member (`psychologist`) or admin.
- One psychologist can have many availability rules and appointments.
- One patient can have many appointments.
- One service can be booked many times.
- An appointment may have zero or one payment record in the later payment phase.
- A review must reference a completed appointment and explicit publication consent.

## Constraints and indexes

- `ends_at > starts_at`.
- `duration` must match the selected support-format policy at booking time.
- Index appointments by `(psychologist_id, starts_at)`.
- Index patient appointment history by `(patient_id, starts_at desc)`.
- Index appointment status and start time for admin operations.
- Enforce no overlapping active conversations for the same support-team member using a PostgreSQL range/exclusion constraint or equivalent transaction-safe mechanism.
- Cancelled conversations should not block future bookings.
- Use a status transition function/policy to prevent invalid state changes.

## Privacy

Do not create `clinical_notes`, `diagnoses`, `symptoms`, `medications` or therapy-session tables in the enquiry MVP. If MindCare later requires clinical records, treat that as a separate regulated/high-sensitivity product scope with legal, professional and security review.

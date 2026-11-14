# MindCare Design System

**Status:** Source of truth for visual design and UI implementation  
**Product:** Single psychology counselling clinic, in-person appointments only  
**Brand personality:** Calm, warm, credible, modern, human and discreet

## 1. Design direction

Create a premium, contemporary wellness experience. It should feel like a thoughtful private clinic, not a hospital portal, meditation app or generic SaaS admin template.

The design should communicate:
- Safety without looking clinical or cold.
- Professional expertise without intimidating language.
- Calm through whitespace, typography and restrained color.
- Clarity in appointment actions and service information.
- Privacy and trust through discreet visual choices.

Avoid:
- Bright neon colors.
- Excessive gradients and glassmorphism.
- Overly rounded “toy-like” cards.
- Generic medical crosses and hospital stock imagery.
- Dense dashboards and tiny text.
- Unverified claims, fake ratings or fabricated credentials.

## 2. Brand identity

**Name:** MindCare  
**Descriptor:** Psychology & Wellness Clinic  
**Tagline:** A safe space to understand yourself.

Use the wordmark `MindCare` with a simple abstract mark inspired by a leaf, open circle or gentle conversation shape. Do not use a brain icon as the primary logo.

## 3. Color tokens

Use CSS variables/design tokens so colors can be changed centrally.

| Token | Hex | Usage |
|---|---|---|
| `--color-forest` | `#24483F` | Primary brand, strong headings, primary buttons |
| `--color-forest-deep` | `#18372F` | Hover/active, dark footer |
| `--color-sage` | `#779486` | Secondary accents, subtle highlights |
| `--color-sage-light` | `#E5EDE7` | Soft surfaces, selected states |
| `--color-cream` | `#F5F1E8` | Warm page background |
| `--color-paper` | `#FFFEFA` | Cards and main content |
| `--color-sand` | `#D9BFA6` | Small decorative accents |
| `--color-ink` | `#202A26` | Main body text |
| `--color-muted` | `#68736D` | Secondary text |
| `--color-border` | `#E4E7E2` | Borders and dividers |
| `--color-success` | `#39765A` | Success feedback |
| `--color-warning` | `#A66A24` | Warning feedback |
| `--color-danger` | `#B64B48` | Errors and destructive actions |

Maintain WCAG AA contrast for text and interactive controls. If a token fails contrast at a given size, use a darker/lighter accessible variant rather than lowering legibility.

## 4. Typography

- Display/headings: `DM Serif Display` or `Playfair Display`.
- Body/UI: `Inter` or `Manrope`.
- Prefer locally bundled fonts or a reliable font loading strategy; include system fallbacks.
- Body text: 16px base, line-height 1.55–1.7.
- Small metadata: minimum 12px; do not use tiny text for essential booking information.
- H1 desktop: clamp approximately 2.8rem–4.5rem; mobile: 2.3rem–3rem.
- Headings should use sentence case, not all caps.

## 5. Layout and spacing

- Max content width: approximately 1200–1280px.
- Main desktop gutters: 48–64px; tablet: 28–36px; mobile: 18–22px.
- Use an 8px spacing rhythm.
- Section spacing: generous, typically 80–112px desktop and 56–72px mobile.
- Cards: 16–24px internal padding.
- Border radius: 10–14px for controls, 16–22px for cards, 24–32px for feature panels.
- Use subtle borders and soft shadows sparingly.
- Avoid full-width text paragraphs; constrain long-form text for readability.

## 6. Buttons and controls

### Primary button
- Forest background, white text.
- Medium/semibold type.
- Height 48–52px.
- Radius 10–12px.
- Clear hover, active, disabled and focus-visible states.

### Secondary button
- Paper/transparent background with forest border or text.
- Must remain visually distinct from primary CTA.

### Text links
- Underline on hover/focus.
- Never rely on color alone to indicate interactivity.

### Form controls
- Minimum height 48px.
- Persistent labels; placeholders are not labels.
- Inline validation near the relevant field.
- Clear required/optional labels.
- Keyboard and screen-reader accessible.

## 7. Imagery and illustration

- Use authentic, calm clinic/interior and professional portrait imagery.
- Prefer natural light, warm neutral interiors and diverse adult subjects.
- Do not depict identifiable real clinicians as MindCare staff unless supplied and approved.
- Use clearly fictional demo portraits or neutral placeholders for seed profiles.
- Avoid stereotyped “sad person holding head” mental-health imagery.
- Provide descriptive alt text for meaningful images; decorative images use empty alt text.

## 8. Navigation

### Public header
- Left: MindCare wordmark.
- Center/right: Home, About, Services, Psychologists, Contact.
- CTA: Book an appointment.
- Mobile: accessible menu drawer with focus management.

### Authenticated shells
- Patient: compact top navigation or responsive side navigation.
- Psychologist/admin: desktop sidebar with mobile drawer, top bar with page title and profile menu.
- Clearly show current role and active navigation item.
- Never show admin navigation to patient users.

## 9. Homepage composition

1. Header.
2. Hero: concise headline, supporting text, primary booking CTA, secondary “Meet our psychologists” link and warm editorial image.
3. Trust strip: factual clinic standards only; avoid invented statistics.
4. Services preview: 3–4 service cards.
5. Meet the psychologists: 2–3 profile cards.
6. “Your first visit” 3-step explanation.
7. Clinic environment/location section.
8. FAQs.
9. Final booking CTA.
10. Footer with contact, hours, privacy, terms and emergency notice.

Suggested hero copy:
- Eyebrow: `PSYCHOLOGY & WELLNESS CLINIC`
- Heading: `A little support can make room for a lot of change.`
- Body: `Thoughtful, professional counselling in a welcoming space. Find a psychologist and book an in-person visit at a time that works for you.`
- CTA: `Book an appointment`
- Secondary: `Meet our psychologists`

Copy is a starting point; keep claims factual and non-guaranteeing.

## 10. Psychologist directory and cards

Each card may show:
- Fictional/demo portrait or approved headshot.
- Name and professional title.
- Verified qualifications only when supplied.
- Specialization tags.
- Languages.
- Years of experience only when verified.
- “View profile” and “Book visit” actions.

Filters:
- Specialization
- Language
- Day/time availability (when real availability exists)

Do not invent star ratings or review counts. If no verified review data exists, omit rating UI.

## 11. Booking flow

Use a clear stepper:
1. Choose service.
2. Choose psychologist (if not already selected).
3. Choose date and time.
4. Your details.
5. Review and request appointment.

At every step show a compact appointment summary. Make unavailable slots visibly disabled and explain why when useful. Show clinic address and in-person mode before final submission.

The final state must say “Appointment request received” only when a real request is persisted. In demo mode, label it “Demo request — not sent to the clinic”.

No online payment UI in the first milestone. Explain that payment is handled at the clinic or that online payment will be added later, according to the clinic's actual policy.

## 12. Dashboards

### Patient
- Warm, simple, reassuring.
- Prioritize next appointment and clear actions.
- Avoid exposing clinical details.

### Psychologist
- Efficient schedule-first layout.
- Clear status badges and appointment times.
- Only minimum patient information required for visit logistics.

### Admin
- Operational, compact, table-first.
- Use cards for key counts, not decorative analytics.
- Filters, search, pagination and empty states.
- No fake live metrics; label seeded demo metrics.

## 13. Status styles

- Requested: neutral/amber.
- Confirmed: green.
- Completed: muted/neutral.
- Cancelled: red or muted destructive.
- No-show: warning.
- Status must include text; do not rely on color alone.

## 14. Motion

- Use restrained 150–220ms transitions.
- Respect `prefers-reduced-motion`.
- No scroll-jacking, parallax-heavy hero or distracting looping animation.
- Motion should clarify state changes, not decorate every component.

## 15. Responsive behavior

- Mobile-first, tested at 360px, 390px, 768px, 1024px and 1440px.
- Directory grid: 1 column mobile, 2 tablet, 3 desktop.
- Admin tables: horizontal scroll only when unavoidable; prefer responsive row cards on narrow screens.
- Booking stepper collapses to compact progress indicator on mobile.
- CTAs must remain easy to tap (target around 44px minimum).

## 16. Accessibility

Target WCAG 2.2 AA:
- Semantic landmarks and heading hierarchy.
- Keyboard access to menus, dialogs, tabs and forms.
- Visible focus indicators.
- Accessible names for icon-only controls.
- Sufficient contrast.
- Form errors announced and associated with fields.
- Dialog focus trapping and return focus.
- Reduced-motion support.
- Do not communicate status by color alone.

## 17. Component inventory

Build reusable components:
- `Container`, `SectionHeading`, `PageHeader`
- `PublicHeader`, `PublicFooter`
- `Button`, `IconButton`, `Badge`, `Avatar`
- `Card`, `StatCard`, `EmptyState`, `ErrorState`, `Skeleton`
- `FormField`, `Input`, `Select`, `Textarea`
- `PsychologistCard`, `ServiceCard`, `AppointmentCard`
- `StatusBadge`, `DatePicker`, `TimeSlotGrid`
- `ConfirmDialog`, `Toast`, `Breadcrumbs`
- `PatientLayout`, `PsychologistLayout`, `AdminLayout`

## 18. Definition of visual completion

The frontend is not complete until:
- All routes have finished layouts and responsive behavior.
- Shared components are used consistently.
- No page is a blank placeholder.
- Loading, empty, error and form validation states exist where relevant.
- The booking flow is clickable end-to-end in demo mode.
- No fake payment success or fake live backend behavior is shown.
- Accessibility and responsive checks have been performed.

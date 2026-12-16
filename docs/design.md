# MindCare Design System

**Status:** Source of truth for visual design and client-review UI  
**Product:** Non-clinical online emotional and mental wellness support (WhatsApp and Google Meet)  
**Brand personality:** Calm, warm, credible, modern, human and discreet

## antislop

For UI, copy, people, mobile layout, code comments, or a pixel clone from a reference, read these installed skill files directly (use these paths even if a same-named global skill exists):
- Core filter, UI, copy, or code comments: `antislop`: `.opencode/skills/antislop/SKILL.md`
- UI / visual: `antislop-ui`: `.opencode/skills/antislop-ui/SKILL.md`
- Copy & text: `antislop-copywriting`: `.opencode/skills/antislop-copywriting/SKILL.md`
- People: `antislop-human`: `.opencode/skills/antislop-human/SKILL.md`
- Mobile / responsive: `antislop-layoutmobile`: `.opencode/skills/antislop-layoutmobile/SKILL.md`

**Design Read:** non-clinical wellness service for first-time visitors, in a warm editorial style.  
**Dials:** ENERGY 1 / RHYTHM 2 / MOTION 1.

### Decisions and reasons

- **Palette:** forest and sage carry calm, grounded trust; cream and paper keep the surface warm and non-clinical rather than white and hospital-like.
- **Washes:** the two radial washes suggest soft room light and separate the hero from the page body; they are limited to hero and page-header surfaces.
- **Typography:** DM Serif Display gives headings an editorial, human voice; Inter keeps forms, metadata and dashboards legible at small sizes.
- **Radius:** 12px controls, 20px cards and 28px feature panels create a three-step hierarchy so pills stay reserved for status and filters.
- **Shadow:** elevation marks floating layers only (dialogs, drawers, hero artwork); flat cards use borders so the page does not look like it is hovering.
- **Motion:** 150–220ms transitions clarify state changes (drawer, accordion, confirmation), plus subtle viewport `Reveal` rises (`motion/react` `LazyMotion`) and a gentle breathing/pointer-responsive "Still Bloom" 3D hero sculpture (`src/features/hero3d/`) on WebGL-capable devices. Reduced-motion preferences disable 3D animation and reveal transforms in favour of the static `HeroFallback` SVG.
- **Theme:** a single light theme is deliberate: the calm daylight palette is part of the brand, and no dark mode is planned for this phase.
- **Composition:** sections alternate between two-column prose, a full-bleed forest statement, bordered lists and card grids so the page has rhythm without repeating one template.

## 1. Design direction

Create a premium, contemporary wellness experience. It should feel like a thoughtful private
practice, not a hospital portal, meditation app or generic SaaS admin template.

The design should communicate:

- Safety without looking clinical or cold.
- Warmth and approachability without over-promising.
- Calm through whitespace, serif headings and restrained colour.
- Clarity in the first step: start with a simple hello.
- Privacy and discretion through minimal data collection and honest boundaries.

Avoid:

- Bright neon colours or high-contrast clinical blue.
- Excessive gradients, glassmorphism or heavy shadows.
- Overly rounded “toy-like” cards.
- Generic medical crosses, brain icons or hospital stock imagery.
- Dense dashboards and tiny text.
- Unverified claims, ratings, statistics, credentials or testimonials.
- Imagery of distressed people that stigmatises mental health support.

## 2. Brand identity

**Name:** MindCare  
**Descriptor:** Emotional & Mental Wellness Support  
**Tagline:** A safe space to feel heard.

Use the `MindCare` wordmark with a leaf/conversation mark. Do not use a brain icon as the
primary logo. The full descriptor may appear in the header, footer and metadata; the compact
mark is used in the footer and dense layouts.

## 3. Colour tokens

All colours are defined once in `src/styles/index.css` with Tailwind v4 `@theme` tokens.

| Token | Hex | Usage |
|---|---|---|
| `--color-forest` | `#30483B` | Primary brand, strong headings, primary buttons |
| `--color-forest-deep` | `#24372D` | Hover/active, dark footer |
| `--color-sage` | `#718675` | Secondary accents, subtle highlights |
| `--color-sage-deep` | `#4F6557` | Accessible sage text on light surfaces |
| `--color-sage-light` | `#E9EEE7` | Soft surfaces, selected states |
| `--color-cream` | `#F4EBDD` | Warm page background |
| `--color-cream-deep` | `#EDE1CF` | Alternate warm surface |
| `--color-paper` | `#FFFCF6` | Cards and main content |
| `--color-sand` | `#D8BFA7` | Small decorative accents |
| `--color-sand-light` | `#F0E4D5` | Notice panels, soft highlights |
| `--color-ink` | `#493F35` | Main body text |
| `--color-muted` | `#6B675F` | Secondary text |
| `--color-border` | `#E4D9C8` | Borders and dividers |
| `--color-success` | `#3F7A5B` | Success feedback |
| `--color-warning` | `#96631F` | Warning feedback |
| `--color-danger` | `#A9453F` | Errors and destructive actions |

Maintain WCAG AA contrast for text and interactive controls. If a token fails contrast at a
given size, use a darker or lighter accessible variant rather than lowering legibility.
`--color-muted` is intentionally darker than the sage accent so metadata remains readable.

## 4. Typography

- Display/headings: **DM Serif Display** (fallbacks: Playfair Display, Georgia, serif).
- Body/UI: **Inter** (fallbacks: system UI, sans-serif).
- Body text: 16px base, line-height 1.65.
- Small metadata: minimum 12px; never use tiny text for essential enquiry details.
- H1 desktop: approximately 3.5–4.4rem; mobile: 2.4–3rem.
- Headings use sentence case, not all caps. Eyebrows may use uppercase with wide tracking.
- Long-form reading is capped at roughly 42rem with comfortable line height.

## 5. Layout and spacing

- Max content width: approximately 78rem (dashboards up to 92rem).
- Desktop gutters: 40px; tablet: 28px; mobile: 20px.
- Use an 8px spacing rhythm.
- Section spacing: typically 64–96px desktop and 48–64px mobile.
- Cards: 20–32px internal padding.
- Border radius: 12px controls (including nav and filters), 20px cards, 28px feature panels; the hero uses a soft arch.
- Use subtle borders and soft shadows sparingly.
- Reserve shadows for dialogs, drawers and the hero artwork.
- Constrain long-form paragraphs; do not run text edge to edge.

## 6. Buttons and controls

### Primary button

- Forest background, paper text.
- Medium/semibold type.
- Height 48–52px; radius 12px.
- Clear hover, active, disabled and focus-visible states.

### Secondary button

- Paper/transparent background with a forest border or forest text.
- Must remain visually distinct from the primary call to action.

### Text links

- Underline on hover/focus.
- Never rely on colour alone to indicate interactivity.

### Form controls

- Minimum height 48px.
- Persistent labels; placeholders are not labels.
- Inline validation near the relevant field.
- Clear required/optional labels without duplicating “(optional)”.
- Keyboard and screen-reader accessible; errors announced and associated with fields.

## 7. Imagery and illustration

- Prefer abstract editorial artwork, natural textures and warm neutral interiors.
- Do not use identifiable people as MindCare staff unless supplied and approved.
- The hero and resource covers use CSS/SVG artwork: arches, leaves, conversation shapes and
  warm light. They avoid stock photography and clinical imagery.
- Provide descriptive alt text for meaningful images; decorative images use empty alt text.
- Resource covers are decorative and hidden from assistive technology.

## 8. Navigation

### Public header

- Left: MindCare wordmark.
- Centre/right: Home, About, Support, Resources, FAQ, Contact.
- CTA: Request a conversation.
- Signed-in demo users also see a link into their demo area.
- Mobile: accessible menu drawer with Escape handling, body scroll lock and focus return.

### Authenticated shells

- Client: desktop sidebar with a mobile drawer.
- Support team and admin: desktop sidebar with a mobile drawer, page title and profile menu.
- Clearly show the current area and active navigation item.
- Never show admin navigation to client users. Client-side guards remain UX only.

## 9. Homepage composition

The homepage contains the requested client sections in this order:

1. Hero: “A space where you can feel heard.” with Get in Touch and Explore Our Support.
2. Introduction: “Your feelings deserve a space.”
3. Why consider emotional wellness support: seven reasons.
4. Our purpose: a full-width forest section with the client’s statement.
5. Our promises: seven commitments.
6. What we offer / what we do not offer: two balanced cards plus emergency notice.
7. Self-care resources preview: four categories and three featured resources.
8. FAQ preview: six honest answers and links to the full FAQ.
9. Final CTA: “You don’t have to figure everything out alone.”
10. Footer: contact channels, explore links, policies, emergency notice and demo label.

Copy is calm and factual. Do not add invented statistics, ratings, guarantees or urgency.

## 10. Resources

Four categories: Articles, Self-care tips, Activities, Guides & worksheets.

- Listing page supports category filtering via `?category=`.
- Resource cards show category, reading time, summary and abstract cover art.
- Detail pages include an in-page section list, a gentle reminder, a clinical-boundary notice
  and related resources.
- All resources are labelled sample educational content and must not read as clinical advice.
- Do not add a newsletter signup, account requirement or gated download in this phase.

## 11. Enquiry flow

The public action is **Request a conversation**, not a live booking.

1. The visitor opens `/book` (all older `/book/:psychologistId` links redirect there).
2. They provide a name, email, optional phone, preferred channel, optional availability and an
   optional short note.
3. They confirm they understand this is a demo request and that MindCare is not an emergency
   service.
4. The page validates the form and stores a demo record in `localStorage`.
5. The confirmation panel states clearly that nothing was sent and no meeting, appointment or
   payment exists.

Rules:

- Never collect symptoms, diagnoses, trauma history, medication or clinical history.
- Never claim a message, WhatsApp notification, email, meeting or booking was sent.
- Make unavailable or unconfirmed details explicit: “Contact us to enquire”.
- Google Meet links are shared only after a time is agreed; the site never creates one.
- No payment UI until the client confirms a payment process.

## 12. Dashboards

### Client portal

- Warm, simple, reassuring.
- Prioritise the next demo conversation and a clear request action.
- Use conversation, online and MindCare language rather than clinic/visit language.
- Do not expose clinical details or another client’s information.

### Support-team portal

- Schedule-first layout.
- Clear status badges and appointment times.
- Only the minimum client information needed for conversation logistics.
- Internal profile editing is labelled as an internal demo workspace.

### Admin portal

- Operational, compact, table-first.
- Cards for key counts, not decorative analytics.
- Filters, search, pagination and empty states.
- Seeded demo metrics are labelled and must not look like live performance.

## 13. Status styles

- Requested: neutral/amber.
- Confirmed: green.
- Completed: muted/neutral.
- Cancelled: red or muted destructive.
- No-show: warning.
- Always include a text label; never rely on colour alone.

## 14. Motion

- Restrained 150–220ms transitions.
- Respect `prefers-reduced-motion`.
- No scroll-jacking, parallax-heavy hero or distracting looping animation.
- Motion clarifies state changes (drawer, accordion, confirmation) rather than decorating.

## 15. Responsive behaviour

- Mobile-first; test at 360px, 390px, 768px, 1024px and 1440px.
- Resource grid: 1 column mobile, 2 tablet, 3 desktop.
- Portal tables and calendars degrade to stacked cards where practical.
- The homepage keeps generous spacing without horizontal overflow.
- Touch targets should be approximately 44px minimum.

## 16. Accessibility

Target WCAG 2.2 AA:

- Semantic landmarks and heading hierarchy.
- Keyboard access to menus, dialogs, disclosure widgets and forms.
- Visible focus indicators.
- Accessible names for icon-only controls.
- Sufficient contrast.
- Form errors announced and associated with fields.
- Dialog focus trapping and return focus.
- Reduced-motion support.
- Do not communicate status by colour alone.

## 17. Component inventory

Core components:

- `Container`, `Section`, `SectionHeading`, `PageHeader`, `Eyebrow`
- `PublicHeader`, `PublicFooter`, `Wordmark`
- `Button`, `Badge`, `Avatar`, `Card`
- `TextField`, `TextareaField`, `SelectField`, `CheckboxField`, `FieldShell`
- `EmptyState`, `ErrorState`, `LoadingPanel`, `Skeleton`, `Dialog`, `ConfirmDialog`, `Toast`
- `MetricCard`, `DataTable`, `StatusBadge`
- `FaqList`, `HeroArtwork`, `HeroCanvas` (`StillBloom` + `HeroFallback`), `Reveal`, `ResourceCover`, `ResourceCard`
- `PatientLayout`, `PsychologistLayout`, `AdminLayout` via `DashboardShell`
- `useFocusTrap` (`src/hooks/useFocusTrap.ts`) for dialogs and mobile navigation drawers

## 18. Definition of visual completion

The frontend is complete for client review when:

- All public routes have finished layouts and responsive behaviour.
- Shared components are used consistently.
- No page is a blank placeholder.
- Loading, empty, error and validation states exist where relevant.
- The enquiry flow is clickable end-to-end in demo mode.
- Resources and FAQs are reachable from navigation, the homepage and the footer.
- No fake message delivery, meeting link, confirmation, credential or payment success is shown.
- Responsive and accessibility checks have been performed.

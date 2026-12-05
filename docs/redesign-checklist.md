# Client Redesign Checklist

Prototype direction: non-clinical online emotional wellness support via WhatsApp and Google Meet.

- [x] Repository, docs, routes, data layer and booking flow inspected
- [x] Warm beige / sage design tokens and typography applied
- [x] Public navigation, header and footer rebuilt
- [x] Homepage rebuilt with all client sections
- [x] About, Services, Contact and FAQ pages adapted
- [x] Self-care resources listing, categories and article pages added
- [x] Online support request flow added (demo-only, no external sends)
- [x] Client, support team and admin demo terminology adapted
- [x] Responsive, accessibility and reduced-motion checks
- [x] Typecheck, lint, tests and production build
- [x] Documentation and client handoff notes updated

## Verification snapshot (5 Dec 2026)

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass (0 errors, 10 warnings) |
| `npm run test` | Pass (4 files, 28 tests) |
| `npm run build` | Pass |

Browser review covered the home, about, support formats, resources, resource detail, FAQ, contact,
policies, login, enquiry and client dashboard at desktop and mobile widths. The enquiry flow was
completed end-to-end and saved only to `localStorage`. No console errors were observed.

## Remaining client inputs

See “Client confirmations needed” in `README.md` and “Open product inputs” in
`docs/implementation-status.md`.

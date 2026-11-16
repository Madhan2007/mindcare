# Development Workflow

## Current project state

The app is already scaffolded in this repository. Use `npm install` once, then `npm run dev`.
Do not re-run the Vite scaffold command below; it exists only as a record of how a fresh project
should be created.

## Repository setup

First inspect the machine and repository:

```bash
node --version
npm --version
git status --short
```

If the repository is empty, create the app in the current project directory:

```bash
npm create vite@latest . -- --template react-ts
npm install
```

Install the UI/runtime dependencies only after checking the current official installation instructions:

```bash
npm install react-router-dom @tanstack/react-query lucide-react react-hook-form zod @hookform/resolvers
```

Add Tailwind using the current Tailwind + Vite official setup for the installed major version. Do not blindly copy old Tailwind v3 configuration into a newer version.

## Recommended scripts

The agent should add and maintain scripts appropriate to the chosen toolchain:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run typecheck`
- `npm run lint`
- `npm run test`

## Verification order

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

If a script is not configured yet, configure it or explicitly report that it is unavailable. Do not silently skip verification.

## Git workflow

- Inspect `git status` before editing.
- Do not discard user changes.
- Make focused commits only if asked.
- Never push or deploy without explicit user approval.
- Do not run destructive cleanup commands without explaining the impact and obtaining approval.

## Definition of done

A task is complete only when:
- Acceptance criteria are satisfied.
- Relevant tests are added/updated.
- Typecheck, lint and build results are reported.
- Documentation is updated.
- Known limitations are stated.

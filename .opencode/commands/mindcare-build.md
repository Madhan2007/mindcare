---
description: Build the next MindCare milestone from the project plan
agent: mindcare-orchestrator
---

Build MindCare using the project documentation.

First inspect the repository and git status. Read AGENTS.md and docs/implementation-plan.md. Determine the current incomplete milestone from docs/implementation-status.md.

Implement only the next milestone unless the user explicitly requests a larger scope. Delegate bounded tasks to relevant specialist agents, avoid concurrent edits to the same files, integrate their work, and verify with typecheck, lint, tests and build.

Keep the product constraints: single clinic, in-person only, demo frontend first, payments later, no clinical notes or diagnosis features.

At the end, update docs/implementation-status.md and report:
- What was implemented.
- Files changed.
- Commands executed and exact results.
- Remaining blockers and next milestone.

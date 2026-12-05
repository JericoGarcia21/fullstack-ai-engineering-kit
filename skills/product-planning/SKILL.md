---
name: product-planning
description: "Define product goals, requirements, and acceptance criteria; choose proportionate architecture and record implementation decisions before significant development."
license: MIT
---

# Product Planning

Read project instructions, existing behavior, and constraints. Preserve a working stack unless requirements justify changing it. Scale artifacts to risk; a bounded feature does not need whole-product discovery.

## Select a mode

- **Discovery / requirements:** unclear goals, users, scope, or acceptance behavior. Read [requirements workflow](references/requirements-workflow.md).
- **Architecture:** agreed scope needing stack, contracts, data, trust boundaries, or operational decisions. Read [architecture workflow](references/architecture-workflow.md).
- **New product:** use both in order. Do not reopen decisions already approved or delegated.

## Workflow and handoff

1. Separate evidence, assumptions, proposed decisions, and blocking questions. Define the smallest complete user outcome.
2. Specify observable acceptance criteria, permission-denied behavior, invalid input, dependency failure, concurrency, and recovery where relevant.
3. Map requirements to components, server authority, data invariants, contracts, and verification. Compare only viable alternatives and record consequential trade-offs.
4. Present requirements, architecture, security/QA needs, and a feature plan. Wait for necessary decisions before significant implementation unless already delegated.
5. Deliver proportionate brief, requirements, acceptance criteria, architecture, and implementation artifacts using toolkit templates when available. Report unresolved assumptions and next action; never invent approval or research.

Read only the selected mode's guide for unfamiliar or consequential work. See [the decision guide](references/guide.md).

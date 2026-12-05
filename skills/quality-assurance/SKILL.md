---
name: quality-assurance
description: "Review code, plan and execute risk-based tests, or assess accessibility using focused audit, testing, and accessibility modes with evidence-backed results."
license: MIT
---

# Quality Assurance

Read project instructions and define revision, paths, journeys, intended behavior, and review limits. Preserve existing behavior and authorization. Do not run every mode for every task.

## Select a mode

- **Audit:** correctness, maintainability, dependencies, architecture, and test gaps. Read [audit workflow](references/audit/workflow.md).
- **Testing:** acceptance journeys, boundaries, permissions, regressions, concurrency, and recovery. Read [testing workflow](references/testing/workflow.md).
- **Accessibility:** semantics, keyboard, focus, contrast, forms, and assistive technology. Read [accessibility workflow](references/accessibility/workflow.md).
- **Combined:** use only the modes justified by changed risks; release review may need all three. Deep threat modeling remains in security-engineering; debugging and profiling remain in diagnostics.

## Workflow and evidence

1. Map scope and acceptance criteria to risks. Inspect callers, configuration, data assumptions, and relevant tests rather than changed lines alone.
2. Use the project's existing runner and deterministic fixtures. Prefer meaningful boundary and journey coverage over duplicated tests.
3. Separate confirmed defects from risks and preferences. Record severity, confidence, location, impact, reproduction/evidence, and specific remediation.
4. Supplement automated accessibility checks with relevant manual checks. State the agreed WCAG target and actual browser/assistive-technology combinations; partial checks do not establish conformance.
5. Report actual commands, environment, revision, outcomes, artifacts, and coverage gaps. Mark unavailable checks NOT VERIFIED. Never fabricate vulnerabilities, screenshots, benchmarks, CI success, or absence-of-defects claims.

Use the corresponding audit, QA, or accessibility templates when available. Read [the decision guide](references/guide.md) for mode-specific deeper checks.

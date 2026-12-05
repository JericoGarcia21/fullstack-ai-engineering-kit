# Skill catalog

Nine native skills cover the toolkit. Install instructions are in [agent compatibility](agent-compatibility.md). Load one entry point, select the relevant mode, and read only the references that task needs.

| Skill | When to use |
| --- | --- |
| [product-planning](../skills/product-planning/SKILL.md) | Discovery, requirements, acceptance criteria, and architecture; use requirements or architecture mode, or both for a new product. |
| [fullstack-development](../skills/fullstack-development/SKILL.md) | Approved implementation using frontend, backend/data, or vertical-slice mode. |
| [quality-assurance](../skills/quality-assurance/SKILL.md) | Evidence-backed code audit, risk-based testing, or accessibility review; combine modes only when scope warrants it. |
| [diagnostics](../skills/diagnostics/SKILL.md) | Reproduce and diagnose failures or performance bottlenecks, then verify bounded fixes. |
| [security-engineering](../skills/security-engineering/SKILL.md) | Threat modeling, authorization, sensitive data, dependencies, browser security, and API abuse. |
| [release-operations](../skills/release-operations/SKILL.md) | Deployment preparation, candidate assessment, and recovery; live actions still require authorization. |
| [ai-engineering](../skills/ai-engineering/SKILL.md) | Model APIs, retrieval, agents, evaluation, or training; load only the relevant references. |
| [documentation](../skills/documentation/SKILL.md) | Practical setup, architecture, API, and operating documentation grounded in actual behavior. |
| [cinematic-product-video](../skills/cinematic-product-video/SKILL.md) | Product video planning, animation, editing, sound, preview, and rendering using Remotion or HyperFrames. |

## Default guidance and optional preset

[Adaptive effort](../references/adaptive-effort.md) is default instruction guidance, not a discoverable skill. [Lazy Genius](../references/presets/lazy-genius.md) is an optional style preset: ask the agent to read that file and apply it to the current task. It is not a native `$lazy-genius` or `/lazy-genius` command.

Specialist workflows and source attribution remain local to their parent skill, so native folder copies retain their supporting material. See the [source map](../references/skill-sources.md) and [migration guide](updating.md#migrating-the-consolidated-skill-names).

## Common workflows

| Outcome | Recommended sequence |
| --- | --- |
| Plan a product | product-planning: requirements → architecture → approval |
| Build a feature | fullstack-development: changed boundaries → quality-assurance: relevant checks |
| Investigate a problem | diagnostics → quality-assurance: regression testing or audit |
| Review a release | quality-assurance: audit/testing/accessibility as relevant + security-engineering → release-operations: assess |
| Build an AI feature | product-planning when needed → ai-engineering + fullstack-development → security and quality review |

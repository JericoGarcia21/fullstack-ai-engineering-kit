# Skill reference map

Public sources reviewed on 2026-10-19 unless a row records a later review date. This map supplements the host/integration review in [sources](sources.md); it does not update those older verification dates. Guidance is original and adapted proportionally. Sources are standards, official documentation, or original specialist guidance, not interchangeable certifications.

| Skill | Primary references |
| --- | --- |
| [product-planning: requirements](../skills/product-planning/SKILL.md) | [NN/g discovery](https://www.nngroup.com/articles/discovery-phase/); [NASA requirements validation](https://swehb.nasa.gov/spaces/7150/pages/16449673/SWE-055%2B-%2BRequirements%2BValidation) |
| [product-planning: architecture](../skills/product-planning/references/architecture-workflow.md) | [SEI ATAM collection](https://www.sei.cmu.edu/library/architecture-tradeoff-analysis-method-collection/) |
| [fullstack-development: frontend](../skills/fullstack-development/references/frontend/workflow.md) | [MDN core curriculum](https://developer.mozilla.org/en-US/curriculum/core/); [GOV.UK patterns](https://design-system.service.gov.uk/patterns/); [NN/g discovery](https://www.nngroup.com/articles/discovery-phase/) |
| [fullstack-development: backend/data](../skills/fullstack-development/references/backend/workflow.md) | [OpenAPI specification](https://spec.openapis.org/oas/); [OWASP ASVS](https://owasp.org/projects/asvs); [PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) |
| [fullstack-development](../skills/fullstack-development/SKILL.md) | [NIST SSDF](https://csrc.nist.gov/projects/ssdf); [DORA continuous delivery](https://dora.dev/capabilities/continuous-delivery/) |
| [security-engineering](../skills/security-engineering/SKILL.md) | [OWASP ASVS](https://owasp.org/projects/asvs); [NIST SSDF](https://csrc.nist.gov/projects/ssdf); [W3C CSP](https://www.w3.org/TR/CSP/); [OWASP Secure Headers](https://secure-headers-project.owasp.org/) |
| [quality-assurance: audit](../skills/quality-assurance/references/audit/workflow.md) | [Google code review guidance](https://google.github.io/eng-practices/review/reviewer/); [OWASP ASVS](https://owasp.org/projects/asvs) |
| [quality-assurance: testing](../skills/quality-assurance/references/testing/workflow.md) | [Playwright best practices](https://playwright.dev/docs/best-practices); [NASA requirements validation](https://swehb.nasa.gov/spaces/7150/pages/16449673/SWE-055%2B-%2BRequirements%2BValidation) |
| [diagnostics](../skills/diagnostics/SKILL.md) | [Google SRE troubleshooting](https://sre.google/sre-book/effective-troubleshooting/); [Brendan Gregg USE method](https://www.brendangregg.com/usemethod.html) |
| [quality-assurance: accessibility](../skills/quality-assurance/references/accessibility/workflow.md) | [WCAG 2.2](https://www.w3.org/TR/WCAG22/); [MDN core curriculum](https://developer.mozilla.org/en-US/curriculum/core/) |
| [documentation](../skills/documentation/SKILL.md) | [Diataxis](https://diataxis.fr/); [Google technical writing](https://developers.google.com/tech-writing/overview) |
| [release-operations](../skills/release-operations/SKILL.md) | [DORA continuous delivery](https://dora.dev/capabilities/continuous-delivery/); [Google SRE canarying releases](https://sre.google/workbook/canarying-releases/); [NIST SSDF](https://csrc.nist.gov/projects/ssdf) |
| [ai-engineering](../skills/ai-engineering/SKILL.md) | [Anthropic building effective agents](https://www.anthropic.com/engineering/building-effective-agents); [NIST Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf); [OWASP GenAI Security Project](https://genai.owasp.org/); [Google Cloud MLOps](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) |
| [cinematic-product-video](../skills/cinematic-product-video/SKILL.md) | [Remotion docs](https://www.remotion.dev/docs) and [render CLI](https://www.remotion.dev/docs/cli/render); [HyperFrames](https://github.com/heygen-com/hyperframes); [Motion](https://motion.dev/docs); [Three.js](https://threejs.org/docs/); [FFmpeg](https://ffmpeg.org/documentation.html); [Agent Skills specification](https://agentskills.io/specification). Reviewed 2026-10-24; supplied HyperFrames product-launch path returned 404. |

## Adaptive effort

[adaptive-effort](adaptive-effort.md) is original toolkit guidance added on 2026-10-20 and now included as default instructions rather than a skill. It makes no new host integration or measured savings claims. Its [decision guide](adaptive-effort-guide.md) defines comparison requirements and proposed behavioral checks. Consolidation preserves the source review dates above; it does not claim a fresh external review.

## Applying the references

- Record the publication, version/status, control or section, applicability, and evidence when a project adopts a standard. Distinguish draft guidance from final publications.
- Framework, provider, and database details depend on the installed version. Follow official documentation for the chosen stack; references do not mandate a vendor.
- The OWASP GenAI project evolves. Record the exact Top 10 or agent-security publication used instead of assuming an edition remains current.
- A documentation review is not a runtime integration test, security assessment, or executed behavioral evaluation.
- Do not copy proprietary manuals or reproduce complete external guides. Link to the source and maintain concise original decision guidance locally.

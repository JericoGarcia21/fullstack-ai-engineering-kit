# Interface design brief

Describe the primary user task, existing brand conventions, real content, and success measure. Record typography, spacing, color, radius, focus, and responsive tokens. Explain layout and density decisions.

## Visual direction and references

Describe the intended brand character and how it changes composition, typography, density, and imagery. Identify the representative screen used to review the direction and any approval or delegated authority.

| Reference URL or local asset | Inspected date and screen | Observed principle | Application to this product |
| --- | --- | --- | --- |

Use relevant inspected references when available; label proposed choices and unavailable sources honestly. Record asset/font sources and licensing where used. See the fullstack-development skill's frontend reference research guide for the workflow.

## Palette and color roles

Record the user's selected color or existing brand anchor (exact value, fixed constraint or proposed choice), the intended character, and why the palette fits this product. Prefer solid surfaces and restrained accents; justify any gradient or decorative effect rather than adding one by default.

| Semantic token | Exact color | Role / paired background or foreground | Measured contrast / verification status |
| --- | --- | --- | --- |
| Canvas / surface | | | |
| Primary / muted text | | | |
| Primary action / hover / active | | | |
| Border / focus | | | |
| Success / warning / error, where applicable | | | |

Check actual pairings, not swatches alone. Record any contrast-safe functional shade used alongside a fixed brand anchor. Include non-color status cues; document dark-theme values only when that theme is in scope.

## States and visual verification

| State | User feedback | Available action | Accessibility behavior |
| --- | --- | --- | --- |
| Conflict | Slot is no longer available | Refresh available slots | Announce error; retain form context |

Cover empty, loading, invalid, error, success, disabled and forbidden states. Review narrow viewports, long content, keyboard flow, and measured contrast.

Record rendered screen evidence, viewport sizes, deviations from the visual direction, corrections, and remaining unverified checks.

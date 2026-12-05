# Reference research and visual direction

Use for new interfaces or substantial visual redesigns. For a small change within an established product, use its existing design system and nearby screens as the primary reference.

## Inspect references with a purpose

Start with user-provided websites, screenshots, brand assets, and existing product screens. If no direction exists and browsing is available, inspect a small set of relevant real interfaces, usually two or three. Choose by audience, task, content density, and brand character; a visually impressive marketing page may be a poor reference for an operational dashboard.

Prefer actual product pages, official design systems, or inspectable screenshots over search snippets. Record the source URL or local asset, inspection date, screen or component examined, useful observation, and how it applies. Separate observed details from interpretation. If a source is inaccessible, say so; do not describe it as inspected. When browsing is unavailable, proceed with a clearly labeled proposed direction grounded in the user's content and constraints, unless a missing reference is essential.

Extract principles rather than reproducing a page: typographic hierarchy, content grouping, navigation behavior, spacing rhythm, density, image treatment, or interaction feedback. Explain why each choice helps this product's users. Use original composition and copy; do not reuse another brand's identity or assets without permission. Verify asset and font licensing before incorporating them.

## Make the direction concrete

Include in the design brief:

- Audience, primary task, brand character, and a concise visual direction with concrete implications. For example, an equipment inventory tool might use compact rows, restrained status colors, tabular numerals, and persistent filters.
- Reference observations and the decisions they inform, including what does not fit this product.
- Typography roles, readable type sizes, spacing rhythm, content width, density, palette, borders, radii, and interaction states. Use fonts and assets actually available to the project.
- A representative screen or mockup using realistic names, labels, and content lengths. For a substantial new interface, make this reviewable before repeating the direction across screens; preserve existing approval or delegated design authority.

If the user has delegated visual choices, choose and explain a direction without adding an approval gate. Ask only when a missing choice materially changes the product or conflicts with the brand.

## Avoid a generic default

Use solid surfaces and restrained accents by default. Do not introduce gradients, glow, glass effects, or decorative color blobs merely to make the interface look polished. Use an effect only when the chosen brand direction or user request supports it; name its purpose and keep it localized. Do not substitute a different repeated aesthetic for the gradient-heavy default.

Do not automatically build every product as a centered slogan, gradient hero, pill badge, three feature cards, and large call-to-action. Do not force a dashboard into equal cards when rows, a table, or a split view better support the work. Gradients, cards, large type, and rounded corners are valid when the content and direction justify them; a ban on individual styles does not produce a distinctive design.

Create character through composition, typography, useful content, imagery, and consistent details. Avoid decorative charts, invented customer logos, fake testimonials, and unsupported metrics. Match icons and motion to meaningful actions; respect reduced-motion preferences.

## Choose a purposeful palette

Start with existing brand tokens and any user-selected color. Treat a supplied color as the brand anchor, not as a requirement to tint every surface or use it for every status. Record the exact value when supplied; if only a color name is given, propose a concrete value and label it as a proposal. Preserve an explicitly fixed brand value.

If the user has not selected a color, choose a small coherent palette based on audience, product context, desired character, and actual reference observations. Explain why it fits; there is no universally best palette. Do not default to purple/blue gradients, choose colors randomly, or claim color psychology guarantees user behavior. When useful, offer two concise directions rather than a large palette gallery; do not add an approval gate when design decisions are delegated.

Define semantic tokens with exact color values and intended pairings: canvas, surface, primary text, muted text, border, primary action, action hover/active, focus, and applicable success/warning/error states. Prefer one primary accent; add a secondary accent only for a distinct role. Derive compatible neutrals and supporting shades from the anchor where helpful, while keeping status colors distinguishable. Separate light and dark theme values only when both themes are requested or already supported.

Check actual foreground/background pairs: target WCAG AA contrast of 4.5:1 for normal text, 3:1 for large text, and 3:1 for applicable interface boundaries and state indicators. Do not assume a generated shade scale passes. If the exact anchor fails as a button fill with the chosen label, change the label or use a contrast-safe functional shade while retaining the anchor in a suitable brand role. Explain conflicts rather than silently changing a fixed user color. Never communicate errors, selection, or status through color alone.

Palette generators or reference sites can suggest candidates when available, but are not required dependencies or proof of accessibility. Record what was actually inspected or calculated; label unmeasured contrast as unverified. Review the palette in a realistic screen, including forms, dense content, focus, disabled controls, and error states—not swatches alone.

## Verify the result

Inspect the rendered representative screen at desktop and narrow mobile widths when tools permit. Check hierarchy, alignment, spacing, text wrapping, content density, image crops, and state consistency against the chosen direction. Retain keyboard, focus, and contrast checks. Record the actual viewport and evidence, fix visible issues, and label anything unverified. A checklist pass cannot prove that a design looks human-made; report concrete decisions and observations instead.

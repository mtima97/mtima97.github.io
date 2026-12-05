# AGENTS.md

## Styles

- Styles that belong to a single component go inside that Vue component in `<style scoped lang="scss">`.
- Shared styles (used by several components, global overrides, base element styles) go only in `src/assets/main.scss`.
- Do not create separate CSS/SCSS files for component styles and do not put component-specific styles in `main.scss`.
- Do not use inline `style="..."` attributes unless the value is dynamic.

## Visual review

- Before changing a layout, inspect the relevant Vue templates and existing scoped and shared styles. Check W3.CSS defaults, scoped-style specificity, and `!important` rules before adding overrides; avoid duplicate rules that disagree across files.
- Keep related elements aligned to the same layout boundary. In particular, the toolbar and resume card must share a width and horizontal alignment on desktop. Recheck those boundaries at desktop and mobile widths after layout changes.
- After a visual change, inspect the rendered page at desktop and mobile sizes when browser preview is available. If it is unavailable, state that the appearance was not visually verified; do not imply it was.

## Resume PDF

- Keep the resume readable in the PDF exported by `html2pdf.js`/`html2canvas`, including A4 page width, text contrast, and page breaks. Do not rely only on `@media print`; the export renders the resume element in the browser.
- After changing resume styles, generate and inspect the exported PDF before claiming PDF layout is verified. If PDF inspection is unavailable, state that clearly.

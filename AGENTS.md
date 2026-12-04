# AGENTS.md

## Styles

- Styles that belong to a single component go inside that Vue component in `<style scoped lang="scss">`.
- Shared styles (used by several components, global overrides, base element styles) go only in `src/assets/main.scss`.
- Do not create separate CSS/SCSS files for component styles and do not put component-specific styles in `main.scss`.
- Do not use inline `style="..."` attributes unless the value is dynamic.

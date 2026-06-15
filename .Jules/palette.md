## 2026-06-15 - Accessible File Dropzones
**Learning:** In this application's custom file upload dropzones, using `hidden` or `display: none` on the file input breaks keyboard accessibility.
**Action:** Use `sr-only` to visually hide the input and apply `focus-within` styles (e.g., `focus-within:ring-2`) to the parent `<label>` wrapper so keyboard focus remains visible.

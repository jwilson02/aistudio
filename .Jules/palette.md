## 2025-03-01 - Accessible File Upload Dropzones
**Learning:** File upload inputs using Tailwind's `hidden` class are removed from the accessibility tree, breaking sequential keyboard navigation.
**Action:** Never use `display: none` or the `hidden` class on `<input type="file">`. Instead, hide it visually using `sr-only` and apply `focus-within` styling (e.g., `focus-within:ring-2`) to its parent `<label>` wrapper so keyboard focus remains visible.

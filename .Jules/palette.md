## 2026-06-10 - Accessible File Upload Dropzones
**Learning:** Using `hidden` (display: none) on file inputs within dropzones breaks keyboard accessibility as it removes the element from the tab order.
**Action:** For accessible file upload dropzones in this codebase, never use `hidden` on the `<input type="file">` element. Instead, hide it visually using `sr-only` and apply `focus-within` styling to its parent `<label>` wrapper so keyboard focus remains visible.

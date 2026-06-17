## 2026-06-17 - File Upload Dropzone Accessibility
**Learning:** For accessible file upload dropzones in this codebase, using `hidden` (display: none) on the `<input type="file">` breaks keyboard navigation because it removes the element from the tab order.
**Action:** Never use `display: none` or the Tailwind `hidden` class on the `<input type="file">` element. Instead, hide it visually using `sr-only` and apply `focus-within` styling to its parent `<label>` wrapper so keyboard focus remains visible.

## 2024-05-24 - Make file dropzone keyboard accessible
**Learning:** Using `hidden` (display: none) on the `<input type="file">` in the dropzone removes it from the accessibility tree, breaking keyboard navigation.
**Action:** Hide the input visually using `sr-only` instead, and apply `focus-within` styles (like `focus-within:ring-2`) to its parent `<label>` wrapper to ensure keyboard focus remains visible.

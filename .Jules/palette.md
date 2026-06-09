## 2026-06-09 - Accessible File Upload Dropzones
**Learning:** Using Tailwind's `hidden` class (`display: none`) on `<input type="file">` elements within dropzones breaks keyboard accessibility because hidden elements cannot receive focus.
**Action:** Hide the file input visually using the `sr-only` class and apply `focus-within` styling (e.g., `focus-within:ring-2 focus-within:ring-cyan-500`) to its parent `<label>` wrapper to ensure keyboard focus remains visible and actionable.

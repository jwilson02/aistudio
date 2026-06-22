## 2026-06-22 - Accessible File Dropzones
**Learning:** Using `display: none` or the Tailwind `hidden` class on an `<input type="file">` removes it from the document's tab order, making it impossible for keyboard users to focus or activate the dropzone via the keyboard.
**Action:** Always hide the `<input type="file">` element visually using `sr-only` instead, and apply `focus-within` styling (like `focus-within:ring-2`) to its parent `<label>` wrapper so that keyboard focus remains visible and intuitive.

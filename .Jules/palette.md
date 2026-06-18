## 2026-06-18 - Accessible File Upload Dropzones
**Learning:** Using `display: none` or Tailwind's `hidden` class on a file input breaks keyboard accessibility because the element cannot receive focus.
**Action:** Use `sr-only` to visually hide the file input while keeping it in the DOM, and apply `focus-within` styling to its parent `<label>` to maintain a visible focus indicator.

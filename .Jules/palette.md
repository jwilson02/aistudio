## 2025-02-27 - File Upload Dropzone Accessibility
**Learning:** Using Tailwind's `hidden` class (`display: none`) on `<input type="file">` elements within custom dropzones removes them from the document tab order, completely breaking keyboard accessibility.
**Action:** Always use `sr-only` to visually hide the file input while keeping it focusable, and apply `focus-within` styling to its parent wrapper (e.g., `<label>`) so keyboard users receive clear visual focus indicators.

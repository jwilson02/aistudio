## 2024-06-06 - File Upload Dropzone Keyboard Accessibility
**Learning:** Using `display: none` or Tailwind's `hidden` class on an `<input type="file">` behind a styled `<label>` dropzone removes it from the tab order, completely breaking keyboard accessibility.
**Action:** Always use `.sr-only` for the visually hidden input and use `.focus-within` on the parent `<label>` to render a focus ring, ensuring the file input remains keyboard focusable and operable.

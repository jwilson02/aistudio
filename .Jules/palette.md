## 2024-06-28 - Dropzone Keyboard Accessibility
**Learning:** Using `display: none` or Tailwind's `hidden` class on `<input type="file">` removes it from the accessibility tree, making it impossible for keyboard users to focus or trigger the file upload dropzone.
**Action:** Always visually hide the file input using `sr-only` instead, and apply `focus-within` styling to its parent `<label>` wrapper so that keyboard focus remains visible and active.

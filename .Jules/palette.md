## 2026-06-13 - File Upload Dropzone Accessibility
**Learning:** Using Tailwind's `hidden` class or `display: none` on `<input type="file">` within dropzones completely removes the element from the accessibility tree, making it impossible to focus via keyboard navigation.
**Action:** Always visually hide the file input using `sr-only` and apply `focus-within` ring/border styling to its parent `<label>` wrapper so that keyboard users receive visible focus indicators.

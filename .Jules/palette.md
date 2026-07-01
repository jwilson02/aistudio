## 2024-07-01 - Accessible File Upload Dropzones
**Learning:** Using `display: none` or the Tailwind `hidden` class on `<input type="file">` elements within dropzones completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Always visually hide the input using `sr-only` instead, and apply `focus-within` styling to its parent `<label>` wrapper so that keyboard focus is visibly indicated while remaining accessible to screen readers.

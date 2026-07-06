## 2024-11-09 - File Upload Dropzone Accessibility
**Learning:** Using Tailwind's `hidden` class (which maps to `display: none`) on `<input type="file">` elements within custom dropzones completely removes them from the keyboard tab order, making file uploads inaccessible to keyboard users.
**Action:** Always use the `sr-only` class to visually hide the file input while preserving keyboard access, and apply `focus-within` styling (e.g., `focus-within:ring-2`) to its parent `<label>` wrapper so that keyboard focus is visibly indicated.

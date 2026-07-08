## 2024-07-08 - Accessible File Dropzones
**Learning:** Using `display: none` or Tailwind's `hidden` class on an `<input type="file">` element inside a dropzone removes it from the document flow, making it completely inaccessible to keyboard users (they cannot tab to it).
**Action:** Always visually hide the file input using `sr-only` instead, and apply `focus-within` styling (like rings or outlines) to its parent `<label>` wrapper so that when the hidden input receives keyboard focus, a visible focus indicator is displayed.

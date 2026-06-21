## 2024-05-24 - Accessible File Upload Dropzones
**Learning:** Using `display: none` (Tailwind `hidden`) on a file input completely removes it from the accessibility tree, breaking keyboard navigation.
**Action:** Always use visually hidden techniques like `sr-only` on the `<input type="file">` and apply `focus-within` styling to its wrapper element (e.g., `<label>`) to preserve focusability while hiding the native input UI.

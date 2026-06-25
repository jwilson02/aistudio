## 2024-06-25 - Accessible Dropzone Focus
**Learning:** Using `display: none` or Tailwind's `hidden` on an `<input type="file">` within a custom dropzone entirely removes it from the accessibility tree and keyboard focus order. This means keyboard users cannot navigate to the upload field.
**Action:** Always hide file inputs visually using `sr-only` instead, and apply `focus-within:ring` styles to the parent `<label>` to ensure keyboard focus is visible.

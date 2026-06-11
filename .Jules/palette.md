## 2025-02-20 - Accessible file inputs for dropzones
**Learning:** Using `display: none` or Tailwind's `hidden` on `<input type="file">` in custom dropzones makes them completely inaccessible to keyboard users, as the element is removed from the focus order.
**Action:** Always visually hide file inputs using `sr-only` instead, and apply `focus-within` styles to the parent wrapper (`<label>`) so keyboard focus remains visible and intuitive.

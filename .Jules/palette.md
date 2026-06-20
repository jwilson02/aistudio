## 2026-06-20 - Accessible File Dropzones
**Learning:** Using `display: none` or Tailwind's `hidden` on an `<input type="file">` within a drag-and-drop zone makes it completely inaccessible to keyboard users, breaking keyboard navigation.
**Action:** Always hide file inputs visually using `sr-only` instead, and apply `focus-within` styling to the parent wrapper (e.g., `<label>`) so the focus state is clearly visible to keyboard users.

## 2025-03-05 - File Upload Keyboard Accessibility
**Learning:** Using `display: none` or Tailwind's `hidden` on a file input removes it from the keyboard focus order, making drag-and-drop zones inaccessible to keyboard users.
**Action:** Always visually hide file inputs using `sr-only` and apply `focus-within` styling to the parent label wrapper to ensure keyboard focus remains visible.

## 2024-06-04 - Accessible Custom File Inputs
**Learning:** Native file inputs hidden with `display: none` (like Tailwind's `hidden`) remove the element from the accessibility tree, breaking keyboard navigation.
**Action:** Always use `sr-only` to visually hide the input while keeping it focusable, and use `focus-within` on the wrapper element to provide visual feedback.

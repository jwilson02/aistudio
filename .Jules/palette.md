## 2024-05-25 - [File Input Keyboard Accessibility]
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Replace `hidden` with `sr-only` on the input, and use `focus-within` styles on its parent wrapper to maintain visual focus indication for keyboard users.

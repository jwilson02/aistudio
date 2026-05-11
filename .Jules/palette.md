## 2024-05-24 - Hidden File Inputs Break Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the focus order, making file uploads inaccessible to keyboard users.
**Action:** Replace `hidden` with `sr-only` on the input, and use `focus-within` styles on its visible parent container to provide a clear focus indicator.

## 2024-05-15 - Keyboard Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation. The input cannot be focused via the Tab key.
**Action:** Replace `className="hidden"` with `className="sr-only"` on the input, and add `focus-within` styles to the wrapping container to provide a visual focus indicator.

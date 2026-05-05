## 2024-10-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Replace `hidden` with `sr-only` to keep the input accessible to screen readers and keyboard focus, and use `focus-within` on the parent container (e.g., label) to visually indicate focus.

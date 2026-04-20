## 2024-05-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Always use `sr-only` for visually hidden file inputs and apply `focus-within` styles to the parent container to ensure visual focus rings are displayed when accessed via keyboard.

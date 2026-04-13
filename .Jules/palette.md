## 2024-05-18 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Use `sr-only` for visually hiding inputs while keeping them focusable, and apply `focus-within` to parent containers for visual focus rings.

## 2025-06-01 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Always replace `hidden` with `sr-only` to keep the input focusable via keyboard, and add `focus-within` styles (e.g., `focus-within:ring-2`) to the parent container to provide a visible focus indicator.

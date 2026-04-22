## 2026-04-22 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Use `className="sr-only"` on the input and `focus-within` styles on its visual parent container to maintain accessibility and provide visual focus indicators.

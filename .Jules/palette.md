## 2024-04-10 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs removes them from the accessibility tree, making keyboard navigation impossible.
**Action:** Always use `sr-only` on file inputs to keep them focusable, and apply `focus-within` styling to the parent label to provide visual focus rings.

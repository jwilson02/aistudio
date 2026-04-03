## 2025-04-03 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Always use `sr-only` to visually hide file inputs while keeping them focusable, and use `focus-within` on their parent container to provide visual focus rings for keyboard users.

## 2025-03-05 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because it removes the element from the accessibility tree.
**Action:** Use `sr-only` for visually hidden file inputs and apply `focus-within` to their parent wrappers to ensure they remain accessible and provide visual focus rings.

## 2024-05-15 - File Input Accessibility Pattern
**Learning:** Never use `className="hidden"` on file inputs as it breaks keyboard navigation.
**Action:** Use `sr-only` on the input and `focus-within` on parent containers to ensure they remain in the accessibility tree and provide visual focus rings.

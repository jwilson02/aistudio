## 2024-04-16 - File Input Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation. The project uses `sr-only` for visually hidden inputs and `focus-within` on parent containers to ensure they remain in the accessibility tree and provide visual focus rings.
**Action:** Always use `sr-only` and `focus-within` on the parent instead of `hidden` for file inputs to maintain accessibility.

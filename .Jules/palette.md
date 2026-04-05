## 2025-04-05 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation. Using `sr-only` instead keeps them focusable, but requires `focus-within` styles on the parent container to provide a visible focus ring.
**Action:** Use `sr-only` on visually hidden inputs and apply `focus-within` to their visible parent containers to ensure keyboard accessibility.

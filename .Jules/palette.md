## 2024-05-26 - File Input Keyboard Navigation
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because it removes the element from the tab order.
**Action:** Replace `className="hidden"` with `sr-only` and use `focus-within` on parent containers to ensure keyboard accessibility while maintaining visual design.

## 2024-05-13 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because the browser removes hidden elements from the focus order.
**Action:** Always use `sr-only` instead of `hidden` for file inputs, and pair it with `focus-within` styles on the parent label to ensure visible focus states during keyboard navigation.

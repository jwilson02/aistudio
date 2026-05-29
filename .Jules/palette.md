## 2026-05-29 - Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs completely breaks keyboard navigation as the element is removed from the accessibility tree and tab order.
**Action:** Always replace `hidden` with `sr-only` on the input, and add `focus-within` styling (like `focus-within:ring-2`) on the parent container to ensure visible focus indicators and full keyboard accessibility.

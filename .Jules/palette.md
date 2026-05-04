## 2026-05-04 - Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Replace `className="hidden"` with `sr-only` and add `focus-within` styles to the parent container to ensure keyboard accessibility while maintaining visual design.

## 2024-05-23 - Avoid hidden class on file inputs
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because it removes the element from the accessibility tree.
**Action:** Always use `sr-only` for visually hidden file inputs and apply `focus-within` classes to the parent container to ensure keyboard accessibility and visual focus feedback.

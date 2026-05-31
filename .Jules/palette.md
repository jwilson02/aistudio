## 2023-10-25 - Fix keyboard navigation for file inputs
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because the element is entirely removed from the accessibility tree and cannot receive focus.
**Action:** Replace `hidden` with `sr-only` to keep it focusable, and use `focus-within` on the parent wrapper container to provide visible focus indication.

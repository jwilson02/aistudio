## 2024-05-18 - [Replacing hidden class on file inputs for better accessibility]
**Learning:** Using `className="hidden"` on a file input completely removes it from keyboard navigation focus, breaking accessibility. Using `sr-only` instead, along with `focus-within` on the parent container, allows keyboard navigation while keeping it visually hidden.
**Action:** Always replace `hidden` with `sr-only` on file inputs, and ensure the parent container has `focus-within` styling for a visible focus indicator.

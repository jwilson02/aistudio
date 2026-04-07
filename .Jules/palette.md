## 2024-04-07 - File input accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard accessibility. Using `sr-only` keeps it in the accessibility tree, and using `focus-within` on the parent label provides visual focus.
**Action:** Always use `sr-only` instead of `hidden` for visually hidden file inputs, and ensure parent containers show focus rings via `focus-within`.

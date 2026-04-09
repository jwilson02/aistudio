## 2024-02-28 - File Input Focus and A11y
**Learning:** Using `className="hidden"` on file inputs removes them from the accessibility tree, breaking keyboard navigation. Using `sr-only` keeps them focusable, but requires `focus-within` on the parent to show a visual focus ring.
**Action:** Always use `sr-only` for visually hidden file inputs and apply `focus-within` styles to their visible parent container to maintain accessibility and visual focus states.

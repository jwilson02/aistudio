## 2024-05-24 - File Input Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation. Using `sr-only` keeps them in the accessibility tree, while adding `focus-within` on the parent label provides visual focus rings.
**Action:** Always use `sr-only` instead of `hidden` for file inputs and apply `focus-within` styling to their visible parent container to maintain keyboard accessibility.

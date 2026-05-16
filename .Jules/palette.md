## 2024-05-16 - Make custom file inputs keyboard accessible
**Learning:** Using `className="hidden"` on an `<input type="file">` entirely removes it from the tab order, breaking keyboard navigation for file uploads.
**Action:** Always use `sr-only` instead of `hidden` for file inputs, and apply `focus-within` styles to their visible parent container (like the label) so keyboard users get proper focus indicators.

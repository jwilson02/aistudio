## 2025-04-15 - Fixed File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation. Using Tailwind's `sr-only` keeps it screen-reader friendly and focusable.
**Action:** Always use `sr-only` instead of `hidden` for inputs that need to remain keyboard accessible, and ensure parent containers use `focus-within` to display focus rings when the hidden child element receives focus.

## 2024-05-15 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation. The app uses visually hidden inputs but relies on the parent element for styling.
**Action:** Always use `sr-only` instead of `hidden` for file inputs and apply `focus-within` to the parent container to provide visual focus rings for keyboard users.

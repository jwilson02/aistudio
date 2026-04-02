## 2024-05-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, making keyboard navigation impossible.
**Action:** Use `sr-only` to visually hide the input while keeping it focusable, and apply `focus-within` styles to the parent container to provide a visual focus ring.

## 2024-04-06 - Keyboard Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Use `sr-only` to visually hide the input while keeping it accessible, and use `focus-within` on the parent container to show a visible focus ring when the input receives keyboard focus.

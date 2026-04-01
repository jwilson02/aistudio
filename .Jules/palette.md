## 2024-05-28 - Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Use Tailwind's `sr-only` to visually hide the input while keeping it focusable, and apply `focus-within` classes to its parent container to display a visible focus ring.

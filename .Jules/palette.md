## 2024-05-24 - Hidden File Input Accessibility
**Learning:** Using `className="hidden"` completely removes the file input from the accessibility tree, breaking keyboard navigation.
**Action:** Use `sr-only` to visually hide file inputs and add `focus-within` to parent containers for visual focus rings.

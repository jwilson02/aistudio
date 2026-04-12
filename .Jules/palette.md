## 2024-04-12 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Use Tailwind's `sr-only` on the input and `focus-within` classes on the parent container (e.g., `<label>`) to provide accessible keyboard focus rings.

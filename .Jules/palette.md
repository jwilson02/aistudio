## 2024-04-14 - File Input Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation.
**Action:** Use Tailwind's `sr-only` class to hide the input visually while keeping it in the accessibility tree, and use `focus-within` on the parent container to show focus states.

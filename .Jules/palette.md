## 2024-05-23 - Visually Hidden File Inputs for Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because it removes the element from the accessibility tree.
**Action:** Use Tailwind's `sr-only` class to hide the input visually while keeping it focusable. Apply `focus-within` classes to the parent container (e.g. the `<label>`) to provide a visual focus ring.

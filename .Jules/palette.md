## 2024-05-15 - [Keyboard Navigable File Input]
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation. Tailwind's `sr-only` class keeps it accessible.
**Action:** Use `sr-only` on the input and `focus-within` styling on the parent container for accessible file upload components.

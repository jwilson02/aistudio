## 2024-05-24 - File Input Accessibility Pattern
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, making keyboard navigation and screen reader focus impossible.
**Action:** Always use Tailwind's `sr-only` class to visually hide the file input while retaining focusability. Add `focus-within` styles (e.g., `focus-within:ring-2`) to the parent wrapping container (like a `<label>`) so sighted keyboard users get a clear visual focus ring when they tab to the hidden input.

## 2024-03-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on an `<input type="file">` removes it from the accessibility tree, completely breaking keyboard navigation and focus.
**Action:** Always use Tailwind's `sr-only` class on the file input, and add `focus-within` styling (e.g., `focus-within:ring-2 focus-within:ring-cyan-500`) to the parent label container to ensure keyboard users receive a visible focus ring.

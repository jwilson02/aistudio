## 2024-05-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely breaks keyboard navigation because it removes the element from the accessibility tree.
**Action:** Always use Tailwind's `sr-only` for visually hidden file inputs, and apply `focus-within` utility classes (e.g., `focus-within:ring-2`) to their parent containers to provide clear visual focus rings for keyboard users.

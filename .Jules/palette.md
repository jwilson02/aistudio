## 2025-02-24 - File Input Accessibility
**Learning:** Never use `className="hidden"` for file inputs because it removes them from the accessibility tree and breaks keyboard navigation. The `sr-only` class should be used to visually hide the input while keeping it accessible.
**Action:** Use `sr-only` on the hidden `<input type="file">` and apply `focus-within` styles (e.g. `focus-within:ring-2`) to its parent container (like a `<label>`) so that keyboard users see a clear visual focus indicator when tabbing into the upload zone.

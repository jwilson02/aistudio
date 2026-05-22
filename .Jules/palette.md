## 2025-03-08 - Keyboard Accessibility for File Uploaders
**Learning:** Using `className="hidden"` on `<input type="file">` removes it from the accessibility tree, making it impossible to navigate to via keyboard, breaking accessibility for custom drag-and-drop file uploaders.
**Action:** Always use `className="sr-only"` for custom file inputs to maintain keyboard focusability, and use `focus-within:ring-*` classes on the visible parent wrapper (usually a `<label>`) to provide clear visual focus indicators for keyboard users.

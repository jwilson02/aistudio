## 2026-05-17 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on `<input type="file">` completely removes it from the accessibility tree, breaking keyboard navigation (Tab targeting).
**Action:** Always use `sr-only` to hide the file input visually while keeping it focusable, and apply `focus-within` styling to its visible parent container (like a stylized `<label>`) to provide clear visual focus indicators for keyboard users.

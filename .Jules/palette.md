## 2024-03-20 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on `<input type="file">` completely breaks keyboard navigation by removing it from the focus order, preventing keyboard-only users from uploading files.
**Action:** Always replace `hidden` with `sr-only` on styled file inputs, and use `focus-within` classes on the visible parent container to provide a clear visual focus indicator.

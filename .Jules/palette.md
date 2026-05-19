## 2024-05-24 - Hidden File Inputs Break Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the tab order, making it impossible for keyboard-only users to access the upload functionality.
**Action:** Always use `className="sr-only"` for file inputs to preserve keyboard accessibility, and apply `focus-within` styles to the parent `<label>` container to provide a clear visual focus indicator.

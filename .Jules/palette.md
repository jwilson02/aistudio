## 2024-05-28 - Hidden File Inputs Break Keyboard Accessibility
**Learning:** Using `className="hidden"` (which applies `display: none`) on file inputs removes them entirely from the document's tab order, making the critical file upload feature inaccessible to keyboard users.
**Action:** Always use `sr-only` to visually hide the file input while keeping it focusable, and apply `focus-within` styling to its parent `<label>` container to provide a clear visual indicator when the hidden input receives focus.


## 2024-05-15 - Preserve Keyboard Focus for Custom File Uploaders
**Learning:** Using `hidden` on an `input[type="file"]` inside a custom label completely removes it from the keyboard tab sequence, making the uploader inaccessible to keyboard-only users.
**Action:** Instead of `hidden`, use `className="sr-only"` on the input to keep it focusable but visually hidden, and use `focus-within:ring-2 focus-within:...` on the parent `<label>` to visually indicate to the user when the hidden input has keyboard focus.

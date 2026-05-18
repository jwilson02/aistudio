## 2024-05-18 - Improve Keyboard Accessibility for File Uploads
**Learning:** Using `className="hidden"` on `<input type="file">` elements breaks keyboard navigation entirely, as the element is removed from the accessibility tree and cannot receive focus.
**Action:** Replace `hidden` with `sr-only` to keep the input in the accessibility tree, and use `focus-within` utility classes on its parent container to display a visible focus ring when the input is focused via keyboard.

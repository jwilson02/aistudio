## 2023-10-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on `<input type="file">` elements breaks keyboard accessibility because hidden elements cannot receive focus.
**Action:** Replace `hidden` with `sr-only` to visually hide the input while keeping it focusable, and apply `:focus-within` styles to its parent container (like a custom dropzone `<label>`) to provide a clear visual indicator when the input receives keyboard focus.

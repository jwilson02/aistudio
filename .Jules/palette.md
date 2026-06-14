## 2024-06-14 - File Upload Keyboard Accessibility
**Learning:** Using Tailwind's `hidden` class on `<input type="file">` elements breaks keyboard navigation because the element cannot receive focus.
**Action:** Always use `sr-only` to visually hide the input while keeping it focusable, and apply `focus-within:ring-2` to the parent `<label>` wrapper so keyboard focus is clearly visible.

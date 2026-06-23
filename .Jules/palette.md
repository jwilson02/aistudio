## 2024-06-23 - Custom File Dropzone Accessibility
**Learning:** Using `display: none` or the Tailwind `hidden` class on `<input type="file">` inside a custom dropzone completely removes it from the accessibility tree, breaking keyboard focus.
**Action:** Always use `sr-only` to visually hide the input while keeping it focusable, and apply `focus-within` styling to the parent `<label>` to show visible focus state when the user tabs to the hidden input.

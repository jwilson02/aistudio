## 2024-06-12 - Accessible File Dropzones
**Learning:** Using `display: none` (like Tailwind's `hidden` class) on an `<input type="file">` inside a custom dropzone entirely removes it from the accessibility tree, making it unreachable for keyboard and screen reader users.
**Action:** Always visually hide the input using `sr-only` instead, and apply `focus-within` styling (like `focus-within:ring-2`) to its parent container (usually a `<label>`) so keyboard focus remains visible and intuitive.

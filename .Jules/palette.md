## 2024-03-13 - Focus indicators for hidden file inputs
**Learning:** Using `hidden` on an `<input type="file">` within a label drag-and-drop zone completely removes it from the accessibility tree and tab order.
**Action:** Use Tailwind's `sr-only` class to visually hide the input while keeping it focusable via keyboard (`Tab`), and apply `focus-within:ring-2 focus-within:ring-cyan-500` to the parent container so users can visually see the focus state.

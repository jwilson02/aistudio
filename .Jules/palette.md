## 2024-04-29 - File Input Accessibility
**Learning:** Using `display: none` (like Tailwind's `hidden` class) on file inputs removes them from the document flow and accessibility tree, making them completely inaccessible to keyboard and screen reader users.
**Action:** Always use `.sr-only` to visually hide file inputs while keeping them accessible, and pair with `.focus-within` on the parent container to display visible keyboard focus states.

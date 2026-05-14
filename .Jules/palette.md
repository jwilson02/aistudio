## 2024-05-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the document flow and tab order, breaking keyboard accessibility for custom upload zones.
**Action:** Replace `hidden` with `sr-only` on the file input and use `focus-within` on the parent label to provide visible focus indicators for keyboard users.

## 2025-03-09 - Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs completely removes them from the tab order, breaking keyboard navigation for core features like image uploading.
**Action:** Replace `hidden` with `sr-only` on the input, and add `focus-within` utility classes to the parent container to visually indicate focus.

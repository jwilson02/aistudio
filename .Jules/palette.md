## 2024-05-24 - Accessible File Upload Dropzone
**Learning:** Using `hidden` on file inputs removes them from the tab order, completely breaking keyboard accessibility for custom dropzones.
**Action:** Always use `sr-only` to visually hide the input and apply `focus-within` classes (e.g., `focus-within:ring-2`) to the parent label wrapper to ensure keyboard focus remains visible.

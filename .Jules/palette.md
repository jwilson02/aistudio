## 2025-02-28 - File Input Keyboard Accessibility Pattern
**Learning:** Using Tailwind's `hidden` class on file inputs inside labels completely removes them from the tab order, breaking keyboard navigation for file uploads.
**Action:** Always use `sr-only` for file inputs and apply `focus-within:ring-2` (along with offset classes) to the parent container to ensure the dropzone/label shows a clear focus ring when the invisible input receives keyboard focus.

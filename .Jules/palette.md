## 2024-06-05 - Keyboard Accessibility for File Uploads
**Learning:** Hiding file inputs with `display: none` (`hidden` in Tailwind) removes them from the tab order, completely breaking keyboard accessibility for file uploads.
**Action:** Always use visually hidden utilities (`sr-only`) for file inputs and apply `focus-within` styles to the parent wrapper so keyboard users receive visual focus feedback when navigating to the dropzone.

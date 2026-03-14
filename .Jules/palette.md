## 2024-05-18 - Keyboard Accessibility for Custom File Uploads
**Learning:** Using `display: none` (`hidden`) on native file inputs used within custom dropzone labels prevents them from receiving keyboard focus, making the dropzone inaccessible via keyboard navigation.
**Action:** Use `sr-only` instead of `hidden` on the input element to keep it in the document flow and tab order. Apply `focus-within` styles (e.g., `focus-within:ring-2`) to the parent label so that a visible focus ring appears around the dropzone when the visually hidden input receives keyboard focus.

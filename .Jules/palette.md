## 2024-05-24 - File Input Accessibility
**Learning:** Using `hidden` (display: none) on file inputs completely removes them from the accessibility tree and keyboard navigation flow, which is a common anti-pattern in custom file uploaders.
**Action:** Always use `.sr-only` instead of `.hidden` for custom styled file inputs, and ensure the parent container (like a `<label>`) uses `focus-within` styles to provide a visible focus ring for keyboard users.

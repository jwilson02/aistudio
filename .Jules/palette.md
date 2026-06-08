## 2026-06-08 - Accessible File Upload Dropzones
**Learning:** For custom file upload dropzones, using Tailwind's `hidden` or CSS `display: none` on the input element completely removes it from the accessibility tree and prevents keyboard navigation.
**Action:** Always use `sr-only` to visually hide the file input while keeping it keyboard focusable. Add `focus-within` styling to the parent label to provide a clear, visible focus indicator.

## 2024-03-24 - File Upload Dropzone Accessibility
**Learning:** Using Tailwind's `hidden` (display: none) on a file input inside a custom dropzone label removes it from the document flow, making it impossible for keyboard users to tab to it.
**Action:** Always use `sr-only` on the file input to keep it focusable, and apply `focus-within` styling to the parent label to provide a visible focus indicator for keyboard users.

## 2025-02-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs completely removes them from the document flow, breaking keyboard navigation.
**Action:** Replace `hidden` with `sr-only` so the input remains focusable for keyboard/screen-reader users, and use `focus-within` on the parent container to provide clear visual focus indicators.

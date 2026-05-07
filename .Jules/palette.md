## 2026-05-07 - Hidden File Inputs Break Keyboard Navigation
**Learning:** Using `className="hidden"` on file inputs removes them from the accessibility tree and tab order, breaking keyboard navigation for file uploads.
**Action:** Replace `hidden` with `sr-only` on the input, and use `focus-within` styles on the parent container (e.g., `focus-within:ring-2`) to provide a visual focus indicator for keyboard users.

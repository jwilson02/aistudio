## 2026-05-24 - Keyboard Accessibility for File Inputs
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation.
**Action:** Replace `hidden` with `sr-only` and use `focus-within` on parent containers to ensure the file input is focusable and the focus state is visible.

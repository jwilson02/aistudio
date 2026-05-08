## 2025-05-08 - File input keyboard accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation (tabbing and Enter/Space to open file dialog).
**Action:** Replace `hidden` with `sr-only` to keep it accessible to screen readers and keyboard users while visually hiding it. Add `focus-within:ring-2 focus-within:ring-cyan-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-900` to the parent container to show visible focus.

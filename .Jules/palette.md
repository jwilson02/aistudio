## 2026-06-24 - Accessible File Dropzones
**Learning:** Using `display: none` or Tailwind's `hidden` on a `<input type="file">` removes it completely from the document flow, breaking keyboard accessibility and tab sequence.
**Action:** Always visually hide file inputs using `sr-only` and apply `focus-within` styling (e.g., `focus-within:ring-2 focus-within:ring-cyan-500 focus-within:border-cyan-500`) to the parent `<label>` wrapper so that keyboard focus remains visible and active.

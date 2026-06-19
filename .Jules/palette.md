## 2026-06-19 - Accessible Dropzone Focus
**Learning:** Using `display: none` (Tailwind `hidden`) on file inputs inside dropzones breaks keyboard accessibility because the input cannot receive focus.
**Action:** Always use `sr-only` to visually hide the file input, and apply `focus-within:ring-2 focus-within:ring-cyan-500` to the parent `<label>` wrapper so keyboard focus remains visible to users tabbing through the interface.

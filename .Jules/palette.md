## 2026-06-16 - Accessible File Upload Dropzones
**Learning:** In this application's components, using Tailwind's `hidden` class or `display: none` on file inputs within dropzones completely removes them from the accessibility tree, making keyboard navigation impossible.
**Action:** For accessible dropzones, always visually hide the `<input type="file">` using the `sr-only` class instead of `hidden`, and apply `focus-within:ring-2` (or similar) focus state styling to its parent `<label>` wrapper so that keyboard focus remains visible when navigating via Tab.

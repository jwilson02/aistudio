## 2024-03-01 - Accessible Custom File Upload Zones
**Learning:** Using `className="hidden"` on file inputs within custom drag-and-drop zones breaks keyboard accessibility (tabbing).
**Action:** Use `sr-only` instead of `hidden` for the hidden input, and use `focus-within:ring-*` classes on the parent `<label>` container to provide visible focus rings when the file input receives keyboard focus. This pattern is critical for custom file upload zones to be accessible.

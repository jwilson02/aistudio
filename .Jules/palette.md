## 2023-10-25 - Accessible File Upload Dropzones
**Learning:** Tailwind's `hidden` class uses `display: none`, which removes file inputs from the accessibility tree and prevents them from receiving keyboard focus. This breaks tab navigation for custom dropzones.
**Action:** Always hide file inputs with `sr-only` and apply `focus-within` styles to the parent `<label>` to ensure keyboard accessibility.

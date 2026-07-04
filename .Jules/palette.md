## 2026-07-04 - Accessible File Upload Dropzones
**Learning:** The custom file upload dropzone was completely inaccessible to keyboard users because the `hidden` class (`display: none`) removed the `<input type="file">` from the document's tab order.
**Action:** Always use `sr-only` to visually hide file inputs while keeping them focusable, and use `focus-within` on the parent container to show the focus state.

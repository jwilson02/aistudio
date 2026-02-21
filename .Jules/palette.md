## 2025-05-18 - Drag and Drop UX and Accessibility
**Learning:** Hidden file inputs are inaccessible to keyboard users. Using `sr-only` along with `focus-within` on the parent label is a robust pattern for custom file inputs. Also, `pointer-events-none` on children inside a drop zone prevents drag flickering issues.
**Action:** Always check `hidden` inputs and replace with `sr-only` if they need to be keyboard accessible. Use `pointer-events-none` for drag-drop child elements.

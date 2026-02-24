## 2025-05-23 - Visual Feedback for Drag and Drop
**Learning:** Users often hesitate when dragging files because there's no immediate visual confirmation that the drop zone is active. Standard browser behavior is insufficient.
**Action:** Always implement `onDragEnter` and `onDragLeave` handlers that toggle a distinct visual state (e.g., border color, background opacity, scale) to provide immediate, delightful feedback. Ensure `onDragLeave` checks `relatedTarget` to prevent flickering when hovering over children.

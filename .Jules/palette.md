# Palette's Journal

## 2025-02-18 - Drag and Drop Accessibility and Robustness
**Learning:** Adding visual feedback for drag-and-drop requires careful state management. `onDragLeave` fires when entering child elements, so `event.currentTarget.contains(event.relatedTarget)` is essential. Crucially, `event.relatedTarget` can be `null` (e.g., leaving the window), so a null check is mandatory to prevent crashes.
**Action:** Always wrap `contains` checks with `!event.relatedTarget || ...` in `onDragLeave` handlers. Also, ensure the file input is `sr-only` (not `hidden`) and use `focus-within` on the parent label to maintain keyboard accessibility.

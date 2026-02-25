## 2025-05-15 - Drag and Drop Flickering
**Learning:** When implementing `onDragLeave` on a container with child elements, the event fires when dragging over a child, causing state flickering.
**Action:** Use `event.currentTarget.contains(event.relatedTarget)` in the handler to ignore events triggered by children.

## 2025-05-15 - Input Accessibility
**Learning:** Using `hidden` (display: none) on file inputs makes them inaccessible to keyboard navigation.
**Action:** Use `sr-only` (visually hidden) on the input and apply `focus-within` styles to the parent container to ensure keyboard accessibility.

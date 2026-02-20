## 2025-05-23 - Accessible Drag & Drop Uploader
**Learning:** File inputs hidden with `display: none` (`hidden` class) are removed from the accessibility tree, making them unreachable via keyboard. Using `sr-only` keeps them accessible. To show focus state, apply `focus-within` styles to the parent label container. Also, prevent drag flicker by checking `event.relatedTarget` in `onDragLeave` and using `pointer-events-none` on children.
**Action:** Always implement drag-and-drop zones with `sr-only` inputs and `focus-within` parent styling for full keyboard accessibility.

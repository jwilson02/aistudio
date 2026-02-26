# Palette's UX Journal

This journal documents CRITICAL learnings about UX and accessibility in this project.
Only add entries for:
- Accessibility issue patterns specific to this app's components
- UX enhancements that were surprisingly well/poorly received
- Rejected UX changes with important design constraints
- Surprising user behavior patterns
- Reusable UX patterns for this design system

## 2024-05-23 - [Initial Setup]
**Learning:** This project uses Tailwind via CDN, which affects how we implement some accessibility features like `sr-only` and `focus-within`.
**Action:** When implementing hidden inputs, ensure `sr-only` is available or manually style, and verify focus states using `focus-within` on parent containers.

## 2024-05-23 - [Drag and Drop Interaction]
**Learning:** `onDragLeave` events can fire with `relatedTarget` as `null` (e.g., when dragging out of the browser window).
**Action:** Always check `if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))` before clearing drag state to avoid crashes.

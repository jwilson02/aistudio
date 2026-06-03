## 2024-06-03 - Hidden File Inputs Break Keyboard Accessibility
**Learning:** In this app's custom drag-and-drop components, native file inputs are styled with `className="hidden"` (display: none). This completely removes them from the keyboard tab order, breaking accessibility for the primary interaction.
**Action:** Always use `className="sr-only"` for visually hidden inputs to maintain tab-ability, and style the parent wrapper using `focus-within` to display focus indicators.

## 2024-05-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because it removes the element from the tab order.
**Action:** Always use `className="sr-only"` on the file input and `focus-within:ring-2` styling on its parent wrapper label to ensure both keyboard focusability and visual focus indicators.

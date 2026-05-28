## 2024-05-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on `<input type="file">` elements breaks keyboard navigation because it removes them from the tab order.
**Action:** Always use `className="sr-only"` for file inputs and apply `focus-within` styles to their parent wrapper to ensure they remain accessible via keyboard while visually hidden.

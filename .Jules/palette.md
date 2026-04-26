## 2023-10-24 - File Input Keyboard Accessibility
**Learning:** Using `className="hidden"` on file inputs inside custom drag-and-drop wrappers breaks keyboard navigation and removes them from the accessibility tree.
**Action:** Use `sr-only` on the file input to keep it focusable, and apply `focus-within` styling to the parent container to show visible focus rings.

## 2025-05-20 - Keyboard Accessibility for File Inputs
**Learning:** Using `className="hidden"` on file inputs completely removes them from the tab order, breaking keyboard accessibility. Wrapping them in a `<label>` doesn't automatically make the input keyboard focusable if it's hidden.
**Action:** Always use `className="sr-only"` for file inputs instead of `hidden`, and apply `focus-within:ring-*` styles on the parent container (like a `<label>`) so that when the screen-reader-only input receives focus, the user gets visual feedback on the custom styled wrapper.

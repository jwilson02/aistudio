## 2024-05-18 - Improve Keyboard Accessibility on Custom File Inputs
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation because it removes the element from the accessibility tree.
**Action:** Use `className="sr-only"` on the input to keep it focusable, and apply `focus-within:ring-2` (and related focus ring styles) to the parent `<label>` container to provide a visible focus ring when the screen reader or keyboard user tabs to the visually hidden input.

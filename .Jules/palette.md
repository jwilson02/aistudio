## 2025-03-02 - Hidden Inputs
**Learning:** Using `hidden` on a file input completely removes it from the accessibility tree, making it impossible to focus via keyboard.
**Action:** Always use `sr-only` instead of `hidden` for file inputs so they remain keyboard focusable, and use `focus-within` on the wrapper element to show focus visually.

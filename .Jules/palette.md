## 2024-04-08 - Accessible File Upload Focus
**Learning:** The `hidden` class on file inputs completely removes them from the accessibility tree, breaking keyboard navigation. Using `sr-only` keeps them accessible. Applying `focus-within` to the parent label provides a clear visual focus indicator when the invisible input receives focus.
**Action:** Always use `sr-only` instead of `hidden` for visually hidden interactive elements like file inputs, and combine with `focus-within` on the visible parent container to ensure keyboard users receive visual feedback.

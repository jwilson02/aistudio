## 2024-03-31 - Accessible Drag-and-Drop File Inputs
**Learning:** Using `className="hidden"` on file inputs breaks keyboard navigation. The project pattern uses `sr-only` for visually hidden inputs and `focus-within` on parent containers to ensure they remain in the accessibility tree and provide visual focus rings.
**Action:** Always use `sr-only` instead of `hidden` for interactive elements that need to be visually hidden but keyboard-accessible, and apply `focus-within` styles to their visible parent container to indicate focus state.

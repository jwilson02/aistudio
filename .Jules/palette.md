## 2026-07-05 - Dropzone Keyboard Accessibility
**Learning:** Using Tailwind's `hidden` class on `<input type="file">` elements within custom dropzone wrappers breaks keyboard accessibility by removing the input from the tab order.
**Action:** Always use `sr-only` on the hidden input and apply `focus-within` styles to the parent `<label>` to maintain keyboard accessibility and visual focus indicators.

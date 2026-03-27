## 2024-05-24 - File Upload Accessibility
**Learning:** Using `display: hidden` on file inputs breaks keyboard navigation. The input must remain in the accessibility tree to be focusable via Tab.
**Action:** Use Tailwind's `sr-only` class to visually hide the input while keeping it focusable, and apply `focus-within` styles to the parent container to provide a visible focus ring when the hidden input receives focus.

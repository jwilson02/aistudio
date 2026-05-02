## 2024-05-24 - Accessible Icon-Only Buttons
**Learning:** Found an accessibility issue where an icon-only download button in the 3D model result display lacked an aria-label and visible keyboard focus styles, making it invisible to screen readers and difficult to navigate via keyboard.
**Action:** Always add an `aria-label` and `focus-visible:ring-2` to icon-only buttons to ensure they are accessible.

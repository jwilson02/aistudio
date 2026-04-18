## 2024-05-24 - Accessible File Inputs
**Learning:** Using `className="hidden"` on file inputs completely removes them from the accessibility tree, breaking keyboard navigation.
**Action:** Always use `sr-only` for visually hidden file inputs and apply `focus-within` styling to their parent containers to ensure visual focus rings are displayed for keyboard users.

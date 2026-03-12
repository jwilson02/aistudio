## 2024-05-24 - Accessibility for Dynamic Loading Text
**Learning:** Applying `role='status'`, `aria-live='polite'`, and `aria-atomic='false'` specifically to the element containing dynamic text (rather than the parent container) prevents redundant screen reader announcements of static headers. Adding `aria-hidden='true'` to decorative animated icons avoids unnecessary noise.
**Action:** Use this precise combination of ARIA attributes when building loading components with dynamic, changing status messages. Ensure decorative spinner SVGs always have `aria-hidden='true'`.

## 2024-05-18 - Accessibility for Dynamic Loading Text
**Learning:** When using dynamic loading text that changes over time (like a sequence of status messages), applying `role="status"`, `aria-live="polite"`, and `aria-atomic="false"` directly to the text container ensures screen readers announce the changing progress messages without redundantly reading static headers nearby.
**Action:** Always apply these attributes to the specific element containing dynamic text in loading screens, and remember to hide decorative animations/icons with `aria-hidden="true"`.

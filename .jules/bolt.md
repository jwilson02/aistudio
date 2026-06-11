## 2026-06-11 - React 19 Strict Mode Object URL Revocation
**Learning:** When using `URL.createObjectURL` for image previews in React 19 Strict Mode, doing it synchronously in event handlers causes premature revocation due to double-invocation.
**Action:** Always generate and revoke object URLs symmetrically within a `useEffect` hook that depends on the `imageFile` state to handle Strict Mode safely and prevent memory leaks.

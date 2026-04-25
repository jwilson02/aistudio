## 2024-05-24 - React 18 Strict Mode and URL.createObjectURL
**Learning:** Creating object URLs in event handlers in React 18 Strict Mode can lead to premature revocation bugs.
**Action:** Always create object URLs inside a `useEffect` hook dependent on the file object and return `URL.revokeObjectURL` from the same hook.

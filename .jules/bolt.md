## 2024-05-14 - Object URL lifecycle in React 18
**Learning:** When using `URL.createObjectURL` for component previews in React 18 with Strict Mode, creating the URL in event handlers causes premature revocation bugs.
**Action:** Always create the URL inside a `useEffect` hook dependent on the file object and return the `URL.revokeObjectURL` cleanup from that same hook.

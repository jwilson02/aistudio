## 2024-05-24 - React 18 Strict Mode & ObjectURLs
**Learning:** When using `URL.createObjectURL` for component previews, creating the URL inside an event handler (like an `onChange` or `onDrop` handler) and returning the cleanup function elsewhere can lead to premature revocation bugs due to React 18's Strict Mode (which double-invokes effects).
**Action:** Always create the URL inside a `useEffect` hook dependent on the file object, and return the `URL.revokeObjectURL` cleanup from that same hook.

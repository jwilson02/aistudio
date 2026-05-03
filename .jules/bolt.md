## 2026-05-03 - React 18 Strict Mode and URL.createObjectURL
**Learning:** Using `URL.createObjectURL` in event handlers like `handleDrop` or `handleFileChange` without a proper `useEffect` can lead to premature revocation or memory leaks in React 18 Strict Mode, because effects run twice.
**Action:** Create object URLs inside a `useEffect` hook that explicitly depends on the file object, and return the `URL.revokeObjectURL` cleanup from that same hook.

## 2024-05-24 - React 18 Strict Mode objectURL revocation bug
**Learning:** When using `URL.createObjectURL` for image previews, creating the URL in event handlers (like onChange/onDrop) and attempting to clean it up via component unmount can lead to premature revocation bugs in React 18 Strict Mode.
**Action:** Always create `URL.createObjectURL` inside a `useEffect` hook that depends on the File object, and return the `URL.revokeObjectURL` cleanup function from that same hook.

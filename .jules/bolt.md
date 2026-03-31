## 2024-05-24 - React 18 Strict Mode and URL.createObjectURL
**Learning:** Creating `URL.createObjectURL` directly inside event handlers and managing its lifecycle there can lead to premature revocation bugs in React 18 Strict Mode due to its behavior of running effect setups/cleanups multiple times.
**Action:** Always create `URL.createObjectURL` inside a `useEffect` hook that depends on the file object, and return `URL.revokeObjectURL` as the cleanup function from that same hook to guarantee safe lifecycle management.

## 2024-04-07 - Optimize image preview URL generation
**Learning:** React 18 Strict Mode double-invokes effects, which can cause premature object URL revocation if `URL.createObjectURL` is called inside an event handler and revoked during component unmount/cleanup.
**Action:** Always create and revoke object URLs inside the same `useEffect` hook that depends on the `File` object to ensure the lifecycle matches the component and avoids Strict Mode bugs.

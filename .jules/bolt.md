## 2024-05-24 - Efficient Image Previews
**Learning:** Using `FileReader.readAsDataURL` for large image previews causes UI lag because it blocks the main thread to compute base64. React 18 strict mode prematurely revokes URLs if `URL.createObjectURL` is called directly in an event handler and cleanup is in `useEffect`'s return function.
**Action:** Always create and revoke object URLs within the same `useEffect` hook, using the file object as a dependency.

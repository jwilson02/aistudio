## 2025-04-14 - URL.createObjectURL Memory Optimization
**Learning:** Using `FileReader.readAsDataURL` blocks the main thread and uses significant memory when rendering local image previews in React. `URL.createObjectURL` is much faster but requires careful cleanup using `useEffect` with dependency tracking to prevent premature revocation bugs in React 18 Strict Mode.
**Action:** Always use `URL.createObjectURL` inside a `useEffect` hook that explicitly cleans up the URL using `URL.revokeObjectURL` in the return function to handle local file previews safely and efficiently.

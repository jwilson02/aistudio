## 2026-05-25 - Optimize Image Preview Generation
**Learning:** `FileReader.readAsDataURL` on large images is computationally expensive and blocks the main thread because it converts the entire file into a base64 string.
**Action:** Always prefer `URL.createObjectURL(file)` over `FileReader` for generating local image previews in React applications to ensure instantaneous, memory-efficient rendering without main thread blocking. Remember to explicitly clean up the object URL via `URL.revokeObjectURL` in a `useEffect` cleanup function to prevent memory leaks.

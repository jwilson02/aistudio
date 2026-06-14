## 2024-06-14 - Optimize Image Preview with URL.createObjectURL
**Learning:** `FileReader.readAsDataURL` blocks the main thread and uses significant memory when previewing large images, which can be avoided using `URL.createObjectURL`. Memory leaks must be prevented by using `URL.revokeObjectURL` within a `useEffect` cleanup function.
**Action:** Always prefer `URL.createObjectURL` over `FileReader` for temporary local image previews to improve UI responsiveness and reduce memory overhead, taking care to manage object lifecycle properly.

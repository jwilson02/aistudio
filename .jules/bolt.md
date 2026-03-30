## 2024-05-18 - Avoid FileReader.readAsDataURL for Local Image Previews
**Learning:** Using `FileReader.readAsDataURL` blocks the main thread with base64 encoding and uses more memory than necessary, especially for high-resolution images uploaded by users.
**Action:** Always prefer `URL.createObjectURL` inside a `useEffect` hook for rendering local image previews from a `File` object. Remember to clean up with `URL.revokeObjectURL` in the effect's cleanup function to prevent memory leaks and avoid React 18 Strict Mode premature revocation bugs.

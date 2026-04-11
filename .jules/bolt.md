## 2025-03-08 - Avoid FileReader.readAsDataURL for synchronous local image previews
**Learning:** Using `FileReader.readAsDataURL(file)` to generate previews synchronously encodes the entire file into a base64 string, which blocks the main JS thread and uses excessive memory, particularly for large image uploads.
**Action:** Always prefer `URL.createObjectURL(file)` within a `useEffect` hook for local file previews, as it immediately generates a cheap reference URL. Ensure `URL.revokeObjectURL` is called in the cleanup function.

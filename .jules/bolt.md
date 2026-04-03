## 2025-03-01 - Use createObjectURL for Image Previews
**Learning:** Using `FileReader.readAsDataURL` for UI image previews causes unnecessary memory allocation and main thread blocking as it encodes the entire file to a base64 string.
**Action:** Use `URL.createObjectURL` inside a `useEffect` hook (returning `URL.revokeObjectURL` for cleanup) to create a cheap, non-blocking reference to the local file for previews.

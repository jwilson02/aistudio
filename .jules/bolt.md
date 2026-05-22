## 2025-03-09 - URL.createObjectURL is faster than FileReader for Image Previews
**Learning:** `FileReader.readAsDataURL` blocks the main thread because it has to read the entire file and convert it into a base64 string, causing sluggish preview generation for large images.
**Action:** Use `URL.createObjectURL(file)` when generating local image previews since it runs instantaneously without converting the file's data. Remember to clean up using `URL.revokeObjectURL` inside a `useEffect` hook.

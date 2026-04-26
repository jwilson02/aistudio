
## 2024-04-26 - Instant Image Previews using ObjectURLs
**Learning:** `FileReader.readAsDataURL` can significantly block the main UI thread and spike memory usage for large image files, as it decodes the entire file into memory as a Base64 string.
**Action:** Always prefer `URL.createObjectURL(file)` when generating local image previews in browser-side applications. Tie its invocation to a `useEffect` and remember to return `URL.revokeObjectURL(url)` as a cleanup function to prevent memory leaks.

## 2025-03-05 - Optimize Image Preview
**Learning:** Using `FileReader` to generate base64 data URIs for client-side image previews is a performance bottleneck, especially for large images, as it blocks the main thread and uses significant memory.
**Action:** Use `URL.createObjectURL()` within a `useEffect` hook to generate lightweight preview URLs and ensure `URL.revokeObjectURL()` is called in the cleanup function to prevent memory leaks and handle React Strict Mode correctly.

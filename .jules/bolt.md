## 2024-05-17 - Fast Image Previews
**Learning:** `FileReader.readAsDataURL` blocks the main thread and consumes significant memory for large images when used for UI previews.
**Action:** Use `URL.createObjectURL(file)` instead for near-instant, lightweight image previews, and always remember to use a `useEffect` cleanup hook with `URL.revokeObjectURL` to prevent memory leaks.

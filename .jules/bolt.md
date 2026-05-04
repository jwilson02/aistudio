## 2024-05-15 - Synchronous FileReader Blocking Main Thread
**Learning:** `FileReader.readAsDataURL` on large files blocks the main React rendering thread, causing severe UI jank during image selection. Using `URL.createObjectURL` is a much faster, near-instant alternative for generating local previews since it just creates a pointer rather than converting the entire file to base64.
**Action:** Use `URL.createObjectURL` along with proper `useEffect` cleanup (`URL.revokeObjectURL`) for local image previews to keep the UI responsive.

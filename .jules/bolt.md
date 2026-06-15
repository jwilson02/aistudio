## 2024-06-15 - FileReader blocks main thread during image previews
**Learning:** Using `FileReader.readAsDataURL` blocks the main thread because base64 conversion is expensive and increases memory usage compared to purely allocating an object URL for local blob references. Also React 19 Strict Mode requires symmetric initialization and revocation of Blob URLs inside `useEffect` to avoid unexpected memory leaks or invalid previews.
**Action:** Use `URL.createObjectURL` for immediate rendering and clean up reliably via symmetric `useEffect` unmount logic.

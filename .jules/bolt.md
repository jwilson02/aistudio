## 2024-05-24 - FileReader vs URL.createObjectURL
**Learning:** Using `FileReader.readAsDataURL` to create previews blocks the main thread for large image files and increases memory pressure because it encodes the entire binary payload into a base64 string synchronously on the main thread.
**Action:** Replace `FileReader.readAsDataURL` with `URL.createObjectURL` for client-side local image previews. Clean up memory using `useEffect` with `URL.revokeObjectURL(url)`.

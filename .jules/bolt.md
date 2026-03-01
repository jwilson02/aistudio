
## 2024-05-18 - Replacing FileReader with URL.createObjectURL for synchronous previews
**Learning:** React component previews of local images using `FileReader.readAsDataURL` are asynchronous, block the main thread slightly with large base64 strings, and load the entire file into memory unnecessarily when all we need is a local preview URL.
**Action:** Use `URL.createObjectURL` instead. It creates a lightweight, synchronous reference to the local file without reading its contents into a base64 string. Note: Ensure `useEffect` is strictly used to clean up the object URL on component unmount to prevent memory leaks and UI flickering.

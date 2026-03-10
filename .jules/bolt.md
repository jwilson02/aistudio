## 2025-03-10 - Prefer URL.createObjectURL over FileReader for Image Previews
**Learning:** FileReader.readAsDataURL converts large images entirely into base64 strings in memory, causing significant main thread blocking and memory spikes, especially for high-resolution images.
**Action:** When creating local previews in React for File objects (like in an uploader), always prefer `URL.createObjectURL(file)` which creates a lightweight reference. Remember to revoke the URL in a `useEffect` cleanup.

## 2026-05-23 - Object URLs vs FileReader for Previews
**Learning:** In the `components/ImageUploader.tsx`, using `FileReader.readAsDataURL` on the main thread for creating image previews causes significant synchronous lag for large image files and consumes excess memory because it keeps a massive base64 string around.
**Action:** Always prefer `URL.createObjectURL(file)` when generating a local preview of an uploaded file. It creates a lightweight reference instantly. Be sure to use `URL.revokeObjectURL` in a `useEffect` cleanup to avoid memory leaks.

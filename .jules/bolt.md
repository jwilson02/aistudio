## 2024-05-24 - React Native Image Previews
**Learning:** `URL.createObjectURL` is significantly faster and less memory intensive than `FileReader.readAsDataURL` for generating local image previews in React because it doesn't encode the entire image file into a massive base64 string on the main thread.
**Action:** When building image uploaders, always prefer `URL.createObjectURL` and use `useEffect` to manage the lifecycle and cleanup `URL.revokeObjectURL` to prevent memory leaks.

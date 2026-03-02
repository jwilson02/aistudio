## 2024-05-24 - Optimizing Image Previews
**Learning:** Using `FileReader.readAsDataURL` to generate image previews causes main thread blocking by doing synchronous base64 encoding. While `URL.createObjectURL` is more efficient for this purpose, it can cause image flickering when manual revocation is used directly inside event handlers.
**Action:** Always prefer `URL.createObjectURL` over `FileReader.readAsDataURL` for local UI image previews to reduce memory usage and main thread blocking. Also, rely solely on `useEffect` cleanup to revoke the object URL to avoid flickering bugs.

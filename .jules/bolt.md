## 2025-03-05 - Optimize Image Preview Rendering
**Learning:** Using `FileReader.readAsDataURL` for local image previews blocks the main thread by converting the file to a large base64 string.
**Action:** Always use `URL.createObjectURL` for local image previews to create a lightweight reference to the file, and ensure to call `URL.revokeObjectURL` on cleanup to avoid memory leaks.

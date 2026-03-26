## 2025-03-05 - Image Preview Memory Optimization
**Learning:** Using `FileReader.readAsDataURL` to generate base64 strings for UI image previews blocks the main thread and uses significant memory, especially for high-resolution uploads. This creates a noticeable UI stutter when a user selects a file.
**Action:** Always prefer `URL.createObjectURL()` for creating temporary, memory-efficient preview links for local files, and manage the URL lifecycle with `useEffect` cleanup to prevent memory leaks while avoiding UI flickering.

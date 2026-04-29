## 2024-05-18 - Faster Image Previews using URL.createObjectURL
**Learning:** `FileReader.readAsDataURL` blocks the main thread when generating a preview for large images. `URL.createObjectURL` is significantly faster because it just creates a reference to the local file, avoiding base64 encoding synchronously.
**Action:** Always prefer `URL.createObjectURL` combined with cleanup (`URL.revokeObjectURL`) inside a `useEffect` for local file previews, leaving `FileReader` only for cases where the actual file content (like base64) is needed (e.g. sending to an API).

## 2024-05-15 - Optimize Image Preview Allocation
**Learning:** Using `URL.createObjectURL` for local image previews is significantly faster and more memory-efficient than reading the entire file into a base64 string using `FileReader.readAsDataURL`, avoiding main thread blocking and memory spikes.
**Action:** Always prefer `URL.createObjectURL` inside a `useEffect` with proper cleanup (`URL.revokeObjectURL`) for temporary local image previews.

## 2024-03-20 - Non-blocking Image Previews in React

**Learning:** `FileReader.readAsDataURL` reads an entire file into memory and base64 encodes it, which can block the main UI thread during React state updates, leading to a sluggish user experience when users upload larger images.
**Action:** Always prefer `URL.createObjectURL` for immediate, synchronous file previews in the browser. It creates a lightweight reference string (O(1) time). Ensure memory leaks are avoided by managing its lifecycle with a `useEffect` cleanup hook that calls `URL.revokeObjectURL`.

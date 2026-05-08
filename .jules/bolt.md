## 2024-05-18 - [Main Thread Blocking with FileReader]
**Learning:** Using FileReader.readAsDataURL for rendering local UI previews blocks the main thread and uses excessive memory, especially for large image files. URL.createObjectURL is virtually instantaneous and far more efficient for temporary previews.
**Action:** Always prefer URL.createObjectURL over FileReader for local file previews. Only use FileReader right before network transmission if base64 conversion is explicitly required.

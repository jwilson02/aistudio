## 2024-05-18 - Replacing FileReader with URL.createObjectURL for Image Previews
**Learning:** Using `FileReader.readAsDataURL` to generate image previews converts the file into a base64 string on the main thread, which can cause significant jank and block the UI for large image files.
**Action:** Always prefer `URL.createObjectURL` for local file previews in React components. Remember to manage the lifecycle carefully by calling `URL.revokeObjectURL` in the component cleanup function to avoid memory leaks.


## 2024-05-28 - Replace FileReader with URL.createObjectURL for faster image previews
**Learning:** Reading large image files directly into a base64 string on the main thread using FileReader.readAsDataURL blocks the UI and consumes significant JS heap memory, creating a noticeable delay and potential stutter for the user, especially when the image is only used for a local preview.
**Action:** Always prefer URL.createObjectURL() for local image previews. It returns a lightweight reference rather than parsing the entire file into memory. Crucially, manage the cleanup with URL.revokeObjectURL() exclusively within the useEffect hook's return function to avoid manual revocation timing issues and image flickering.

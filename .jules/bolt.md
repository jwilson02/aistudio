## 2025-04-20 - FileReader blocking
**Learning:** `FileReader.readAsDataURL` blocking on the main thread was an issue for image previews, specifically due to how `App.tsx` handles large file conversion in this application. However, we cannot remove the `FileReader` from `App.tsx` because the Gemini API strictly expects a base64 string.
**Action:** Always verify if a required API strictly needs a specific format (like base64) before attempting to replace it entirely; apply `URL.createObjectURL` strictly to visual components like `ImageUploader` instead of the root data processing loop.

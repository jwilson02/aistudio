## 2023-10-27 - Deferred Base64 Conversion
**Learning:** Converting images to base64 via `FileReader` just for UI previews causes unnecessary main thread blocking. In this architecture, the Gemini API strictly requires base64, but local previews do not.
**Action:** Use `URL.createObjectURL` for instant local rendering in child components (`ImageUploader`), and keep the expensive `FileReader` base64 conversion deferred to the parent (`App.tsx`) when the API call is actually made.

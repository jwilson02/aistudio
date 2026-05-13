## 2024-05-25 - Optimizing Image Previews
**Learning:** The Gemini API explicitly requires base64 format for image parts. However, this base64 conversion (`FileReader`) can be deferred strictly to `App.tsx` when making the API call. The `ImageUploader` component can use `URL.createObjectURL` for a fast, non-blocking local preview while passing the raw `File` object up to the parent.
**Action:** Keep heavy base64 conversions as close to the API boundary as possible. Use `URL.createObjectURL` for all immediate UI previews to avoid main thread blocking.

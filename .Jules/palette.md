## 2024-06-26 - Accessible File Upload Dropzone
**Learning:** The ImageUploader component was using the Tailwind hidden class (display: none) on the file input, making the dropzone inaccessible to keyboard navigation as the input couldn't receive focus.
**Action:** Replaced hidden with sr-only on the input and added focus-within:ring-2 focus-within:ring-cyan-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 to the parent <label> wrapper to ensure visible keyboard focus.

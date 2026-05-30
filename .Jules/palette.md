## 2026-05-30 - Keyboard Accessibility on File Uploads
**Learning:** Using `className="hidden"` on `<input type="file">` prevents keyboard navigation (tab focus) to the file uploader. Wrapping it in a label doesn't pass focus.
**Action:** Replace `className="hidden"` with Tailwind's `sr-only` class. Add `focus-within:ring-2 focus-within:ring-cyan-500 focus-within:border-cyan-500` to the wrapper `<label>` so the user can see when the file input receives keyboard focus, making it fully accessible while retaining the visual design.

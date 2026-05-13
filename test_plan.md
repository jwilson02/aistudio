1. **Refactor ImageUploader to use URL.createObjectURL**:
   - Update `components/ImageUploader.tsx` to remove `FileReader` in `handleFileChange` and `handleDrop`.
   - Add a `useEffect` hook to generate and clean up `URL.createObjectURL(imageFile)`.
   - I will use `replace_with_git_merge_diff` with exact multi-line SEARCH and REPLACE code blocks.
2. **Verify changes**:
   - Run type checks (`pnpm exec tsc --noEmit`) and build (`pnpm run build`).
3. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**
4. **Submit PR**:
   - Commit and submit with the required Bolt PR format.

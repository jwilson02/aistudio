## 2024-05-26 - URL.createObjectURL over FileReader
**Learning:** Using `FileReader` to read local files into base64 for image previews is a memory and CPU anti-pattern in React apps handling large files.
**Action:** Use `URL.createObjectURL(file)` with a cleanup function in `useEffect` (`URL.revokeObjectURL`) to map the file efficiently directly to a local URL.

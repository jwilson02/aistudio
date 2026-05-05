## 2024-05-05 - FileReader vs URL.createObjectURL
**Learning:** FileReader reads the entire image into memory and converts it to a base64 string synchronously, blocking the main thread. URL.createObjectURL creates a lightweight reference to the file.
**Action:** Use URL.createObjectURL inside a useEffect returning URL.revokeObjectURL for local image previews to prevent main thread blocking and memory overhead, while safely handling React 18 Strict Mode.

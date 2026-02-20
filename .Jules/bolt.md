## 2025-02-14 - [.gitignore Exclusions & Test Infrastructure]
**Learning:** The project relies on `pnpm build` for type checking as there is no dedicated test runner (e.g., Jest/Vitest). The `.gitignore` does not exclude `.env` (only `*.local`), which poses a security risk if secrets are added to `.env`.
**Action:** Always check `.gitignore` before creating `.env` files. Rely on manual verification scripts and `pnpm build` for validation.

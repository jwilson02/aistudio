## 2024-05-23 - API Key Dependency in Runtime
**Learning:** The application throws a runtime error if `GEMINI_API_KEY` is not present, which prevents the app from rendering even for static assets. This blocks frontend verification scripts.
**Action:** When verifying frontend changes, ensure `GEMINI_API_KEY` is set in the environment or mock the service to bypass the check.

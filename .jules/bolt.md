## 2024-05-15 - Rely solely on useEffect cleanup for URL.createObjectURL
**Learning:** When using `URL.createObjectURL` for React component previews, rely solely on `useEffect` cleanup to revoke the URL. Manual revocation in event handlers (like after the image loads) can cause image flickering because the browser might try to re-render or refetch the blob URL after it's been destroyed.
**Action:** Use `useEffect` with the selected file as a dependency. Create the URL and set it to state, then return a cleanup function that revokes the created URL.

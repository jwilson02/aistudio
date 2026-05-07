## 2023-10-24 - Fast Image Previews
**Learning:** Using FileReader.readAsDataURL blocks the main thread when generating previews for large image uploads, causing UI jank. URL.createObjectURL is asynchronous and much faster for simple previews.
**Action:** Always use URL.createObjectURL inside a useEffect hook (and remember to URL.revokeObjectURL on cleanup) for local file previews instead of converting to base64 with FileReader.

## 2024-05-18 - [Dynamic Loader Accessibility]
**Learning:** Dynamic text loading messages in Loader components lack `role="status"`, `aria-live="polite"`, and `aria-atomic="false"`. Decorative icons lack `aria-hidden="true"`. Screen readers cannot announce the dynamic state changes and might read the decorative icon out loud unnecessarily.
**Action:** Added proper ARIA attributes to the container paragraph (`<p className="text-gray-400 text-center min-h-[2.5rem] w-64">`) and `<CubeIcon />` in `components/Loader.tsx` to ensure accessibility during loading states.

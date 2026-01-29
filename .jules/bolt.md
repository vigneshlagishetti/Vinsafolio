## 2024-05-23 - Lazy Loading Heavy UI Components
**Learning:** Heavy UI libraries like `recharts` and `dotted-map` significantly impact initial bundle size. Using `next/dynamic` with `ssr: false` for these components, combined with skeletons, provides a better user experience and faster initial load.
**Action:** Always check for heavy Client Components that can be lazy-loaded, especially those below the fold. Ensure skeletons match the layout to avoid CLS.

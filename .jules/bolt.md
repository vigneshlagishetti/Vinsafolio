## 2024-05-23 - Lazy Load Heavy Charts
**Learning:** `recharts` is a heavy library (~5.4MB in node_modules). Importing it directly in a component that is used on the main page significantly increases the initial bundle size, even if the component is below the fold.
**Action:** Always use `next/dynamic` with `ssr: false` (if appropriate for the library) for heavy visualization components like charts or maps, especially when they are not in the initial viewport. Use a loading skeleton to prevent layout shift.

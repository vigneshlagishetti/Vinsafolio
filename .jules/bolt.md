## 2024-05-22 - Lazy Loading Chart Components
**Learning:** Heavy charting libraries like `recharts` should always be lazy-loaded in Next.js. Using `ssr: false` prevents hydration issues and reduces initial bundle size.
**Action:** Use `next/dynamic` with a custom Skeleton for any future chart implementations.

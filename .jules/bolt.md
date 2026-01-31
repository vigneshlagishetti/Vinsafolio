## 2024-05-23 - Lazy Loading Heavy Visualizations
**Learning:** `recharts` and `dotted-map` are heavy libraries that significantly impact initial bundle size. Lazy loading them with `ssr: false` in Next.js creates a massive win for Time to Interactive (TTI) and First Contentful Paint (FCP) of the main page, as they are often not needed immediately or can be hydrated later.
**Action:** Always audit `components` for heavy visualization libraries and wrap them in `next/dynamic` with a proper Skeleton loader to avoid layout shifts.

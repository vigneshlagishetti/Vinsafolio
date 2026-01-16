## 2024-05-23 - Lazy Loading Visualizations
**Learning:** Heavy visualization libraries (Recharts, Dotted Map) significantly impact initial bundle size. Using `next/dynamic` with `ssr: false` is effective for these "below the fold" components.
**Action:** Always audit visualization components for lazy loading opportunities. Ensure proper skeleton loaders are used to prevent CLS.

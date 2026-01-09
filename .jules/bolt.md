## 2024-05-23 - Lazy Loading Heavy Components
**Learning:** Heavy visualization libraries (like `dotted-map` and `motion`) used in "below the fold" components (like `WorldMapDemo` in `ContactSection`) should be lazy-loaded using `next/dynamic` with `ssr: false`. This significantly reduces the initial bundle size. A loading skeleton with matching aspect ratio is critical to prevent CLS.
**Action:** Identify heavy components that are not immediately visible and wrap them in `next/dynamic`. Ensure a `loading` placeholder with correct aspect ratio is provided.

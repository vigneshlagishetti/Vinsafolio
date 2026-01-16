# Bolt's Journal

## 2024-05-24 - Turbopack and lazy loading
**Learning:** Turbopack builds fail if `ssr: false` is used in `next/dynamic` within Server Components.
**Action:** Always ensure `next/dynamic` components loaded in Server Components (like pages) have SSR enabled (default) or are Client Components.

## 2024-05-24 - Performance Optimizations
**Learning:** Heavy client components (e.g., charts, maps) nested inside Server Components should be lazy-loaded using `next/dynamic` to reduce the initial JS bundle size.
**Action:** Identify large dependencies (recharts, dotted-map) and lazy load the components that use them.

## 2024-05-24 - Loading Skeletons
**Learning:** Skeleton UI components must use deterministic values (e.g., fixed arrays or cycling widths) instead of `Math.random()` to prevent hydration mismatches.
**Action:** Use fixed arrays for mapping skeletons.

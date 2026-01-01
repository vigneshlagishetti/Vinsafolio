## 2024-05-22 - [Lazy Loading Client Components in Server Components]
**Learning:** `next/dynamic` is effective for lazy loading heavy client components (like charts) even when used inside Server Components. This avoids bundling heavy libraries like `recharts` in the initial server response's client bundle, significantly improving TTI/TBT.
**Action:** When auditing Server Components, check for heavy Client Component imports (charts, maps, heavy UI libs) and lazy load them with `ssr: false` if they are below the fold or not critical for LCP.

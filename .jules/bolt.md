## 2026-01-02 - Performance Optimization
**Learning:** Lazy loading client components with next/dynamic and ssr: false in Server Components is a powerful pattern, but skeleton components must be deterministic (avoid Math.random()) to prevent hydration mismatches.
**Action:** Use fixed values or deterministic algorithms for random-looking UI in skeletons.

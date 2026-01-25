## 2026-01-25 - Streaming Below-the-Fold Content
**Learning:** Wrapping individual Server Components in `Suspense` inside a parent Server Component allows the parent to stream HTML immediately, preventing a single slow data fetch (e.g., in a footer or "Projects" section) from blocking the entire page render.
**Action:** When composing a page from multiple data-fetching components, always wrap non-critical (below-the-fold) components in `Suspense` boundaries to optimize TTFB and FCP.

## 2026-02-06 - Next.js Image Optimization
**Learning:** Next.js `Image` with `fill` defaults to `100vw` sizes, causing massive over-fetching in grid layouts.
**Action:** Always add `sizes` prop matching the CSS grid layout (e.g. `sizes="(max-width: 768px) 100vw, 33vw"` for 3-col grid) to enable proper srcset selection.

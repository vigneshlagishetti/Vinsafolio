## 2024-05-22 - Lazy Loading Heavy Visual Components
**Learning:** The `WorldMap` component uses `dotted-map` to generate SVG paths on the client, and `SkillsChart` uses `recharts`. Both are heavy dependencies used in sections below the fold (`ContactSection` and `SkillsSection`). Lazy loading them significantly reduces the initial JavaScript bundle size and hydration cost.
**Action:** Always identify heavy visualization libraries in non-LCP sections and apply `next/dynamic` with `ssr: true` (to avoid build issues) and a proper Skeleton fallback.

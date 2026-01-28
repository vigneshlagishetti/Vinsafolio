## Performance Journal

## 2025-10-27 - Lazy Loading Heavy Dependencies
**Learning:** `SkillsChart` (Recharts) and `WorldMap` (Dotted Map) were being imported synchronously in `SkillsSection` and `ContactSection` respectively, causing them to be included in the initial page bundle.
**Action:** Implemented `next/dynamic` lazy loading for both components.
- Created `SkillsChartSkeleton` and `WorldMapDemoSkeleton` to prevent CLS.
- Used `ssr: false` for `WorldMapDemo` as it is a client-only visualization.
- Confirmed that `next/dynamic` works with named exports using `.then((mod) => mod.Component)`.

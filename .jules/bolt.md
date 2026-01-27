## 2024-05-22 - Lazy Loading Heavy Client Components
**Learning:** `recharts` and `dotted-map` are heavy libraries used in `SkillsChart` and `WorldMap`. Since these are below the fold on the landing page, they significantly bloat the initial JS bundle.
**Action:** Always lazy load these components using `next/dynamic` with proper Skeleton fallbacks to prevent CLS and improve TTI.

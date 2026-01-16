## 2024-05-22 - [Lazy Loading SkillsChart]
**Learning:** Verified that `SkillsSection.tsx` was importing `SkillsChart` statically, contrary to outdated memory. Implemented `next/dynamic` with `ssr: false` to reduce initial bundle size by excluding `recharts`.
**Action:** Always verify current code state against memory/documentation before optimizing.

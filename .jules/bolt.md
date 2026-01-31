## 2024-05-23 - Lazy Loading Heavy Components
**Learning:** `PortfolioContent` statically imports all sections, which in turn statically import heavy client libraries (e.g., `recharts` in `SkillsSection`). This bloats the initial bundle even for content below the fold.
**Action:** Audit all section components in single-page layouts. Use `next/dynamic` with `ssr: false` for heavy client interactive components (charts, maps) to split them from the main bundle.

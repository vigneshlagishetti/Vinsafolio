## 2026-01-17 - Misused Image Priority
**Learning:** Found `priority` prop on `WorldMap` image which is below the fold. This negatively impacts LCP.
**Action:** Audit `Image` components for `priority` prop usage, ensuring it's only used for above-the-fold content.

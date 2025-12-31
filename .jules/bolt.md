## 2024-05-23 - Memory vs Reality
**Learning:** Memory indicated `SkillsChart` was already lazy loaded, but codebase showed it wasn't. Always verify "facts" in memory against the actual code state.
**Action:** Treat memory as a hint/history, not absolute truth. Check file content before assuming an optimization exists.

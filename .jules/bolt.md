# Bolt's Performance Journal

## 2025-02-20 - [Lazy Loading Dependencies]
**Learning:** `recharts` and `dotted-map` are heavy dependencies used in `SkillsChart` and `WorldMap`. Lazy loading them significantly reduces initial bundle size. `WorldMap` image had `priority` set incorrectly for a below-the-fold component.
**Action:** Always check for heavy libraries in client components and lazy load them if they are not critical for the initial viewport. Verify `priority` usage on images.

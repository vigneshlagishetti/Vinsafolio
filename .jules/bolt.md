## 2024-05-22 - [Lazy Loading Heavy Third-Party Libraries]
**Learning:** Third-party libraries like `dotted-map` that perform heavy calculations (point generation) and are only used in specific sections (like a footer contact map) should be lazy-loaded. Even if other dependencies (like `motion`) are shared, splitting the unique heavy library significantly reduces the initial bundle size for the critical rendering path.
**Action:** Always check usage of heavy libraries. If used only in below-the-fold components, use `next/dynamic` to lazy load them.

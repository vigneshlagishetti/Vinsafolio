## 2024-05-23 - Lazy Loading Heavy Client Components

**Learning:** Large client-side libraries like `dotted-map`, `motion`, and `recharts` can significantly increase the initial JS bundle size. Even if used in "below the fold" sections, they are downloaded immediately if statically imported in Client Components.

**Action:** Use `next/dynamic` with `ssr: false` to lazy load these heavy components. This splits them into separate chunks that are only loaded when needed (or at least separated from the main bundle), and avoids expensive server-side rendering for visual-only components (like animated maps).

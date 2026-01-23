## 2024-05-22 - Static Import of Heavy Client Components
**Learning:** Heavy client components (`recharts`, `dotted-map`) were statically imported into Server Components, causing them to be included in the main bundle or initial chunks even if not immediately needed.
**Action:** Use `next/dynamic` with `ssr: false` (when appropriate) and loading skeletons for heavy components below the fold (like Contact section maps and detailed charts).

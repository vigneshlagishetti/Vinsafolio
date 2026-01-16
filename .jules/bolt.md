## 2024-05-22 - Initial Setup
**Learning:** The project uses Next.js App Router with Sanity. Heavy client components like Maps and Charts are imported synchronously in Server Components, which bloats the initial client bundle.
**Action:** Use `next/dynamic` for heavy client components located below the fold (Contact Map, Skills Chart).

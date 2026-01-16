## 2024-05-23 - Lazy Loading Heavy Client Components
**Learning:** `dotted-map` logic in `WorldMap.tsx` runs on the server even if `mounted` state prevents rendering.
**Action:** Always use `next/dynamic` with `ssr: false` for client components that do expensive setup in the module scope or render body, especially if they are decorative.

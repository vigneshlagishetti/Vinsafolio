## 2024-05-24 - Lazy Loading Heavy Client Components
**Learning:** Heavy client components like charts (`recharts`) and maps (`dotted-map`) significantly impact the initial bundle size when imported directly, even if used in Server Components.
**Action:** Always use `next/dynamic` with `ssr: false` (when appropriate for non-SEO content) and a proper loading skeleton for heavy interactive components nested in Server Components.

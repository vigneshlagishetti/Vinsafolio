## 2024-05-22 - Lazy Loading Heavy Charts
**Learning:** Heavy client-side libraries (like Recharts) significantly impact initial bundle size. Lazy loading them with `next/dynamic` and `ssr: false` improves performance but removes content from the initial HTML.
**Action:** When disabling SSR for content-rich components, always include a visually hidden (`sr-only`) semantic equivalent (like a list) to preserve SEO and accessibility.

## 2024-05-22 - Skeleton Component Structure
**Learning:** Lazy loading components without a proper fallback causes layout shifts (CLS).
**Action:** Create a skeleton component that mirrors the dimensions and layout of the target component (e.g., using grid/flex matching the original) and pass it to the `loading` prop of `next/dynamic`.

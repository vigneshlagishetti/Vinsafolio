## 2024-05-23 - [Lazy Loading Heavy Components]
**Learning:** Heavy client-side libraries like `recharts` and `dotted-map` bundled in components imported by Server Components (e.g., in a landing page) are included in the initial bundle unless lazy loaded. Using `next/dynamic` effectively splits these chunks.
**Action:** Always verify if heavy dependencies are used in "below the fold" sections and lazy load them. Ensure `loading` skeletons match the component's layout to prevent CLS. Use named export syntax `import(...).then(mod => mod.Component)` for named exports.

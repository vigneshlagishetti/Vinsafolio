## 2026-01-24 - [Optimizing Heavy Client-Side Computations]
**Learning:** Heavy computations (like generating a DottedMap SVG) in the render body run on the server even if the result is guarded by `if (!mounted)`.
**Action:** Always wrap expensive client-side logic in `useMemo` and guard with `if (!mounted)` inside the memo to prevent server-side execution.

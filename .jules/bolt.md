## 2024-05-23 - Lazy Loading Misconceptions
**Learning:** Documentation or memory can drift from the actual codebase state. Memory claimed `SkillsChart` was lazy-loaded, but it was statically imported.
**Action:** Always verify the codebase state ("what is") before relying on memory ("what should be"). Use file reads to confirm optimization opportunities.

## 2024-05-23 - Biome Linting Scope
**Learning:** Running `pnpm lint` (biome check) on the whole project can fail due to formatting issues in auto-generated files (like `sanity.types.ts`).
**Action:** When working on specific files, target linting/formatting to those files (`pnpm biome check <file>`) to avoid noise from unrelated or generated files.

## 2024-05-23 - Type Checking in Sandbox
**Learning:** `pnpm tsc` might not work if `tsc` isn't in the scripts in a way that resolves locally. `pnpm exec tsc` is reliable for running the local typescript compiler.
**Action:** Use `pnpm exec tsc --noEmit` for type checking.

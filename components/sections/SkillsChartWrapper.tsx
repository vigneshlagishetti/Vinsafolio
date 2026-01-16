"use client";

import dynamic from "next/dynamic";
// We need to import the type of SkillsChart props.
// Now that we exported the interface, we can use it directly, or use ComponentProps on the value.
// But we can't import the value for type inference if we want to avoid loading the code.
// Actually, `import type { SkillsChart }` does not load code.
// But `ComponentProps<typeof SkillsChart>` needs `SkillsChart` to be a value in TS perspective.
// Importing it as `import { SkillsChart }` is safe if we only use it in type positions, but standard bundlers might not shake it if it's not `import type`.
// So best is to import the props interface.

import type { SkillsChartProps } from "./SkillsChart";
import { SkillsChartSkeleton } from "./SkillsChartSkeleton";

// Dynamic import of the actual chart component
const DynamicSkillsChart = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    loading: () => <SkillsChartSkeleton />,
    ssr: false,
  },
);

export function SkillsChartWrapper(props: SkillsChartProps) {
  return <DynamicSkillsChart {...props} />;
}

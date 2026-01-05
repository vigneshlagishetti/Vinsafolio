"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
// We need to import the type, but not the component itself to avoid bundling it
import type { SkillsChart } from "./SkillsChart";

const SkillsChartDynamic = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    ssr: false,
    loading: () => (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-xl border bg-card overflow-hidden h-[300px]"
          >
            <div className="border-b bg-muted/50 px-4 py-3 h-12" />
            <div className="p-4 h-[calc(100%-48px)] bg-muted/10" />
          </div>
        ))}
      </div>
    ),
  },
);

export function SkillsChartWrapper(props: ComponentProps<typeof SkillsChart>) {
  return <SkillsChartDynamic {...props} />;
}

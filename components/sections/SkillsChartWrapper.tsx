"use client";

import dynamic from "next/dynamic";
import { SkillsChartSkeleton } from "./SkillsChartSkeleton";
import type { ComponentProps } from "react";
import type { SkillsChart } from "./SkillsChart";

const SkillsChartDynamic = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    loading: () => <SkillsChartSkeleton />,
    ssr: false,
  }
);

export function SkillsChartWrapper(props: ComponentProps<typeof SkillsChart>) {
  return <SkillsChartDynamic {...props} />;
}

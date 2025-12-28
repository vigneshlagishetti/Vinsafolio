import dynamic from "next/dynamic";
import { defineQuery } from "next-sanity";
import { Skeleton } from "@/components/ui/skeleton";
import { sanityFetch } from "@/sanity/lib/live";

function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[...Array(4)].map((_, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: Skeleton loading state, index is stable
          key={i}
          className="rounded-xl border bg-card p-0 overflow-hidden"
        >
          <div className="border-b bg-muted/50 px-4 py-3 flex justify-between items-center">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>
          <div className="p-4 space-y-4">
            {[...Array(5)].map((_, j) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: Skeleton loading state, index is stable
                key={j}
                className="flex items-center gap-2"
              >
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 flex-1" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const SkillsChart = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    ssr: false,
    loading: () => <SkillsChartSkeleton />,
  },
);

const SKILLS_QUERY =
  defineQuery(`*[_type == "skill"] | order(category asc, order asc){
  name,
  category,
  proficiency,
  percentage,
  yearsOfExperience,
  color
}`);

export async function SkillsSection() {
  const { data: skills } = await sanityFetch({ query: SKILLS_QUERY });

  if (!skills || skills.length === 0) {
    return null;
  }

  return (
    <section id="skills" className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical proficiencies and tools I
            work with daily
          </p>
        </div>

        <SkillsChart skills={skills} />
      </div>
    </section>
  );
}

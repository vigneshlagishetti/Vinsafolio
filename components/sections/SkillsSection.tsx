import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy load the heavy chart component
const SkillsChart = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    ssr: false,
    loading: () => <SkillsChartLoading />,
  }
);

// Loading skeleton matching the grid layout
const SkillsChartLoading = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {[1, 2, 3, 4].map((i) => (
      <div
        key={i}
        className="rounded-xl border bg-card h-[300px] p-4 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between border-b pb-3">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-5 w-8 rounded-full" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((j) => (
            <div key={j} className="flex items-center gap-2">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 flex-1 rounded-r-md" />
              <Skeleton className="h-3 w-8" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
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

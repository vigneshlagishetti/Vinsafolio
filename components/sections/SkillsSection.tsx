import dynamic from "next/dynamic";
import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";

const SKILLS_QUERY =
  defineQuery(`*[_type == "skill"] | order(category asc, order asc){
  name,
  category,
  proficiency,
  percentage,
  yearsOfExperience,
  color
}`);

// Loading skeleton for the SkillsChart
function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="rounded-xl border bg-card overflow-hidden h-[300px] flex flex-col"
        >
          <div className="border-b bg-muted/50 px-4 py-3 flex items-center justify-between">
            <div className="h-6 w-32 bg-muted/10 rounded-lg animate-pulse" />
            <div className="h-6 w-8 bg-muted/10 rounded-full animate-pulse" />
          </div>
          <div className="p-4 flex-1">
            <div className="w-full h-full bg-muted/10 rounded-xl animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

const SkillsChart = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    loading: () => <SkillsChartSkeleton />,
    ssr: false,
  },
);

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

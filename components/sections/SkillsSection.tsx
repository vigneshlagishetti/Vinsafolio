import dynamic from "next/dynamic";
import { defineQuery } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { SkillsChartSkeleton } from "./SkillsChartSkeleton";

const SkillsChart = dynamic(
  () => import("./SkillsChart").then((mod) => mod.SkillsChart),
  {
    loading: () => <SkillsChartSkeleton />,
    ssr: false,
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

        {/* SEO & Accessibility: Hidden list of skills since chart is client-side only */}
        <div className="sr-only">
          <h3>All Skills</h3>
          <ul>
            {skills.map((skill, idx) => (
              <li key={`${skill.name}-${idx}`}>
                {skill.name} - {skill.percentage}% ({skill.category})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

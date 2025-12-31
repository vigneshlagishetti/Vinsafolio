import dynamic from "next/dynamic";
import { AboutSection } from "./sections/AboutSection";
import { HeroSection } from "./sections/HeroSection";

function SectionLoader() {
  return (
    <div className="py-20 px-6">
      <div className="container mx-auto max-w-6xl space-y-8">
        <div className="space-y-4 text-center mb-12">
          <div className="h-10 w-64 mx-auto bg-muted/20 animate-pulse rounded-lg" />
          <div className="h-6 w-96 mx-auto bg-muted/20 animate-pulse rounded-lg" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="h-64 w-full bg-muted/20 animate-pulse rounded-xl" />
          <div className="h-64 w-full bg-muted/20 animate-pulse rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// Optimization: Use next/dynamic for sections below the fold to enable
// streaming and reduce the initial bundle size/server blocking time.
// HeroSection and AboutSection remain static for immediate LCP.

const TestimonialsSection = dynamic(
  () =>
    import("./sections/TestimonialsSection").then(
      (mod) => mod.TestimonialsSection,
    ),
  {
    loading: () => <SectionLoader />,
  },
);

const SkillsSection = dynamic(
  () => import("./sections/SkillsSection").then((mod) => mod.SkillsSection),
  {
    loading: () => <SectionLoader />,
  },
);

const ExperienceSection = dynamic(
  () =>
    import("./sections/ExperienceSection").then((mod) => mod.ExperienceSection),
  {
    loading: () => <SectionLoader />,
  },
);

const EducationSection = dynamic(
  () =>
    import("./sections/EducationSection").then((mod) => mod.EducationSection),
  {
    loading: () => <SectionLoader />,
  },
);

const ProjectsSection = dynamic(
  () => import("./sections/ProjectsSection").then((mod) => mod.ProjectsSection),
  {
    loading: () => <SectionLoader />,
  },
);

const CertificationsSection = dynamic(
  () =>
    import("./sections/CertificationsSection").then(
      (mod) => mod.CertificationsSection,
    ),
  {
    loading: () => <SectionLoader />,
  },
);

const AchievementsSection = dynamic(
  () =>
    import("./sections/AchievementsSection").then(
      (mod) => mod.AchievementsSection,
    ),
  {
    loading: () => <SectionLoader />,
  },
);

const ServicesSection = dynamic(
  () => import("./sections/ServicesSection").then((mod) => mod.ServicesSection),
  {
    loading: () => <SectionLoader />,
  },
);

const BlogSection = dynamic(
  () => import("./sections/BlogSection").then((mod) => mod.BlogSection),
  {
    loading: () => <SectionLoader />,
  },
);

const ContactSection = dynamic(
  () => import("./sections/ContactSection").then((mod) => mod.ContactSection),
  {
    loading: () => <SectionLoader />,
  },
);

async function PortfolioContent() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TestimonialsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
      <CertificationsSection />
      <AchievementsSection />
      <ServicesSection />
      <BlogSection />
      <ContactSection />
    </>
  );
}

export default PortfolioContent;

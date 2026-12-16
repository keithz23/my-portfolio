import type { Metadata } from "next";
import PageContent from "../components/page-content";
import { EducationSection, ExperienceSection, SkillsSection } from "../components/section/about";

export const metadata: Metadata = { title: "Experience — Keith Vuong" };

export default function AboutPage() {
  return (
    <PageContent>
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
    </PageContent>
  );
}

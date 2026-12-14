import type { Metadata } from "next";
import PageContent from "../components/page-content";
import { EducationSection, ExperienceSection, SkillsSection } from "../components/section/about";
import ContactSection from "../components/section/contact";
import { profile } from "../profile";

export const metadata: Metadata = { title: "Experience — Keith Vuong" };

export default function AboutPage() {
  return (
    <PageContent>
      <header className="page-intro" id="about">
        <h1>About Keith</h1>
        <p>{profile.role} based in {profile.location}.</p>
      </header>
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </PageContent>
  );
}

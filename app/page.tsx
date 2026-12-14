import ProfileIntro from "./components/interactive";
import PageContent from "./components/page-content";
import { EducationSection, ExperienceSection, SkillsSection } from "./components/section/about";
import ContactSection from "./components/section/contact";
import ProjectsSection from "./components/section/project";

export default function Home() {
  return (
    <PageContent>
      <ProfileIntro />
      <ExperienceSection summary />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </PageContent>
  );
}

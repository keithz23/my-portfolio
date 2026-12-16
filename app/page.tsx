import ProfileIntro from "./components/interactive";
import PageContent from "./components/page-content";
import { ExperienceSection } from "./components/section/about";
import ProjectsSection from "./components/section/project";

export default function Home() {
  return (
    <PageContent>
      <ProfileIntro />
      <ExperienceSection summary />
      <ProjectsSection />
    </PageContent>
  );
}

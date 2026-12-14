import type { Metadata } from "next";
import PageContent from "../components/page-content";
import ContactSection from "../components/section/contact";
import ProjectsSection from "../components/section/project";

export const metadata: Metadata = { title: "Projects — Keith Vuong" };

export default function WorkPage() {
  return (
    <PageContent>
      <header className="page-intro">
        <h1 id="projects-title">Projects</h1>
      </header>
      <ProjectsSection all />
      <ContactSection />
    </PageContent>
  );
}

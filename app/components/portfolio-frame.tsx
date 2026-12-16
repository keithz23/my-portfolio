import type { ReactNode } from "react";
import Navbar from "./navbar";
import ContactDialog from "./section/contact";
import Footer from "./footer";
import { featuredProjects } from "../work/projects";
import CommandMenu from "./command-menu";

const projectLinks = featuredProjects.map(({ title, slug, diagram }) => ({ title, slug, diagram }));

export default function PortfolioFrame({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio-shell" id="top">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar>
        <CommandMenu projects={projectLinks} />
      </Navbar>
      <div className="notebook">
        {children}
        <Footer />
      </div>
      <ContactDialog />
    </div>
  );
}

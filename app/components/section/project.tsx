import Link from "next/link";
import { ArrowUpRight, ArrowRight, CaretRight, FlowArrowIcon, GithubLogo, TreeStructureIcon } from "@phosphor-icons/react/dist/ssr";
import ProjectCardFrame from "../project-card-frame";
import ProjectMedia from "../project-media";
import ProjectPreview from "../project-preview";
import { featuredProjects, type FeaturedProject, type Project } from "../../work/projects";

const otherProjects: Project[] = [
  {
    title: "Dictiohub",
    label: "Dictionary application",
    description:
      "A dictionary app with a Redis-cached lookup API and automated deployment to AWS.",
    highlights: [
      "Redis-cached lookup API",
      "AWS EC2 and RDS deployment",
      "CI/CD with GitHub Actions",
    ],
    tech: ["Node.js", "Redis", "AWS EC2", "AWS RDS"],
  },
  {
    title: "Jiramisu",
    label: "Project management",
    description:
      "A project management app for planning sprints, managing backlogs, and assigning access to task boards.",
    highlights: [
      "Sprint and backlog management",
      "Drag-and-drop task boards",
      "Role-based access control",
    ],
    tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
  },
  {
    title: "InventorySys",
    label: "Inventory management",
    description:
      "An inventory system for retail and wholesale teams to track stock movement and run operational reports.",
    highlights: [
      "Inventory and stock tracking",
      "Retail and wholesale workflows",
      "Operational reporting",
    ],
    tech: ["Java", "Spring MVC", "SQL Server", "JavaScript"],
  },
];

function TechnicalDetails({ project, archive = false }: { project: Project; archive?: boolean }) {
  return (
    <details className="project-details">
      <summary aria-label={archive ? project.title : `Technical details for ${project.title}`}>
        <CaretRight size={14} aria-hidden="true" /> {archive ? project.title : "Technical details"}
      </summary>
      <div className="project-details-body">
        <p>{project.description}</p>
        <p className="project-stack">{project.tech.join(" · ")}</p>
        <ul className="bullet-list">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </details>
  );
}

function ProjectCard({ project, titleLevel }: { project: FeaturedProject; titleLevel: "h2" | "h3" }) {
  const Title = titleLevel;

  const Diagram = project.flow === "feed.pipeline" ? TreeStructureIcon : FlowArrowIcon;
  return (
    <ProjectCardFrame>
      <Title>{project.title}</Title>
      <p className="project-description">{project.summary}</p>
      <ProjectPreview title={project.title} {...project.image} />
      <div className="project-actions">
        <Link href={`/work/${project.slug}`} className="text-link">
          Case study <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link href={`/work/${project.slug}/architecture`} className="text-link">
          {project.diagram} <Diagram size={15} aria-hidden="true" />
        </Link>
        <ProjectMedia flow={project.flow} title={project.title} />
      </div>
      {titleLevel === "h2" && (
        <div className="project-resources">
          <TechnicalDetails project={project} />
          <a className="text-link" href={project.github} target="_blank" rel="noreferrer"
            aria-label={`View ${project.title} source on GitHub`}>
            <GithubLogo size={17} aria-hidden="true" /> Source code
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      )}
    </ProjectCardFrame>
  );
}

export default function ProjectsSection({ all = false }: { all?: boolean }) {
  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
    >
      {!all && (
        <header className="section-heading">
          <h2 id="projects-title">Selected projects</h2>
          <Link href="/work" className="text-link entry-link">
            All projects <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </header>
      )}
      <div className="featured-projects">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} titleLevel={all ? "h2" : "h3"} />
        ))}
      </div>
      {all && (
        <div className="other-projects">
          {otherProjects.map(project => (
            <article className="project-entry" key={project.title}>
              <TechnicalDetails project={project} archive />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

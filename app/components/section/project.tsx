import Link from "next/link";
import { ArrowUpRight, ArrowRight, CaretRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import ProjectCardFrame from "../project-card-frame";
import ProjectMedia, { type FlowKind } from "../project-media";
import ProjectPreview from "../project-preview";

type Project = {
  title: string;
  label: string;
  description: string;
  highlights: string[];
  tech: string[];
};

type FeaturedProject = Project & {
  flow: FlowKind;
  contribution: string;
  github: string;
  image: { src: string; alt: string };
};

const featuredProjects: FeaturedProject[] = [
  {
    title: "Bluesky Social",
    flow: "feed.pipeline",
    label: "Full-stack social platform",
    description:
      "A social network for sharing posts, following accounts, and starting conversations.",
    contribution: "I built Redis-backed feeds, real-time chat, and image moderation.",
    image: {
      src: "/projects/bluesky-home.webp",
      alt: "Konekt home feed with a sample photo post and controls to like, reply, repost, and save",
    },
    highlights: [
      "Redis-backed fan-out feeds and rate limiting",
      "Socket.IO chat and real-time notifications",
      "AWS Rekognition-powered image analysis and moderation workflow",
      "JWT, OTP, RBAC, and audit logging",
      "ECS Fargate, ALB, RDS, ElastiCache, and S3",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "AWS Rekognition",
    ],
    github: "https://github.com/keithz23/social-platform",
  },
  {
    title: "EcomGrove",
    flow: "commerce.flow",
    label: "E-commerce platform",
    description:
      "An online storefront with an admin portal for managing products and orders.",
    contribution: "I integrated Stripe and SePay payments with webhook-driven order updates.",
    image: {
      src: "/projects/ecomgrove.webp",
      alt: "EcomGrove storefront product catalog",
    },
    highlights: [
      "Stripe and SePay payment gateways with webhook-based confirmation and state machine-driven order status updates",
      "JWT and RBAC authorization",
      "Redis caching for backend workloads",
      "Next.js SSR for product pages",
    ],
    tech: ["Next.js", "TypeScript", "NestJS", "Stripe", "SePay", "Redis"],
    github: "https://github.com/keithz23/EcomGrove",
  },
];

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

function TechnicalDetails({ project }: { project: Project }) {
  return (
    <details className="project-details">
      <summary aria-label={`Technical details for ${project.title}`}>
        <CaretRight size={14} aria-hidden="true" /> Technical details
      </summary>
      <div className="project-details-body">
        <ul className="bullet-list">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </details>
  );
}

function ProjectCard({ project, titleLevel }: { project: FeaturedProject; titleLevel: "h2" | "h3" }) {
  const Title = titleLevel;

  return (
    <ProjectCardFrame>
      <ProjectMedia flow={project.flow} title={project.title}>
        <ProjectPreview title={project.title} {...project.image} />
      </ProjectMedia>
      <div className="project-card-copy">
        <p className="project-category">{project.label}</p>
        <Title>{project.title}</Title>
        <p className="project-description">{project.description}</p>
        <p className="project-contribution">{project.contribution}</p>
        <ul className="project-technologies" aria-label="Technologies">
          {project.tech.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-actions">
          <a
            className="project-source"
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} source on GitHub`}
          >
            <GithubLogo size={17} aria-hidden="true" />
            Source code
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
        <TechnicalDetails project={project} />
      </div>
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
          <h2>More projects</h2>
          {otherProjects.map((project) => (
            <article className="project-entry" key={project.title}>
              <p className="project-category">{project.label}</p>
              <div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-stack">{project.tech.join(" · ")}</p>
                <TechnicalDetails project={project} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

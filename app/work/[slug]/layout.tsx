import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowUpRightIcon, GithubLogoIcon } from "@phosphor-icons/react/dist/ssr";
import PageContent from "../../components/page-content";
import { featuredProjects } from "../projects";
import { getProject, type StudyProps } from "./study";
import styles from "./study.module.css";

export function generateStaticParams() {
  return featuredProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: StudyProps): Promise<Metadata> {
  const project = await getProject(params);
  return {
    title: { default: project.title, template: `${project.title} · %s — Keith Vuong` },
    description: project.contribution,
  };
}

export default async function StudyLayout({ params, children }: StudyProps & { children: React.ReactNode }) {
  const project = await getProject(params);
  const other = featuredProjects.find(item => item.slug !== project.slug);
  return (
    <PageContent>
      <article className={styles.study}>
        <Link href="/work" className="text-link">
          <ArrowLeftIcon size={16} aria-hidden="true" /> All projects
        </Link>
        <header className={styles.heading}>
          <Image src={project.image.src} alt={project.image.alt} width={160} height={100} unoptimized />
          <div>
            <p className="project-category">{project.label}</p>
            <h1>{project.title}</h1>
          </div>
        </header>
        {children}
        <footer className={styles.resources}>
          <a href={project.github} className="text-link" target="_blank" rel="noreferrer">
            <GithubLogoIcon size={18} aria-hidden="true" /> Source code
            <ArrowUpRightIcon size={14} aria-hidden="true" />
          </a>
          {other && (
            <Link href={`/work/${other.slug}`} className="project-source">
              {other.title} <ArrowUpRightIcon size={15} aria-hidden="true" />
            </Link>
          )}
        </footer>
      </article>
    </PageContent>
  );
}

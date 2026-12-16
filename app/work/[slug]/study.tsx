import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpenIcon, TreeStructureIcon } from "@phosphor-icons/react/dist/ssr";
import { featuredProjects, type FeaturedProject } from "../projects";
import styles from "./study.module.css";

export type StudyProps = { params: Promise<{ slug: string }> };

export async function getProject(params: StudyProps["params"]) {
  const { slug } = await params;
  return featuredProjects.find(item => item.slug === slug) ?? notFound();
}

export function StudyNav({ project, diagram = false }: { project: FeaturedProject; diagram?: boolean }) {
  const path = `/work/${project.slug}`;
  return (
    <nav className={styles.tabs} aria-label={project.title}>
      <Link href={path} aria-current={!diagram ? "page" : undefined}>
        <BookOpenIcon size={17} aria-hidden="true" /> Case study
      </Link>
      <Link href={`${path}/architecture`} aria-current={diagram ? "page" : undefined}>
        <TreeStructureIcon size={17} aria-hidden="true" />
        {project.flow === "feed.pipeline" ? "System architecture" : project.diagram}
      </Link>
    </nav>
  );
}

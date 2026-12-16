import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon, StackIcon, TargetIcon } from "@phosphor-icons/react/dist/ssr";
import { getProject, StudyNav, type StudyProps } from "./study";
import styles from "./study.module.css";

export async function generateMetadata({ params }: StudyProps) {
  const project = await getProject(params);
  return { title: `${project.title} · Case study — Keith Vuong` };
}

export default async function CaseStudy({ params }: StudyProps) {
  const project = await getProject(params);
  const rows = [
    { title: "Problem", Icon: TargetIcon, text: project.study.problem },
    { title: "Solution", Icon: StackIcon, text: project.study.solution },
    { title: "Result", Icon: CheckCircleIcon, text: project.study.result },
  ];
  return (
    <>
      <StudyNav project={project} />
      <div className={styles.story}>
        {rows.map(({ title, text, Icon }) => (
          <section key={title}>
            <h2><Icon size={19} aria-hidden="true" /> {title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <Link href={`/work/${project.slug}/architecture`} className="text-link">
          Explore {project.flow === "commerce.flow" ? "payment flow" : project.diagram}
          <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}

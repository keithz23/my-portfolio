import { getProject, StudyNav, type StudyProps } from "../study";
import Architecture from "./architecture";

export const metadata = { title: "System architecture" };

export default async function ArchitecturePage({ params }: StudyProps) {
  const project = await getProject(params);
  return (
    <>
      <StudyNav project={project} diagram />
      <Architecture flow={project.flow} />
    </>
  );
}

import { ProjectsView, type Project } from './ProjectsView';

const PROJECTS_URL =
  'https://pub-9c73c4b7959c425eb73621ee3dbf7eb1.r2.dev/portfolio-data.json';

export async function Projects() {
  const response = await fetch(PROJECTS_URL);
  if (!response.ok) throw new Error('Unable to load projects');
  const { projects } = (await response.json()) as { projects: Project[] };

  return <ProjectsView projects={projects} />;
}

import { getProjects } from '@/lib/data';
import ProjectList from '@/components/projects/ProjectList';
import WebToolsSection from '@/components/sections/WebToolsSection';

export const revalidate = 3600;

/**
 * Projects archive page displaying Firestore-backed projects and the Free Web Tools grid.
 */
export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <section id="projects" className="pt-28 pb-20 sm:pt-36">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] font-bold tracking-[-0.04em] leading-[1.02] text-text-main">
              Projects
            </h1>
            <p className="text-[length:var(--text-body)] text-text-secondary mt-4 max-w-[60ch]">
              Selected software systems, developer utilities, and web applications built across Python, C++, and TypeScript.
            </p>
          </div>
          <ProjectList projects={projects} />
        </div>
      </section>

      <WebToolsSection variant="grid" />
    </>
  );
}

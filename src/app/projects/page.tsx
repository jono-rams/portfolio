import { Suspense } from 'react';
import { getProjects } from '@/lib/data';
import ProjectList from '@/components/projects/ProjectList';
import AdSlot from '@/components/monetization/AdSlot';
import WebToolsSection from '@/components/sections/WebToolsSection';
import { ADSENSE_SLOTS } from '@/config/monetization';

export const revalidate = 3600;

/**
 * Projects archive page displaying Firestore-backed projects, a zero-CLS ad slot,
 * and the Free Web Tools grid.
 */
export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <section id="projects" className="pt-28 pb-16 sm:pt-36">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="mb-10">
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] font-bold tracking-[-0.04em] leading-[1.04] text-text-main">
              Projects
            </h1>
            <p className="text-[length:var(--text-body)] text-text-secondary mt-3 max-w-[60ch]">
              Software systems, developer utilities, and web applications built with Python, C++, and TypeScript.
            </p>
          </div>

          <Suspense fallback={null}>
            <ProjectList projects={projects} />
          </Suspense>
        </div>
      </section>

      <AdSlot
        slot={ADSENSE_SLOTS.projectsInline}
        format="horizontal"
        className="py-8 border-t border-line"
      />

      <Suspense fallback={null}>
        <WebToolsSection variant="grid" />
      </Suspense>
    </>
  );
}

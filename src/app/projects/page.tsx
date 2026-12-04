import { getProjects } from '@/lib/data';
import ProjectList from '@/components/projects/ProjectList';
import AdSlot from '@/components/monetization/AdSlot';
import WebToolsSection from '@/components/sections/WebToolsSection';
import { ADSENSE_SLOTS } from '@/config/monetization';

export const revalidate = 3600;

/**
 * Projects archive page displaying Firestore-backed projects flanked by symmetric
 * sticky desktop side ad rails, a reserved inline ad slot, and the Free Web Tools grid.
 */
export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <section id="projects" className="pt-28 pb-16 sm:pt-36">
        <div className="max-w-[96rem] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 xl:grid-cols-[160px_minmax(0,1fr)_160px] gap-6 items-start">
            <div className="hidden xl:block xl:sticky xl:top-24">
              <AdSlot
                slot={ADSENSE_SLOTS.projectsLeftRail}
                format="vertical"
                contained={false}
              />
            </div>

            <div className="min-w-0 w-full max-w-6xl mx-auto px-2 sm:px-4">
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

            <div className="hidden xl:block xl:sticky xl:top-24">
              <AdSlot
                slot={ADSENSE_SLOTS.projectsRightRail}
                format="vertical"
                contained={false}
              />
            </div>
          </div>
        </div>
      </section>

      <AdSlot
        slot={ADSENSE_SLOTS.projectsInline}
        format="horizontal"
        className="py-8 border-t border-line"
      />

      <WebToolsSection variant="grid" />
    </>
  );
}

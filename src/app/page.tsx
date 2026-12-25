import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getHomePageContent } from '@/lib/data';
import CustomButton from '@/components/ui/CustomButton';
import AdSlot from '@/components/monetization/AdSlot';
import SkillsSection from '@/components/sections/SkillsSection';
import WebToolsSection from '@/components/sections/WebToolsSection';
import { ADSENSE_SLOTS } from '@/config/monetization';

export const revalidate = 3600;

/**
 * Portfolio home page with clean typographic opening, overview, URL-synced web tools workbench,
 * technical skills, and direct contact invitation.
 */
export default async function HomePage() {
  const content = await getHomePageContent();

  return (
    <>
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-8">
          <h1 className="animate-rise font-display font-bold text-[clamp(3rem,7.2vw,5.75rem)] leading-[0.98] tracking-[-0.045em] text-text-main">
            Jonathan Rampersad
          </h1>
          <p className="animate-rise-delay-1 mt-6 text-[length:var(--text-body)] text-text-secondary max-w-[52ch] leading-[1.6]">
            {content.title}. Building automated workflows, enterprise software, and browser utilities.
          </p>
          <div className="animate-rise-delay-2 mt-8">
            <CustomButton href="/projects" variant="primary">
              <span>View projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </CustomButton>
          </div>
        </div>
      </section>

      <section aria-labelledby="overview-heading" className="border-t border-line py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <h2
              id="overview-heading"
              className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main"
            >
              Overview
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[length:var(--text-body)] text-text-secondary max-w-[65ch] leading-[1.75]">
              {content.introParagraph}
            </p>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <WebToolsSection variant="interactive" />
      </Suspense>

      <AdSlot
        slot={ADSENSE_SLOTS.homeInline}
        format="horizontal"
        className="py-8 border-t border-line"
      />

      <SkillsSection />

      <section
        aria-labelledby="contact-cta-heading"
        className="border-t border-line bg-surface py-16 sm:py-20"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2
              id="contact-cta-heading"
              className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main"
            >
              Work together
            </h2>
            <p className="text-[length:var(--text-body)] text-text-secondary mt-2 max-w-[55ch]">
              Available for backend engineering, automation workflows, and web applications.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-medium text-[length:var(--text-body)] text-accent hover:text-accent-hover transition-colors duration-200 shrink-0 min-h-[44px]"
          >
            <span>Contact me</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

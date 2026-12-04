import { ArrowRight } from 'lucide-react';
import { getHomePageContent } from '@/lib/data';
import CustomButton from '@/components/ui/CustomButton';
import AdSlot from '@/components/monetization/AdSlot';
import SkillsSection from '@/components/sections/SkillsSection';
import WebToolsSection from '@/components/sections/WebToolsSection';
import { ADSENSE_SLOTS } from '@/config/monetization';

export const revalidate = 3600;

/**
 * Portfolio home page with full-bleed architectural hero, engineering overview,
 * interactive web utilities showcase, technical skills, and contact invitation.
 */
export default async function HomePage() {
  const content = await getHomePageContent();

  return (
    <>
      <section className="hero-canvas relative min-h-[86dvh] flex flex-col justify-center pt-28 pb-20 sm:pt-36 sm:pb-28 border-b border-line">
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-8">
          <div className="max-w-5xl">
            <h1 className="animate-rise font-display font-bold text-[clamp(3.25rem,8.8vw,7.25rem)] leading-[0.94] tracking-[-0.045em] text-text-main">
              Jonathan Rampersad
            </h1>
            <p className="animate-rise-delay-1 mt-7 text-[length:var(--text-body)] text-text-secondary max-w-[48ch] leading-[1.6]">
              {content.title}. Designing automated workflows, resilient enterprise software, and fast browser-first utilities.
            </p>
            <div className="animate-rise-delay-2 mt-10">
              <CustomButton href="/projects" variant="primary">
                <span>Explore projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </CustomButton>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="overview-heading" className="bg-surface py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2
              id="overview-heading"
              className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.12] text-text-main"
            >
              Engineering for clarity and reliability
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[length:var(--text-body)] text-text-secondary max-w-[65ch] leading-[1.75]">
              {content.introParagraph}
            </p>
          </div>
        </div>
      </section>

      <WebToolsSection variant="interactive" />

      <AdSlot
        slot={ADSENSE_SLOTS.homeInline}
        format="horizontal"
        className="py-8 border-t border-line"
      />

      <SkillsSection />

      <section
        aria-labelledby="contact-cta-heading"
        className="bg-surface border-t border-line py-20 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2
              id="contact-cta-heading"
              className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.12] text-text-main"
            >
              Have a project in mind?
            </h2>
            <p className="text-[length:var(--text-body)] text-text-secondary mt-3 max-w-[55ch]">
              Reach out to discuss backend engineering, automation workflows, or web application development.
            </p>
          </div>
          <div className="shrink-0">
            <CustomButton href="/contact" variant="primary">
              <span>Get in touch</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </CustomButton>
          </div>
        </div>
      </section>
    </>
  );
}

import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { getContactPageContent } from '@/lib/data';
import ContactForm from '@/components/forms/ContactForm';
import AdSlot from '@/components/monetization/AdSlot';
import { ADSENSE_SLOTS } from '@/config/monetization';

export const revalidate = 3600;

/**
 * Contact page combining the verified message form and direct communication channels,
 * flanked by symmetric sticky desktop side ad rails.
 */
export default async function ContactPage() {
  const content = await getContactPageContent();

  return (
    <section id="contact" className="pt-28 pb-24 sm:pt-36">
      <div className="max-w-[96rem] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 xl:grid-cols-[160px_minmax(0,1fr)_160px] gap-6 items-start">
          <div className="hidden xl:block xl:sticky xl:top-24">
            <AdSlot
              slot={ADSENSE_SLOTS.contactLeftRail}
              format="vertical"
              contained={false}
            />
          </div>

          <div className="min-w-0 w-full max-w-6xl mx-auto px-2 sm:px-4">
            <div className="max-w-2xl mb-14">
              <h1 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] font-bold tracking-[-0.04em] leading-[1.02] text-text-main">
                Get in touch
              </h1>
              <p className="text-[length:var(--text-body)] text-text-secondary mt-4 max-w-[60ch]">
                Have a question or want to work together? Send a message below or reach out directly.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7 bg-surface border border-line rounded-lg p-7 sm:p-8">
                <h2 className="font-display text-[length:var(--text-body)] font-semibold text-text-main mb-6">
                  Send a message
                </h2>
                <ContactForm />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="font-display text-[length:var(--text-body)] font-semibold text-text-main">
                    Direct channels
                  </h2>
                  <p className="text-[length:var(--text-body)] text-text-secondary mt-2">
                    Prefer email or social links? Connect through any of the channels below.
                  </p>
                </div>

                <div className="border-t border-line divide-y divide-line">
                  <a
                    href={`mailto:${content.email}`}
                    className="flex items-center justify-between gap-4 py-4 text-[length:var(--text-body)] text-text-main hover:text-accent transition-colors duration-200 group"
                  >
                    <span className="inline-flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span className="truncate">{content.email}</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={content.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-4 text-[length:var(--text-body)] text-text-main hover:text-accent transition-colors duration-200 group"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Linkedin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={content.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-4 text-[length:var(--text-body)] text-text-main hover:text-accent transition-colors duration-200 group"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Github className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="pt-2 xl:hidden">
                  <AdSlot
                    slot={ADSENSE_SLOTS.contactMobileRect}
                    format="rectangle"
                    contained={false}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden xl:block xl:sticky xl:top-24">
            <AdSlot
              slot={ADSENSE_SLOTS.contactRightRail}
              format="vertical"
              contained={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

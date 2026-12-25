import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { getContactPageContent } from '@/lib/data';
import ContactForm from '@/components/forms/ContactForm';
import AdSlot from '@/components/monetization/AdSlot';
import { ADSENSE_SLOTS } from '@/config/monetization';

export const revalidate = 3600;

/**
 * Contact page combining the verified message form, direct communication links,
 * and a zero-CLS inline advertisement slot below the main content.
 */
export default async function ContactPage() {
  const content = await getContactPageContent();

  return (
    <>
      <section id="contact" className="pt-28 pb-16 sm:pt-36">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] font-bold tracking-[-0.04em] leading-[1.04] text-text-main mb-12">
            Contact
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-display text-[length:var(--text-body)] font-semibold text-text-main mb-4">
                Direct
              </h2>

              <div className="border-t border-line divide-y divide-line">
                <a
                  href={`mailto:${content.email}`}
                  className="flex items-center justify-between gap-4 py-4 text-[length:var(--text-body)] text-text-main hover:text-accent transition-colors duration-200 group"
                >
                  <span className="inline-flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200" aria-hidden="true" />
                    <span className="truncate">{content.email}</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-accent shrink-0"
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
                    <Linkedin className="w-4 h-4 text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-accent shrink-0"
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
                    <Github className="w-4 h-4 text-text-secondary group-hover:text-accent shrink-0 transition-colors duration-200" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-accent shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdSlot
        slot={ADSENSE_SLOTS.contactInline}
        format="horizontal"
        className="py-8 border-t border-line"
      />
    </>
  );
}

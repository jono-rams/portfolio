import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { getAboutPageContent } from '@/lib/data';

export const revalidate = 3600;

const RESUME_URL =
  'https://firebasestorage.googleapis.com/v0/b/portfolio-21255.appspot.com/o/docs%2FResume.pdf?alt=media&token=4395395e-95af-4909-b79e-a806a0d84a22';

const SKILL_ORDER = [
  'AI & Automation',
  'Languages & Backend',
  'Frontend',
  'Databases',
  'Cloud & DevOps',
  'ERP & Business Systems',
  'APIs & Methodologies',
];

/**
 * About page presenting biography, portrait, resume link, and categorized technical proficiencies.
 */
export default async function AboutPage() {
  const content = await getAboutPageContent();

  return (
    <section id="about" className="pt-28 pb-20 sm:pt-36">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] font-bold tracking-[-0.04em] leading-[1.04] text-text-main mb-12">
          About
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start pb-16 border-b border-line">
          <div className="md:col-span-4">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface max-w-xs md:max-w-none">
              <Image
                src="/profile.jpg"
                alt="Photograph of Jonathan Rampersad"
                fill
                className="object-cover"
                priority={true}
                sizes="(max-width: 768px) 320px, 33vw"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-5 text-[length:var(--text-body)] text-text-secondary max-w-[65ch] leading-[1.75]">
            {content.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="pt-3">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[length:var(--text-body)] text-accent hover:text-accent-hover transition-colors duration-200 min-h-[44px]"
              >
                <span>Download resume (PDF)</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-16">
          <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main mb-10">
            Technical proficiencies
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {SKILL_ORDER.map((category) => {
              const skillsList = content.skills[category];
              if (!skillsList) return null;

              return (
                <div key={category} className="pt-5 border-t border-line">
                  <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main mb-3">
                    {category}
                  </h3>
                  <ul className="space-y-1.5 text-[length:var(--text-body)] text-text-secondary">
                    {skillsList.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

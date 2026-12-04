import { getSkills } from '@/lib/data';
import SkillCard from '@/components/skills/SkillCard';

/**
 * Server section rendering visible technical skills from Firestore in a crisp 1px-ruled grid.
 */
export default async function SkillsSection() {
  const skills = await getSkills();

  return (
    <section id="skills" className="py-20 sm:py-24 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.12] text-text-main">
            Technical skills
          </h2>
          <p className="text-[length:var(--text-body)] text-text-secondary mt-3 max-w-[60ch]">
            Core languages, infrastructure, and engineering practices used across production systems.
          </p>
        </div>

        {skills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-lg overflow-hidden">
            {skills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        ) : (
          <p className="text-[length:var(--text-body)] text-text-secondary">
            Skills are being updated. Please check back soon.
          </p>
        )}
      </div>
    </section>
  );
}

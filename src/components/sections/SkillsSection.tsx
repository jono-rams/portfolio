import { getSkills } from '@/lib/data';
import SkillCard from '@/components/skills/SkillCard';

/**
 * Server section rendering visible technical skills from Firestore in an open typographic grid.
 */
export default async function SkillsSection() {
  const skills = await getSkills();

  if (skills.length === 0) {
    return null;
  }

  return (
    <section id="skills" className="py-16 sm:py-20 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="mb-10">
          <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
            Technical skills
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

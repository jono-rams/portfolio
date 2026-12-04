import type { Skill } from '@/lib/types';

type SkillCardProps = {
  skill: Skill;
};

/**
 * Renders a single technical capability cell inside the ruled skills grid.
 */
const SkillCard = ({ skill }: SkillCardProps) => {
  return (
    <article className="bg-surface p-7 sm:p-8 flex flex-col h-full">
      <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main mb-2.5 tracking-[-0.01em]">
        {skill.name}
      </h3>
      <p className="text-[length:var(--text-body)] text-text-secondary flex-grow mb-5 max-w-[55ch]">
        {skill.description}
      </p>
      <p className="text-[length:var(--text-sm)] text-text-secondary pt-4 border-t border-line">
        {skill.keywords.join(' · ')}
      </p>
    </article>
  );
};

export default SkillCard;

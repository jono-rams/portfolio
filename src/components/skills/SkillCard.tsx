import type { Skill } from '@/lib/types';

type SkillCardProps = {
  skill: Skill;
};

/**
 * Renders a single technical capability block with a top hairline rule and borderless keyword list.
 */
const SkillCard = ({ skill }: SkillCardProps) => {
  return (
    <article className="pt-5 border-t border-line flex flex-col h-full">
      <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main mb-2 tracking-[-0.01em]">
        {skill.name}
      </h3>
      <p className="text-[length:var(--text-body)] text-text-secondary flex-grow mb-4">
        {skill.description}
      </p>
      <ul
        aria-label={`${skill.name} technologies`}
        className="flex flex-wrap gap-x-3.5 gap-y-1 text-[length:var(--text-sm)] text-text-secondary"
      >
        {skill.keywords.map((keyword) => (
          <li key={keyword}>{keyword}</li>
        ))}
      </ul>
    </article>
  );
};

export default SkillCard;

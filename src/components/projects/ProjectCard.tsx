'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Github } from '@/components/icons/BrandIcons';
import type { Project } from '@/lib/types';
import { trackProjectClick } from '@/lib/gtag';
import { siteClicked } from '@/lib/analytics';

type ProjectCardProps = {
  project: Project;
  isPriority?: boolean;
};

/**
 * Renders a single portfolio project with borderless media framing, full-card clickable primary target,
 * visible outbound cue, and optional independent source link.
 */
const ProjectCard = ({ project, isPriority = false }: ProjectCardProps) => {
  const primaryUrl = project.liveUrl || project.githubUrl;
  const hasSecondarySource = Boolean(project.liveUrl && project.githubUrl);

  const handleLinkClick = () => {
    trackProjectClick(project.title);
    siteClicked(project);
  };

  return (
    <article className="relative flex flex-col group">
      <div className="relative aspect-[16/9] w-full rounded-lg bg-surface overflow-hidden mb-4">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} preview`}
            fill
            className="object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            priority={isPriority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-[length:var(--text-sm)] text-text-secondary">
            <span>{project.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-grow">
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main tracking-[-0.01em] group-hover:text-accent transition-colors duration-200">
            {primaryUrl ? (
              <a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          {primaryUrl && (
            <ArrowUpRight
              className="w-4 h-4 text-accent shrink-0"
              aria-hidden="true"
            />
          )}
        </div>

        <p className="text-[length:var(--text-body)] text-text-secondary flex-grow mb-4">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-3 border-t border-line">
          <ul
            aria-label="Technologies used"
            className="flex flex-wrap gap-x-3 gap-y-1 text-[length:var(--text-sm)] text-text-secondary"
          >
            {project.techStack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          {hasSecondarySource && project.githubUrl && (
            <a
              onClick={handleLinkClick}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 text-[length:var(--text-sm)] font-medium text-text-secondary hover:text-text-main transition-colors duration-200 shrink-0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;

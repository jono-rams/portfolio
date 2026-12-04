'use client';

import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/lib/types';
import { trackProjectClick } from '@/lib/gtag';
import { siteClicked } from '@/lib/analytics';

type ProjectCardProps = {
  project: Project;
  isPriority?: boolean;
};

/**
 * Renders a single portfolio project with framed media, description, tech stack line, and outbound links.
 */
const ProjectCard = ({ project, isPriority = false }: ProjectCardProps) => {
  const liveLinkText = project.category === 'Python' ? 'Package site' : 'Live site';

  const handleLinkClick = () => {
    trackProjectClick(project.title);
    siteClicked(project);
  };

  return (
    <article className="bg-surface border border-line rounded-lg flex flex-col group overflow-hidden transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-line-strong">
      <div className="relative aspect-[16/9] w-full bg-surface-subtle overflow-hidden border-b border-line">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            fill
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            priority={isPriority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-[length:var(--text-sm)] text-text-secondary">
            <p>Preview unavailable</p>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main tracking-[-0.01em]">
            {project.title}
          </h3>
          <span className="text-[length:var(--text-sm)] text-text-secondary shrink-0">
            {project.category}
          </span>
        </div>

        <p className="text-[length:var(--text-body)] text-text-secondary flex-grow mb-5">
          {project.description}
        </p>

        <p className="text-[length:var(--text-sm)] text-text-secondary mb-5">
          {project.techStack.join(' · ')}
        </p>

        <div className="mt-auto flex items-center gap-5 pt-4 border-t border-line text-[length:var(--text-sm)] font-medium">
          {project.githubUrl && (
            <a
              onClick={handleLinkClick}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-text-secondary hover:text-text-main transition-colors duration-200"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>Source</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              onClick={handleLinkClick}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:text-accent-hover transition-colors duration-200"
            >
              <span>{liveLinkText}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;

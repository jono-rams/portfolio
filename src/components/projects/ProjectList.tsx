'use client';

import { useState } from 'react';
import type { Project } from '@/lib/types';
import ProjectCard from './ProjectCard';

type ProjectListProps = {
  projects: Project[];
};

const CATEGORIES = ['All', 'Web', 'Python', 'C++', 'API'] as const;

/**
 * Filterable project gallery using a connected segmented control.
 */
const ProjectList = ({ projects }: ProjectListProps) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects = projects.filter(
    (project) => activeFilter === 'All' || project.category === activeFilter
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center p-1 rounded-lg bg-surface-subtle border border-line"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-1.5 rounded-md text-[length:var(--text-sm)] font-medium transition-[background-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-surface text-text-main shadow-xs'
                    : 'text-text-secondary hover:text-text-main'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-[length:var(--text-sm)] text-text-secondary tabular-nums">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              isPriority={index < 3}
            />
          ))}
        </div>
      ) : (
        <p className="text-[length:var(--text-body)] text-text-secondary py-12">
          No projects found in this category yet.
        </p>
      )}
    </div>
  );
};

export default ProjectList;

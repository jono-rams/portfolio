'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Project } from '@/lib/types';
import CustomButton from '@/components/ui/CustomButton';
import ProjectCard from './ProjectCard';

type ProjectListProps = {
  projects: Project[];
};

const CATEGORIES = ['All', 'Web', 'Python', 'C++', 'API'] as const;
const INITIAL_VISIBLE_COUNT = 6;

/**
 * Filterable project gallery synced to the URL (?category=) with a "Show more" cap.
 */
const ProjectList = ({ projects }: ProjectListProps) => {
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && CATEGORIES.some((c) => c.toLowerCase() === param.toLowerCase())) {
      const matched = CATEGORIES.find((c) => c.toLowerCase() === param.toLowerCase())!;
      setActiveFilter(matched);
    } else {
      setActiveFilter('All');
    }
  }, [searchParams]);

  const handleFilterChange = (category: string) => {
    setActiveFilter(category);
    setShowAll(false);
    const url = new URL(window.location.href);
    if (category === 'All') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', category);
    }
    window.history.replaceState(null, '', url.toString());
  };

  const filteredProjects = projects.filter(
    (project) => activeFilter === 'All' || project.category === activeFilter
  );

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMore = filteredProjects.length > INITIAL_VISIBLE_COUNT && !showAll;

  return (
    <div>
      <div className="mb-10">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(category)}
                className={`min-h-[36px] px-4 py-1.5 rounded-md text-[length:var(--text-sm)] font-medium transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isSelected
                    ? 'bg-surface-subtle text-text-main'
                    : 'text-text-secondary hover:text-text-main'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                isPriority={index < 3}
              />
            ))}
          </div>

          {hasMore && (
            <div className="mt-12">
              <CustomButton
                variant="secondary"
                onClick={() => setShowAll(true)}
              >
                Show more projects
              </CustomButton>
            </div>
          )}
        </>
      ) : (
        <p className="text-[length:var(--text-body)] text-text-secondary py-10">
          No projects in this category.
        </p>
      )}
    </div>
  );
};

export default ProjectList;

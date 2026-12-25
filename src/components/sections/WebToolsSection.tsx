'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export type WebTool = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  url: string;
  subdomain: string;
  techStack: string[];
  highlights: string[];
};

export const FREE_WEB_TOOLS: WebTool[] = [
  {
    slug: 'subforge',
    title: 'SubForge',
    summary: 'Subtitle conversion and timing toolkit',
    description:
      'Convert, shift, merge, clean, and burn SRT, VTT, ASS, and SBV captions locally in the browser without uploading files.',
    url: 'https://sub.jono-rams.work',
    subdomain: 'sub.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'FFmpeg'],
    highlights: [
      'Convert between SRT, VTT, ASS, and SBV formats locally',
      'Shift timestamps, merge tracks, and clean formatting artifacts',
      'Runs completely inside the browser with no file uploads',
    ],
  },
  {
    slug: 'lutforge',
    title: 'LUTForge',
    summary: '3D LUT inspector and WebGL2 previewer',
    description:
      'Convert, inspect, and preview .cube, .3dl, HaldCLUT, and Strip PNG color grading files in real time with WebGL2.',
    url: 'https://lut.jono-rams.work',
    subdomain: 'lut.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'WebGL2', 'Tailwind CSS'],
    highlights: [
      'Real-time WebGL2 split-screen grading preview',
      'Translate between .cube, .3dl, HaldCLUT, and Strip PNG',
      'Inspect 3D color cubes directly in the browser',
    ],
  },
  {
    slug: 'trackforge',
    title: 'TrackForge',
    summary: 'GPS and fitness track editor',
    description:
      'Convert, merge, split, repair, and scrub home privacy zones from FIT, GPX, TCX, KML, and GeoJSON files locally.',
    url: 'https://track.jono-rams.work',
    subdomain: 'track.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'Leaflet', 'Tailwind CSS'],
    highlights: [
      'Scrub home start and finish zones before sharing activities',
      'Merge, split, and repair FIT, GPX, TCX, KML, and GeoJSON',
      'Interactive Leaflet map inspection with no server storage',
    ],
  },
  {
    slug: 'opsforge',
    title: 'OpsForge',
    summary: 'DevOps configuration translator',
    description:
      'Convert Docker, Kubernetes, Podman, Nginx, Caddyfile, Traefik, .env, Cron, and systemd timer configs locally.',
    url: 'https://ops.jono-rams.work',
    subdomain: 'ops.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'CodeMirror', 'Tailwind CSS'],
    highlights: [
      'Translate Docker, Kubernetes, Podman, Nginx, Caddyfile, and Traefik configs',
      'Validate Cron expressions, systemd timers, and .env files',
      'Executes locally so secrets stay on your machine',
    ],
  },
];

type WebToolsSectionProps = {
  variant?: 'grid' | 'interactive';
};

/**
 * Renders the "Free web tools" showcase linking to the four jono-rams.work utility subdomains.
 * Supports a URL-synced interactive workbench for the homepage and clickable cards for /projects.
 */
export default function WebToolsSection({ variant = 'grid' }: WebToolsSectionProps) {
  const searchParams = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (variant !== 'interactive') return;
    const toolParam = searchParams.get('tool')?.toLowerCase();
    if (!toolParam) return;
    const foundIndex = FREE_WEB_TOOLS.findIndex((t) => t.slug === toolParam);
    if (foundIndex !== -1) {
      setActiveIndex(foundIndex);
    }
  }, [searchParams, variant]);

  const handleSelectTool = (index: number) => {
    setActiveIndex(index);
    const slug = FREE_WEB_TOOLS[index].slug;
    const url = new URL(window.location.href);
    url.searchParams.set('tool', slug);
    window.history.replaceState(null, '', url.toString());
  };

  const activeTool = FREE_WEB_TOOLS[activeIndex];

  if (variant === 'interactive') {
    return (
      <section id="web-tools" className="py-16 sm:py-20 border-t border-line">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="mb-10">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
              Free web tools
            </h2>
            <p className="text-[length:var(--text-body)] text-text-secondary mt-2 max-w-[60ch]">
              Browser utilities that run locally on your device without file uploads.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-lg overflow-hidden bg-surface">
            <div
              role="tablist"
              aria-label="Free web tools"
              className="lg:col-span-5 divide-y divide-line lg:border-r lg:border-line"
            >
              {FREE_WEB_TOOLS.map((tool, index) => {
                const isSelected = index === activeIndex;

                return (
                  <button
                    key={tool.slug}
                    type="button"
                    role="tab"
                    id={`tool-tab-${tool.slug}`}
                    aria-selected={isSelected}
                    aria-controls={`tool-panel-${tool.slug}`}
                    onClick={() => handleSelectTool(index)}
                    className={`w-full text-left px-6 py-5 flex items-center justify-between gap-4 transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                      isSelected
                        ? 'bg-surface-subtle text-text-main'
                        : 'bg-surface text-text-secondary hover:bg-surface-subtle/60 hover:text-text-main'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block font-display text-[length:var(--text-body)] font-semibold text-text-main">
                        {tool.title}
                      </span>
                      <span className="block text-[length:var(--text-sm)] text-text-secondary mt-0.5">
                        {tool.summary}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                        isSelected ? 'text-accent' : 'text-text-secondary/50'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`tool-panel-${activeTool.slug}`}
              aria-labelledby={`tool-tab-${activeTool.slug}`}
              className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-surface"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-line">
                  <h3 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] text-text-main">
                    {activeTool.title}
                  </h3>
                  <span className="text-[length:var(--text-sm)] text-text-secondary">
                    {activeTool.subdomain}
                  </span>
                </div>

                <p className="text-[length:var(--text-body)] text-text-secondary mt-5 max-w-[60ch]">
                  {activeTool.description}
                </p>

                <ul className="mt-5 space-y-2 text-[length:var(--text-body)] text-text-main list-disc pl-5 marker:text-text-secondary">
                  {activeTool.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <ul
                  aria-label="Technologies used"
                  className="flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--text-sm)] text-text-secondary"
                >
                  {activeTool.techStack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <a
                  href={activeTool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[length:var(--text-body)] text-accent hover:text-accent-hover transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Open {activeTool.title}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="web-tools" className="py-16 sm:py-20 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="mb-10">
          <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.15] text-text-main">
            Free web tools
          </h2>
          <p className="text-[length:var(--text-body)] text-text-secondary mt-2 max-w-[60ch]">
            Browser utilities that run locally on your device without file uploads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FREE_WEB_TOOLS.map((tool) => (
            <a
              key={tool.slug}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg bg-surface hover:bg-surface-subtle p-6 sm:p-7 flex flex-col h-full transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main group-hover:text-accent transition-colors duration-200">
                  {tool.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-[length:var(--text-sm)] font-medium text-accent shrink-0">
                  <span>{tool.subdomain}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <p className="text-[length:var(--text-body)] text-text-secondary flex-grow mb-5 max-w-[58ch]">
                {tool.description}
              </p>

              <ul
                aria-label="Technologies used"
                className="flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--text-sm)] text-text-secondary"
              >
                {tool.techStack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

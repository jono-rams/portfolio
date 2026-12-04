'use client';

import { useState } from 'react';
import { ArrowUpRight, Captions, Compass, Palette, Terminal } from 'lucide-react';

export type WebTool = {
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
    title: 'SubForge',
    summary: 'Browser-first subtitle conversion and timing toolkit',
    description:
      'Browser-first subtitle toolkit for converting, shifting, merging, cleaning, and burning SRT, VTT, ASS, and SBV captions with zero uploads required.',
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
    title: 'LUTForge',
    summary: 'Client-side 3D LUT inspector and WebGL2 previewer',
    description:
      'Client-side 3D LUT converter, inspector, and WebGL2 before/after previewer supporting .cube, .3dl, HaldCLUT, and Strip PNG color grading workflows.',
    url: 'https://lut.jono-rams.work',
    subdomain: 'lut.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'WebGL2', 'Tailwind CSS'],
    highlights: [
      'Real-time WebGL2 split-screen grading preview',
      'Translate between .cube, .3dl, HaldCLUT, and Strip PNG',
      'Inspect 3D color cubes without leaving the browser',
    ],
  },
  {
    title: 'TrackForge',
    summary: 'Privacy-first GPS and fitness track editor',
    description:
      'Privacy-first GPS and fitness track toolkit to convert, merge, split, repair, and scrub home privacy zones from FIT, GPX, TCX, KML, and GeoJSON files locally.',
    url: 'https://track.jono-rams.work',
    subdomain: 'track.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'Leaflet', 'Tailwind CSS'],
    highlights: [
      'Scrub home start and finish zones before sharing activities',
      'Merge, split, and repair FIT, GPX, TCX, KML, and GeoJSON',
      'Interactive Leaflet map inspection with zero server storage',
    ],
  },
  {
    title: 'OpsForge',
    summary: 'Client-side DevOps configuration translator',
    description:
      'Client-side DevOps config translator for converting Docker, Kubernetes, Podman, Nginx, Caddyfile, Traefik, .env, Cron, and systemd timers with zero secret leakage.',
    url: 'https://ops.jono-rams.work',
    subdomain: 'ops.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'CodeMirror', 'Tailwind CSS'],
    highlights: [
      'Translate Docker, Kubernetes, Podman, Nginx, Caddyfile, and Traefik configs',
      'Validate Cron expressions, systemd timers, and .env files',
      'Everything executes locally so secrets never leave your machine',
    ],
  },
];

const TOOL_ICONS = {
  SubForge: Captions,
  LUTForge: Palette,
  TrackForge: Compass,
  OpsForge: Terminal,
} as const;

type WebToolsSectionProps = {
  variant?: 'grid' | 'interactive';
};

/**
 * Renders the "Free web tools" showcase linking to the four jono-rams.work utility subdomains.
 * Supports an interactive workbench layout for the homepage and a 2x2 ruled grid for /projects.
 */
export default function WebToolsSection({ variant = 'grid' }: WebToolsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTool = FREE_WEB_TOOLS[activeIndex];
  const ActiveIcon = TOOL_ICONS[activeTool.title as keyof typeof TOOL_ICONS] ?? Terminal;

  if (variant === 'interactive') {
    return (
      <section id="web-tools" className="py-20 sm:py-24 border-t border-line">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.12] text-text-main">
              Free web tools
            </h2>
            <p className="text-[length:var(--text-body)] text-text-secondary mt-3 max-w-[60ch]">
              Fast, privacy-first browser utilities that run locally on your device with zero uploads.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-line rounded-lg overflow-hidden bg-surface">
            <div
              role="tablist"
              aria-label="Free web tools"
              className="lg:col-span-5 divide-y divide-line border-b lg:border-b-0 lg:border-r border-line"
            >
              {FREE_WEB_TOOLS.map((tool, index) => {
                const isSelected = index === activeIndex;
                const Icon = TOOL_ICONS[tool.title as keyof typeof TOOL_ICONS] ?? Terminal;

                return (
                  <button
                    key={tool.title}
                    type="button"
                    role="tab"
                    id={`tool-tab-${tool.title.toLowerCase()}`}
                    aria-selected={isSelected}
                    aria-controls={`tool-panel-${tool.title.toLowerCase()}`}
                    onClick={() => setActiveIndex(index)}
                    className={`w-full text-left px-6 py-5 flex items-start gap-4 transition-[background-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
                      isSelected
                        ? 'bg-surface-subtle text-text-main'
                        : 'bg-surface text-text-secondary hover:bg-surface-subtle/60 hover:text-text-main'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mt-0.5 shrink-0 transition-colors duration-200 ${
                        isSelected ? 'text-accent' : 'text-text-secondary'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block font-display text-[length:var(--text-body)] font-semibold text-text-main">
                        {tool.title}
                      </span>
                      <span className="block text-[length:var(--text-sm)] text-text-secondary mt-0.5">
                        {tool.summary}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`tool-panel-${activeTool.title.toLowerCase()}`}
              aria-labelledby={`tool-tab-${activeTool.title.toLowerCase()}`}
              className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between bg-surface"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-line">
                  <div className="flex items-center gap-3">
                    <ActiveIcon className="w-5 h-5 text-accent" aria-hidden="true" />
                    <h3 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] text-text-main">
                      {activeTool.title}
                    </h3>
                  </div>
                  <span className="text-[length:var(--text-sm)] text-text-secondary">
                    {activeTool.subdomain}
                  </span>
                </div>

                <p className="text-[length:var(--text-body)] text-text-secondary mt-6 max-w-[60ch]">
                  {activeTool.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-[length:var(--text-body)] text-text-main">
                  {activeTool.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[length:var(--text-sm)] text-text-secondary">
                  {activeTool.techStack.join(' · ')}
                </p>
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
    <section id="web-tools" className="py-20 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-[length:var(--text-heading)] font-bold tracking-[-0.03em] leading-[1.12] text-text-main">
            Free web tools
          </h2>
          <p className="text-[length:var(--text-body)] text-text-secondary mt-3 max-w-[60ch]">
            Fast, privacy-first browser utilities that run locally with zero uploads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line rounded-lg overflow-hidden">
          {FREE_WEB_TOOLS.map((tool) => {
            const Icon = TOOL_ICONS[tool.title as keyof typeof TOOL_ICONS] ?? Terminal;

            return (
              <article
                key={tool.title}
                className="bg-surface p-7 sm:p-8 flex flex-col h-full transition-colors duration-200 hover:bg-surface-subtle/40"
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-[length:var(--text-body)] font-semibold text-text-main">
                      {tool.title}
                    </h3>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[length:var(--text-sm)] font-medium text-accent hover:text-accent-hover transition-colors duration-200"
                  >
                    <span>{tool.subdomain}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <p className="text-[length:var(--text-body)] text-text-secondary flex-grow mb-6 max-w-[58ch]">
                  {tool.description}
                </p>

                <p className="text-[length:var(--text-sm)] text-text-secondary pt-4 border-t border-line">
                  {tool.techStack.join(' · ')}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

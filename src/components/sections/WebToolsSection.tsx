import { ArrowUpRight } from 'lucide-react';

export type WebTool = {
  title: string;
  description: string;
  url: string;
  subdomain: string;
  techStack: string[];
};

export const FREE_WEB_TOOLS: WebTool[] = [
  {
    title: 'SubForge',
    description:
      'Browser-first subtitle toolkit for converting, shifting, merging, cleaning, and burning SRT, VTT, ASS, and SBV captions with zero uploads required.',
    url: 'https://sub.jono-rams.work',
    subdomain: 'sub.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'FFmpeg'],
  },
  {
    title: 'LUTForge',
    description:
      'Client-side 3D LUT converter, inspector, and WebGL2 before/after previewer supporting .cube, .3dl, HaldCLUT, and Strip PNG color grading workflows.',
    url: 'https://lut.jono-rams.work',
    subdomain: 'lut.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'WebGL2', 'Tailwind CSS'],
  },
  {
    title: 'TrackForge',
    description:
      'Privacy-first GPS and fitness track toolkit to convert, merge, split, repair, and scrub home privacy zones from FIT, GPX, TCX, KML, and GeoJSON files locally.',
    url: 'https://track.jono-rams.work',
    subdomain: 'track.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'Leaflet', 'Tailwind CSS'],
  },
  {
    title: 'OpsForge',
    description:
      'Client-side DevOps config translator for converting Docker, Kubernetes, Podman, Nginx, Caddyfile, Traefik, .env, Cron, and systemd timers with zero secret leakage.',
    url: 'https://ops.jono-rams.work',
    subdomain: 'ops.jono-rams.work',
    techStack: ['Astro', 'React', 'TypeScript', 'CodeMirror', 'Tailwind CSS'],
  },
];

/**
 * Renders the "Free Web Tools" section linking to the four jono-rams.work tool subdomains.
 */
export default function WebToolsSection() {
  return (
    <section id="web-tools" className="py-12 mt-8 border-t border-white/10">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">Free Web Tools</h2>
        <p className="text-text-secondary mt-2">
          Fast, privacy-first browser utilities hosted on subdomains of jono-rams.work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {FREE_WEB_TOOLS.map((tool) => (
          <div
            key={tool.title}
            className="bg-surface p-6 rounded-lg shadow-lg flex flex-col h-full"
          >
            <h3 className="text-2xl font-bold text-accent mb-2">{tool.title}</h3>
            <p className="text-text-secondary flex-grow mb-4">{tool.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {tool.techStack.map((tech) => (
                <span
                  key={tech}
                  className="bg-primary bg-opacity-20 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-4 pt-4 border-t border-white/10">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-text-secondary hover:text-accent transition-colors"
              >
                <ArrowUpRight size={20} />
                <span>{tool.subdomain}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

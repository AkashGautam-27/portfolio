import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/projects';
import { Reveal } from './Reveal';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI Systems'];

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveNodeIndex(0);
  };

  return (
    <section id="projects" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-400">Featured Projects</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance sm:text-4xl">
                Production platforms &amp; multi-agent AI builds
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects by domain"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-[#111114] p-1"
            >
              {CATEGORIES.map((category) => {
                const isSelected = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={isSelected}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${isSelected
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100'
                      }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const imgFailed = failedImages[project.id];
            return (
              <Reveal key={project.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800/90 bg-[#111114] transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700">
                  {/* Visual Preview Container */}
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    aria-label={`Inspect ${project.title} architecture and live preview`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800/80 bg-[#0D0D10] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#0E1320] to-[#09090B] p-6 text-center">
                        <Layers className="h-8 w-8 text-blue-400" aria-hidden="true" />
                        <p className="mt-3 font-display text-base font-semibold text-zinc-100">
                          {project.title}
                        </p>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent opacity-60 transition-opacity duration-200 group-hover:opacity-80"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-zinc-950/85 px-2.5 py-1 text-xs font-medium text-zinc-100 backdrop-blur-sm border border-zinc-800">
                      <span>Interactive Preview</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        {project.category}
                        <span className="mx-2 text-zinc-600" aria-hidden="true">
                          ·
                        </span>
                        <span>{project.subtitle}</span>
                      </p>

                      <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-50">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      {/* Clean Typographic Tech Stack */}
                      <p className="mt-4 font-mono text-xs text-blue-400/90">
                        {project.techStack.join(' · ')}
                      </p>
                    </div>

                    {/* Action Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-800/80 pt-5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/90 bg-zinc-900/70 px-4 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => openProjectModal(project)}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${project.liveUrl
                          ? 'border border-zinc-800 bg-[#0D0D10] text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800 hover:text-white'
                          : 'bg-blue-600 text-white font-semibold hover:bg-blue-500'
                          }`}
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Architecture</span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study & Live Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111114] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-6 py-5">
              <div>
                <p className="text-xs font-medium text-blue-400">
                  {selectedProject.category} · {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-zinc-50"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {selectedProject.liveDemoMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-zinc-800 bg-[#09090B] p-3.5"
                  >
                    <p className="text-xs text-zinc-500">{metric.label}</p>
                    <p className="mt-1 font-display text-sm font-semibold text-zinc-100">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-100">
                  System Architecture
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {selectedProject.architectureSummary}
                </p>
              </div>

              {/* Interactive Flow Simulator */}
              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-100">
                  Interactive Execution Flow
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {selectedProject.interactiveNodes.map((node, i) => {
                    const active = i === activeNodeIndex;
                    return (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setActiveNodeIndex(i)}
                        className={`rounded-lg border p-3 text-left transition-colors ${active
                          ? 'border-blue-500/70 bg-blue-600/10 text-zinc-100'
                          : 'border-zinc-800 bg-[#09090B] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                          }`}
                      >
                        <p className="font-mono text-xs font-semibold text-blue-400">{node.step}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                          {node.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-100">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="text-sm text-zinc-400">
                      <span className="mr-2 text-blue-400" aria-hidden="true">
                        —
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-5">
                <p className="font-mono text-xs text-zinc-400">
                  Stack: {selectedProject.techStack.join(' · ')}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/90 bg-zinc-900/70 px-4 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Repository</span>
                  </a>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

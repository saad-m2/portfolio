import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, BookOpen, Github, Star } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Desktop & Systems',
  'Hackathons',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const featuredProjects = useMemo(() => filtered.filter((p) => p.featured), [filtered]);
  const archiveProjects = useMemo(() => filtered.filter((p) => !p.featured), [filtered]);

  return (
    <section id="projects" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p
              className="font-mono-tech text-xs uppercase tracking-[0.2em]"
              style={{ color: 'var(--accent)' }}
            >
              01 / Selected Works
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-4xl">
              Systems, products &{' '}
              <span className="font-serif-editorial font-normal italic" style={{ color: 'var(--accent)' }}>
                applied AI
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--fg-muted)' }}>
              Every project below is clickable for a full engineering case study — covering the
              problem, architecture, and technical trade-offs.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(category)).length;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono-tech text-xs transition-colors"
                  style={{
                    backgroundColor: isActive ? 'var(--fg)' : 'var(--bg-elevated)',
                    color: isActive ? 'var(--bg)' : 'var(--fg-muted)',
                    borderColor: isActive ? 'var(--fg)' : 'var(--border)',
                  }}
                >
                  <span>{category}</span>
                  <span className="opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Editorial Bento Grid */}
        {featuredProjects.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredProjects.map((project, index) => {
              const isHeroCard = activeCategory === 'All' && index === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-xl border border-hairline p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] sm:p-7 ${
                    isHeroCard ? 'md:col-span-2' : ''
                  }`}
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <div>
                    {/* Top metadata */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono-tech text-[11px]"
                          style={{ color: 'var(--fg-subtle)' }}
                        >
                          {project.year} · {project.context}
                        </span>
                        {project.award && (
                          <span
                            className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono-tech text-[10px] font-medium"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              borderColor: 'var(--accent-border)',
                              color: 'var(--accent)',
                            }}
                          >
                            <Award className="h-3 w-3" />
                            {project.award}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {project.stars && (
                          <span
                            className="inline-flex items-center gap-1 font-mono-tech text-[11px]"
                            style={{ color: 'var(--fg-subtle)' }}
                          >
                            <Star className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                            {project.stars}
                          </span>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${project.title} GitHub repository`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline transition-colors hover:border-[var(--accent)]"
                            style={{ color: 'var(--fg-muted)' }}
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title + Content */}
                    <div className={isHeroCard ? 'mt-5 grid gap-6 lg:grid-cols-12' : 'mt-5'}>
                      <div className={isHeroCard ? 'lg:col-span-7' : ''}>
                        <div className="flex items-baseline gap-2">
                          <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" style={{ color: 'var(--accent)' }} />
                        </div>
                        <p
                          className="mt-1 font-serif-editorial text-lg italic"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          {project.subtitle}
                        </p>
                        <p
                          className="mt-3.5 text-sm leading-relaxed"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          {project.summary}
                        </p>
                      </div>

                      {/* Flagship Architecture Callout (Only on full-width hero card) */}
                      {isHeroCard && (
                        <div
                          className="flex flex-col justify-between rounded-lg border border-hairline p-4 lg:col-span-5"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          <div>
                            <div
                              className="font-mono-tech text-[10px] uppercase tracking-widest"
                              style={{ color: 'var(--accent)' }}
                            >
                              Architecture Snapshot
                            </div>
                            <ul className="mt-3 space-y-2">
                              {project.highlights.slice(0, 3).map((hl) => (
                                <li
                                  key={hl}
                                  className="flex items-start gap-2 text-xs leading-relaxed"
                                  style={{ color: 'var(--fg-muted)' }}
                                >
                                  <span style={{ color: 'var(--accent)' }}>→</span>
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {project.metrics && (
                            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-hairline pt-3">
                              {project.metrics.map((m) => (
                                <div key={m.label}>
                                  <div
                                    className="font-mono-tech text-[10px]"
                                    style={{ color: 'var(--fg-subtle)' }}
                                  >
                                    {m.label}
                                  </div>
                                  <div className="font-mono-tech text-xs font-medium">
                                    {m.value}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, isHeroCard ? 8 : 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded px-2 py-0.5 font-mono-tech text-[11px]"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.stack.length > (isHeroCard ? 8 : 5) && (
                        <span
                          className="rounded px-1.5 py-0.5 font-mono-tech text-[11px]"
                          style={{ color: 'var(--fg-subtle)' }}
                        >
                          +{project.stack.length - (isHeroCard ? 8 : 5)}
                        </span>
                      )}
                    </div>

                    <span
                      className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium transition-colors group-hover:text-[var(--accent)]"
                      style={{ color: 'var(--fg-subtle)' }}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Minimalist Index Archive for Additional Projects (Rauno-inspired) */}
        {archiveProjects.length > 0 && (
          <div className="mt-14">
            <div className="mb-4 flex items-center justify-between">
              <h3
                className="font-mono-tech text-xs uppercase tracking-[0.18em]"
                style={{ color: 'var(--fg-subtle)' }}
              >
                Additional Experiments & Pipelines
              </h3>
              <span className="font-mono-tech text-[11px]" style={{ color: 'var(--fg-subtle)' }}>
                Click any row for details
              </span>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-hairline">
              {archiveProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group grid cursor-pointer grid-cols-1 items-center gap-3 py-4 transition-colors hover:bg-[var(--bg-elevated)] sm:grid-cols-12 sm:px-3"
                >
                  <div className="font-mono-tech text-xs sm:col-span-1" style={{ color: 'var(--fg-subtle)' }}>
                    {project.year}
                  </div>
                  <div className="sm:col-span-4">
                    <div className="font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                      {project.title}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--fg-subtle)' }}>
                      {project.subtitle}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:col-span-5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded px-2 py-0.5 font-mono-tech text-[10px]"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-end gap-3 sm:col-span-2">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono-tech text-xs transition-colors hover:text-[var(--accent)]"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

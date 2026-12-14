import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, CheckCircle2, Github, Layers, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Slide-over Case Study Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-hairline-strong shadow-2xl"
            style={{ backgroundColor: 'var(--bg)' }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between border-b border-hairline px-6 py-4"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--fg-subtle)' }}>
                <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                <span>Case Study</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline transition-colors hover:border-[var(--border-strong)]"
                style={{ color: 'var(--fg-muted)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded px-2 py-0.5 font-mono-tech text-[11px]"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
                >
                  {project.context}
                </span>
                {project.award && (
                  <span
                    className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono-tech text-[11px] font-medium"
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

              <h2
                id="project-modal-title"
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 font-serif-editorial text-xl italic" style={{ color: 'var(--accent)' }}>
                {project.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                {project.summary}
              </p>

              {/* Metrics Strip */}
              {project.metrics && project.metrics.length > 0 && (
                <div
                  className="mt-6 grid grid-cols-3 divide-x divide-[var(--border)] rounded-lg border border-hairline"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  {project.metrics.map((m) => (
                    <div key={m.label} className="px-4 py-3">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider" style={{ color: 'var(--fg-subtle)' }}>
                        {m.label}
                      </div>
                      <div className="mt-1 font-mono-tech text-sm font-medium" style={{ color: 'var(--fg)' }}>
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Challenge & Architecture */}
              <div className="mt-8 space-y-6">
                <div className="border-t border-hairline pt-6">
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                    01 / The Engineering Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                    {project.challenge}
                  </p>
                </div>

                <div className="border-t border-hairline pt-6">
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                    02 / Architecture & Solution
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                    {project.architecture}
                  </p>
                </div>

                <div className="border-t border-hairline pt-6">
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                    03 / Key Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-hairline pt-6">
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                    04 / Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline px-2.5 py-1 font-mono-tech text-xs"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div
              className="flex items-center justify-between gap-4 border-t border-hairline px-6 py-4"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="font-mono-tech text-xs" style={{ color: 'var(--fg-subtle)' }}>
                  Academic course repository (private)
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-hairline px-3.5 py-2 font-mono-tech text-xs transition-colors hover:border-[var(--border-strong)]"
                style={{ color: 'var(--fg-muted)' }}
              >
                ESC to close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

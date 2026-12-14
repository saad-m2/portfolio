import { motion } from 'framer-motion';
import { BookMarked, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { EXPERIENCE, PROFILE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Left Column: Section Heading + Education */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p
                className="font-mono-tech text-xs uppercase tracking-[0.2em]"
                style={{ color: 'var(--accent)' }}
              >
                02 / Experience & Academics
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Production ML,{' '}
                <span
                  className="font-serif-editorial font-normal italic"
                  style={{ color: 'var(--accent)' }}
                >
                  teaching
                </span>{' '}
                & research foundations
              </h2>
              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--fg-muted)' }}>
                Combining hands-on machine learning and backend engineering in industry with
                university teaching and formal program-analysis study at Saarland University.
              </p>

              {/* Education Card */}
              <div
                className="mt-8 rounded-xl border border-hairline p-6"
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </span>
                  <span className="font-mono-tech text-[11px]" style={{ color: 'var(--fg-subtle)' }}>
                    {PROFILE.education.period}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  {PROFILE.education.institution}
                </h3>
                <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
                  {PROFILE.education.degree}
                </p>
                <p className="mt-0.5 font-mono-tech text-xs" style={{ color: 'var(--fg-subtle)' }}>
                  {PROFILE.education.location}
                </p>

                <div className="mt-5 border-t border-hairline pt-4">
                  <div
                    className="font-mono-tech text-[10px] uppercase tracking-widest"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    Selected Coursework
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {PROFILE.education.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded px-2 py-0.5 font-mono-tech text-[10px]"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Brittany Chiang-inspired Focus-Hover Experience Feed */}
          <div className="group/list space-y-5 lg:col-span-7">
            {EXPERIENCE.map((item, idx) => {
              const Icon =
                item.type === 'Work'
                  ? Briefcase
                  : item.type === 'Teaching'
                    ? BookMarked
                    : Sparkles;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-xl border border-hairline p-6 transition-all duration-300 hover:!opacity-100 hover:border-[var(--accent-border)] lg:group-hover/list:opacity-55"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono-tech text-[11px]"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
                    >
                      <Icon className="h-3 w-3" />
                      {item.type}
                    </span>
                    <span className="font-mono-tech text-xs" style={{ color: 'var(--fg-subtle)' }}>
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-semibold tracking-tight sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--fg-muted)' }}>
                    {item.organization}{' '}
                    <span style={{ color: 'var(--fg-subtle)' }}>· {item.location}</span>
                  </p>

                  {/* Metrics Callouts (if any) */}
                  {item.metrics && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono-tech text-xs"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'var(--accent-border)',
                          }}
                        >
                          <span style={{ color: 'var(--fg-muted)' }}>{m.label}:</span>
                          <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded px-2 py-0.5 font-mono-tech text-[11px]"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-muted)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

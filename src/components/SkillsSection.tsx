import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { SKILL_GROUPS, SPOKEN_LANGUAGES } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p
            className="font-mono-tech text-xs uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            03 / Technical Capabilities
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tools & systems I{' '}
            <span
              className="font-serif-editorial font-normal italic"
              style={{ color: 'var(--accent)' }}
            >
              ship with
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--fg-muted)' }}>
            Spanning Python AI/RAG pipelines, full-stack TypeScript web & Electron apps, JVM/Kotlin
            systems, and automated testing infrastructure.
          </p>
        </div>

        {/* Architectural 1px Hairline Matrix */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-hairline md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const borderClasses = [
              idx % 2 === 1 ? 'md:border-l md:border-hairline' : '',
              idx >= 2 ? 'border-t border-hairline' : idx === 1 ? 'border-t border-hairline md:border-t-0' : '',
            ].join(' ');

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`p-6 sm:p-8 ${borderClasses}`}
                style={{ backgroundColor: 'var(--bg-elevated)' }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-widest"
                    style={{ color: 'var(--accent)' }}
                  >
                    {group.code}
                  </span>
                  <span className="font-mono-tech text-[11px]" style={{ color: 'var(--fg-subtle)' }}>
                    {group.items.length} tools
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold tracking-tight">{group.category}</h3>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hairline px-2.5 py-1 font-mono-tech text-xs transition-colors hover:border-[var(--accent-border)]"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg)' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Spoken Languages Bar */}
        <div
          className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-hairline p-6 sm:flex-row sm:items-center"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <div className="flex items-center gap-2.5">
            <Globe2 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <div>
              <div className="text-sm font-semibold">Spoken Languages</div>
              <div className="font-mono-tech text-[11px]" style={{ color: 'var(--fg-subtle)' }}>
                Multilingual communication across Europe & Asia
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {SPOKEN_LANGUAGES.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2 rounded-md border border-hairline px-3 py-1.5"
                style={{ backgroundColor: 'var(--bg-subtle)' }}
              >
                <span className="text-xs font-medium">{lang.name}</span>
                <span
                  className="font-mono-tech text-[11px] font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

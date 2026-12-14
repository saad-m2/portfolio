import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenPalette: (mode?: 'search' | 'terminal') => void;
}

export function Hero({ onOpenPalette }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-hairline"
    >
      {/* Subtle fading dot grid */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45"
        style={{
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 25%, black 20%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 25%, black 20%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        {/* Status + Coordinates bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3"
        >
          <div
            className="inline-flex items-center gap-2.5 rounded-full border border-hairline px-3.5 py-1.5 font-mono-tech text-[11px]"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg-muted)' }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ backgroundColor: 'var(--status)' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--status)' }}
              />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <div
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px]"
            style={{ color: 'var(--fg-subtle)' }}
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>{PROFILE.location}</span>
            <span className="hidden sm:inline">· 49.24° N, 6.99° E</span>
          </div>
        </motion.div>

        {/* Main Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p
            className="mb-4 font-mono-tech text-xs uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            {PROFILE.name} — {PROFILE.role}
          </p>

          <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
            {PROFILE.headlineLead}{' '}
            <span
              className="font-serif-editorial font-normal italic tracking-[-0.01em]"
              style={{ color: 'var(--accent)' }}
            >
              {PROFILE.headlineItalic}
            </span>{' '}
            {PROFILE.headlineTail}
          </h1>

          <p
            className="mt-7 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--fg-muted)' }}
          >
            {PROFILE.bio}
          </p>
        </motion.div>

        {/* Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--fg)',
              color: 'var(--bg)',
            }}
          >
            <span>Explore Projects</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-hairline-strong px-4 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent)]"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg)' }}
          >
            <Github className="h-4 w-4" />
            <span>github.com/{PROFILE.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </a>

          <button
            type="button"
            onClick={() => onOpenPalette('terminal')}
            className="inline-flex items-center gap-2 rounded-md border border-hairline px-4 py-2.5 font-mono-tech text-xs transition-colors hover:border-[var(--border-strong)]"
            style={{ backgroundColor: 'transparent', color: 'var(--fg-muted)' }}
          >
            <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span>Open Shell (~)</span>
          </button>
        </motion.div>

        {/* Architectural Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 border-t border-hairline pt-8 sm:mt-20 lg:grid-cols-4"
        >
          {PROFILE.heroStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-3 pr-5 ${
                idx > 0 ? 'lg:border-l lg:border-hairline lg:pl-6' : ''
              }`}
            >
              <div
                className="font-mono-tech text-2xl font-medium tracking-tight sm:text-3xl"
                style={{ color: 'var(--fg)' }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold tracking-wide" style={{ color: 'var(--fg)' }}>
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono-tech text-[11px]" style={{ color: 'var(--fg-subtle)' }}>
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

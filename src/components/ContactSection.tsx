import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onOpenPalette: (mode?: 'search' | 'terminal') => void;
}

export function ContactSection({ onOpenPalette }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="pt-20 pb-12 sm:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-2xl border border-hairline p-8 sm:p-12"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <p
            className="font-mono-tech text-xs uppercase tracking-[0.2em]"
            style={{ color: 'var(--accent)' }}
          >
            04 / Get in Touch
          </p>

          <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Let’s build something{' '}
            <span
              className="font-serif-editorial font-normal italic"
              style={{ color: 'var(--accent)' }}
            >
              reliable
            </span>{' '}
            together.
          </h2>

          <p
            className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--fg-muted)' }}
          >
            Currently based in {PROFILE.location} and open to Werkstudent positions, software &
            ML engineering internships, and thesis collaborations. Reach out directly via email or
            explore my code on GitHub.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-hairline-strong px-4 py-2.5 font-mono-tech text-xs transition-colors hover:border-[var(--accent)]"
              style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" style={{ color: 'var(--status)' }} />
                  <span style={{ color: 'var(--status)' }}>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" style={{ color: 'var(--fg-muted)' }} />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-hairline px-4 py-2.5 text-sm font-medium transition-colors hover:border-[var(--border-strong)]"
              style={{ color: 'var(--fg-muted)' }}
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Meta Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <div className="font-mono-tech text-xs" style={{ color: 'var(--fg-subtle)' }}>
            © {new Date().getFullYear()} {PROFILE.name} · Built with React, TypeScript & Tailwind
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenPalette('terminal')}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs transition-colors hover:text-[var(--accent)]"
              style={{ color: 'var(--fg-subtle)' }}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>Press ~ for shell</span>
            </button>

            <a
              href="#top"
              className="inline-flex items-center gap-1 font-mono-tech text-xs transition-colors hover:text-[var(--fg)]"
              style={{ color: 'var(--fg-subtle)' }}
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

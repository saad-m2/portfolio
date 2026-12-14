import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: (mode?: 'search' | 'terminal') => void;
}

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [timeStr, setTimeStr] = useState('');
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeStr(`${formatted} CET`);
      } catch {
        setTimeStr('Saarbrücken');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean,
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-40 border-b border-hairline backdrop-blur-md"
      style={{ backgroundColor: 'var(--bg-glass)' }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand + Live Clock */}
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md border border-hairline-strong font-serif-editorial text-base italic transition-colors group-hover:border-[var(--accent)]"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg)' }}
            >
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">{PROFILE.shortName}</span>
          </a>

          <span className="hidden h-4 w-px bg-[var(--border-strong)] md:inline-block" />

          <span
            className="hidden items-center gap-1.5 font-mono-tech text-[11px] tracking-wide md:inline-flex"
            style={{ color: 'var(--fg-subtle)' }}
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--status)' }}
            />
            DE · {timeStr}
          </span>
        </div>

        {/* Center Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className="relative rounded-md px-3 py-1.5 text-xs font-medium tracking-wide transition-colors"
                style={{
                  color: isActive ? 'var(--fg)' : 'var(--fg-muted)',
                  backgroundColor: isActive ? 'var(--bg-subtle)' : 'transparent',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenPalette('search')}
            className="inline-flex items-center gap-2 rounded-md border border-hairline px-2.5 py-1.5 font-mono-tech text-[11px] transition-colors hover:border-[var(--border-strong)]"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg-muted)' }}
            title="Open Command Palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
            <kbd
              className="rounded px-1 py-0.5 text-[10px]"
              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--fg-subtle)' }}
            >
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline transition-colors hover:border-[var(--border-strong)]"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg-muted)' }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline md:hidden"
            style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--fg-muted)' }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-hairline px-5 py-4 md:hidden"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium transition-colors"
                style={{ color: 'var(--fg-muted)' }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Github,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type Project,
} from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  mode: 'search' | 'terminal';
  theme: 'dark' | 'light';
  onModeChange: (mode: 'search' | 'terminal') => void;
  onClose: () => void;
  onToggleTheme: () => void;
  onSelectProject: (project: Project) => void;
}

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  action: () => void;
}

interface TerminalLine {
  id: number;
  kind: 'input' | 'output';
  text: string;
}

export function CommandPalette({
  open,
  mode,
  theme,
  onModeChange,
  onClose,
  onToggleTheme,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [termInput, setTermInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'output',
      text: `Saad Iqbal Malick — Interactive Portfolio Shell\nType "help" to list commands, or switch to Search above.`,
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const termEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  }, [open, mode]);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const items: PaletteItem[] = useMemo(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-projects',
        label: 'Jump to Projects',
        hint: '#projects',
        group: 'Navigation',
        action: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience & Education',
        hint: '#experience',
        group: 'Navigation',
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-skills',
        label: 'Jump to Technical Skills',
        hint: '#skills',
        group: 'Navigation',
        action: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact',
        hint: '#contact',
        group: 'Navigation',
        action: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      hint: p.stack.slice(0, 3).join(' · '),
      group: 'Projects',
      action: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'act-copy-email',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        group: 'Actions',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        hint: `github.com/${PROFILE.githubHandle}`,
        group: 'Actions',
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-theme',
        label: theme === 'dark' ? 'Switch to Light Paper Theme' : 'Switch to Obsidian Dark Theme',
        hint: 'Appearance',
        group: 'Actions',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...actionItems, ...navItems, ...projectItems];
  }, [onClose, onSelectProject, onToggleTheme, theme]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, Math.max(filteredItems.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
      e.preventDefault();
      filteredItems[selectedIndex].action();
    }
  };

  const runTerminalCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const nextId = Date.now();

    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output = '';
    switch (cmd) {
      case 'help':
        output = [
          'Available commands:',
          '  whoami       — Short bio & current focus',
          '  projects     — List all 9 shipped projects',
          '  experience   — Work & teaching timeline',
          '  skills       — Grouped engineering stack',
          '  education    — Saarland University details',
          '  contact      — Email & GitHub links',
          '  theme        — Toggle dark / light theme',
          '  clear        — Clear terminal buffer',
        ].join('\n');
        break;
      case 'whoami':
        output = `${PROFILE.name} (${PROFILE.location})\n${PROFILE.role}\n\n${PROFILE.bio}`;
        break;
      case 'projects':
        output = PROJECTS.map(
          (p, i) =>
            `${String(i + 1).padStart(2, '0')}. ${p.title}${p.award ? ` [${p.award}]` : ''} — ${p.subtitle}`,
        ).join('\n');
        break;
      case 'experience':
        output = EXPERIENCE.map(
          (e) => `• ${e.role} @ ${e.organization} (${e.period})`,
        ).join('\n');
        break;
      case 'skills':
        output = SKILL_GROUPS.map(
          (g) => `[${g.category}]\n  ${g.items.join(', ')}`,
        ).join('\n\n');
        break;
      case 'education':
        output = `${PROFILE.education.institution} — ${PROFILE.education.degree} (${PROFILE.education.period})\nCoursework: ${PROFILE.education.coursework.join(', ')}`;
        break;
      case 'contact':
        output = `Email:  ${PROFILE.email}\nGitHub: ${PROFILE.github}\nCity:   ${PROFILE.location}`;
        break;
      case 'theme':
        onToggleTheme();
        output = `Switched theme to ${theme === 'dark' ? 'light' : 'dark'} mode.`;
        break;
      default:
        output = `Command not found: "${raw.trim()}". Type "help" to see available commands.`;
    }

    setHistory((prev) => [
      ...prev,
      { id: nextId, kind: 'input', text: raw.trim() },
      { id: nextId + 1, kind: 'output', text: output },
    ]);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette and interactive shell"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-hairline-strong shadow-2xl"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            {/* Mode Switcher Header */}
            <div className="flex items-center justify-between border-b border-hairline px-4 py-2.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onModeChange('search')}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors"
                  style={{
                    backgroundColor: mode === 'search' ? 'var(--bg-subtle)' : 'transparent',
                    color: mode === 'search' ? 'var(--fg)' : 'var(--fg-subtle)',
                  }}
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Quick Jump</span>
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('terminal')}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-tech text-xs transition-colors"
                  style={{
                    backgroundColor: mode === 'terminal' ? 'var(--bg-subtle)' : 'transparent',
                    color: mode === 'terminal' ? 'var(--accent)' : 'var(--fg-subtle)',
                  }}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Shell</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close palette"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-[var(--bg-subtle)]"
                style={{ color: 'var(--fg-subtle)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mode === 'search' ? (
              <div>
                <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
                  <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--fg-subtle)' }} />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                    placeholder="Search projects, sections, or actions..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--fg-subtle)]"
                    style={{ color: 'var(--fg)' }}
                  />
                </div>

                <div className="max-h-80 overflow-y-auto p-2">
                  {filteredItems.length === 0 ? (
                    <div
                      className="px-4 py-8 text-center font-mono-tech text-xs"
                      style={{ color: 'var(--fg-subtle)' }}
                    >
                      No matches for “{query}”
                    </div>
                  ) : (
                    filteredItems.map((item, idx) => {
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.action}
                          className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--bg-subtle)' : 'transparent',
                            color: active ? 'var(--fg)' : 'var(--fg-muted)',
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {item.id === 'act-copy-email' ? (
                              <Copy className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                            ) : item.id === 'act-github' ? (
                              <Github className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                            ) : item.id === 'act-theme' ? (
                              theme === 'dark' ? (
                                <Sun className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                              ) : (
                                <Moon className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                              )
                            ) : (
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0"
                                style={{ color: active ? 'var(--accent)' : 'var(--fg-subtle)' }}
                              />
                            )}
                            <span className="truncate font-medium">{item.label}</span>
                          </div>
                          <span
                            className="shrink-0 font-mono-tech text-[11px]"
                            style={{ color: 'var(--fg-subtle)' }}
                          >
                            {item.hint}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col">
                <div
                  className="h-72 overflow-y-auto p-4 font-mono-tech text-xs leading-relaxed"
                  style={{ backgroundColor: 'var(--bg)' }}
                >
                  {history.map((line) => (
                    <div key={line.id} className="mb-3 whitespace-pre-wrap">
                      {line.kind === 'input' ? (
                        <div className="flex items-center gap-2">
                          <span style={{ color: 'var(--accent)' }}>saad@portfolio:~$</span>
                          <span style={{ color: 'var(--fg)' }}>{line.text}</span>
                        </div>
                      ) : (
                        <div style={{ color: 'var(--fg-muted)' }}>{line.text}</div>
                      )}
                    </div>
                  ))}
                  <div ref={termEndRef} />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runTerminalCommand(termInput);
                    setTermInput('');
                  }}
                  className="flex items-center gap-2 border-t border-hairline px-4 py-3 font-mono-tech text-xs"
                >
                  <span style={{ color: 'var(--accent)' }}>saad@portfolio:~$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') onClose();
                    }}
                    placeholder="Type help, whoami, projects, skills, contact..."
                    className="w-full bg-transparent outline-none placeholder:text-[var(--fg-subtle)]"
                    style={{ color: 'var(--fg)' }}
                  />
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

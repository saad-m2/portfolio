import { useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { Spotlight } from './components/Spotlight';
import type { Project } from './data/portfolio';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMode, setPaletteMode] = useState<'search' | 'terminal'>('search');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openPalette = useCallback((mode: 'search' | 'terminal' = 'search') => {
    setPaletteMode(mode);
    setPaletteOpen(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteMode('search');
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (!isInput && (e.key === '~' || e.key === '`')) {
        e.preventDefault();
        setPaletteMode('terminal');
        setPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Spotlight />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={openPalette}
      />

      <main>
        <Hero onOpenPalette={openPalette} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection />
      </main>

      <ContactSection onOpenPalette={openPalette} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        mode={paletteMode}
        theme={theme}
        onModeChange={setPaletteMode}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;

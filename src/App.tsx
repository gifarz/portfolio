import { useEffect, useState } from 'react';
import { CommandModal } from './components/CommandModal';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { ParticlePortrait } from './components/ParticlePortrait';
import { ProjectsSection } from './components/ProjectsSection';
import { StackSection } from './components/StackSection';
import { PROJECTS, type ProjectItem } from './data/portfolio';

type CategoryFilter = 'All' | ProjectItem['category'];

export function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [activeProjectId, setActiveProjectId] = useState<string>(
    PROJECTS[0].id
  );
  const [modalMode, setModalMode] = useState<'closed' | 'command' | 'contact'>(
    'closed'
  );

  // Global Cmd/Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModalMode((prev) => (prev === 'command' ? 'closed' : 'command'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectProject = (projectId: string) => {
    setActiveProjectId(projectId);
    setSelectedCategory('All');
  };

  const handleQuickSearch = (raw: string) => {
    const q = raw.toLowerCase();
    if (q === 'enterprise') {
      setSelectedCategory('Enterprise');
      setActiveProjectId('complifi');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (q === 'web3') {
      setSelectedCategory('Web3');
      setActiveProjectId('wyntrax');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (q === 'ai & ocr' || q.includes('ocr')) {
      setSelectedCategory('AI & OCR');
      setActiveProjectId('complifi-ocr');
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (q.includes('peruri') || q.includes('webmethods') || q.includes('telkomsel')) {
      document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const match = PROJECTS.find(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
    );
    if (match) {
      setSelectedCategory('All');
      setActiveProjectId(match.id);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Persistent Scroll-Driven 3D Particle Portrait Canvas */}
      <ParticlePortrait />

      {/* Floating Capsule Navigation */}
      <Navbar
        onOpenCommand={() => setModalMode('command')}
        onOpenContact={() => setModalMode('contact')}
      />

      <main>
        <HeroSection />

        <OverviewSection
          onSelectProject={handleSelectProject}
          onQuickSearch={handleQuickSearch}
        />

        <ProjectsSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          onOpenContact={() => setModalMode('contact')}
        />

        <ExperienceSection />

        <StackSection />
      </main>

      <ContactFooter />

      <CommandModal
        mode={modalMode}
        onClose={() => setModalMode('closed')}
        onJumpProject={(id) => {
          handleSelectProject(id);
          document
            .getElementById('projects')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;

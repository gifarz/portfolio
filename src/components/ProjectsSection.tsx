import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

type CategoryFilter = 'All' | ProjectItem['category'];

interface ProjectsSectionProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  onOpenContact: () => void;
}

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Enterprise',
  'Web3',
  'AI & OCR',
  'Full-Stack',
];

export function ProjectsSection({
  selectedCategory,
  onSelectCategory,
  activeProjectId,
  onSelectProject,
  onOpenContact,
}: ProjectsSectionProps) {
  const headerReveal = useReveal(0.12);
  const card1Reveal = useReveal(0.12);
  const card2Reveal = useReveal(0.12);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  const activeProject =
    filteredProjects.find((p) => p.id === activeProjectId) ??
    filteredProjects[0] ??
    PROJECTS[0];

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] items-center px-6 py-28 sm:px-10"
    >
      {/* Asymmetric Split: Left ~44% open for the zoomed-in 3D particle portrait, Right ~56% content */}
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />

        <div className="space-y-6 lg:col-span-7">
          {/* Eyebrow + Two-Tone Heading */}
          <div
            ref={headerReveal.ref}
            className={`reveal-card space-y-4 ${
              headerReveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            <div className="flex items-center gap-2.5 text-[12px]">
              <span className="kin-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-white/90">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#67f0d2]" />
                Production work
              </span>
              <span className="text-[#8E8E98]">Selected Projects</span>
            </div>

            <h2 className="text-[30px] leading-[1.16] font-normal tracking-[-0.025em] sm:text-[40px]">
              <span className="block text-white">
                Systems built for scale, not demos.
              </span>
              <span className="block text-[#8E8E98]">
                From Peruri compliance to multi-chain Web3.
              </span>
            </h2>

            <p className="max-w-xl text-[14.5px] leading-relaxed text-[#A0A0AA]">
              Multi-tenant compliance platforms, Kong API gateway control planes,
              Python OCR microservices, and non-custodial Web3 products —
              architected with audit trails, queues, and human-confirmed AI
              actions.
            </p>

            {/* Category Filter Chips (matching People / Places / Promises / Preferences) */}
            <div className="flex flex-wrap gap-2 pt-1">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`rounded-lg border px-3 py-1.5 text-[12px] transition ${
                      isActive
                        ? 'border-[#DDF236]/50 bg-[#DDF236]/14 text-[#DDF236]'
                        : 'border-white/10 bg-[#17171c]/90 text-white/75 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CARD 1 — Interactive Project Telemetry & Breakdown (matching "Remembered" card) */}
          <div
            ref={card1Reveal.ref}
            className={`kin-card reveal-card rounded-2xl p-5 sm:p-6 ${
              card1Reveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[14px] font-medium text-white">
                  Shipped Systems
                </h3>
                <p className="font-mono-tabular mt-0.5 text-[11.5px] text-[#8E8E98]">
                  Click any bar to inspect architecture
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-white/8 bg-white/[0.03] p-1 text-[11px]">
                {(['All', 'Enterprise', 'Web3'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onSelectCategory(tab)}
                    className={`rounded-md px-2.5 py-1 transition ${
                      selectedCategory === tab
                        ? 'bg-white/12 text-white'
                        : 'text-[#8E8E98] hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Bar Chart (Lavender bars + Acid-Yellow active bar) */}
            <div className="mb-5 grid h-[126px] grid-cols-6 items-end gap-2 sm:gap-2.5">
              {PROJECTS.map((project) => {
                const isSelected = activeProject.id === project.id;
                const isDimmed =
                  selectedCategory !== 'All' &&
                  !project.categories.includes(selectedCategory);

                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className={`group flex h-full flex-col items-center justify-end gap-2 transition ${
                      isDimmed ? 'opacity-30' : 'opacity-100'
                    }`}
                  >
                    <div className="flex w-full flex-1 items-end">
                      <div
                        className="w-full rounded-t-[6px] transition-all duration-300 group-hover:brightness-110"
                        style={{
                          height: `${project.metricValue}%`,
                          backgroundColor: isSelected ? '#DDF236' : '#C6A7F5',
                        }}
                      />
                    </div>
                    <span
                      className={`font-mono-tabular w-full truncate text-center text-[10.5px] ${
                        isSelected ? 'font-medium text-[#DDF236]' : 'text-[#8E8E98]'
                      }`}
                    >
                      {project.shortName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Project Detailed Breakdown */}
            <div className="rounded-xl border border-white/8 bg-black/45 p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-[17px] font-medium text-white">
                      {activeProject.name}
                    </h4>
                    <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-[#C6A7F5]">
                      {activeProject.role}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-[#8E8E98]">
                    {activeProject.subtitle}
                  </p>
                </div>

                {activeProject.url && (
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#DDF236] px-3 py-1 text-[11.5px] font-medium text-[#111111] transition hover:bg-[#e8fb55]"
                  >
                    <span>{activeProject.displayUrl}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="font-mono-tabular mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#DDF236]">
                <span>{activeProject.metricLabel}</span>
                <span className="text-white/25">·</span>
                <span className="text-white/65">{activeProject.statSummary}</span>
              </div>

              <ul className="mt-3.5 space-y-2 text-[13px] leading-relaxed text-white/80">
                {activeProject.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A7F5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tabular rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="font-mono-tabular mt-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#8E8E98]">
              <span>
                {PROJECTS.length} production platforms · 115+ API routes · 80+
                data models
              </span>
              <span className="text-white/55">
                Showing {filteredProjects.length} of {PROJECTS.length}
              </span>
            </div>
          </div>

          {/* CARD 2 — Engineering Ownership (matching "Where it lives" card) */}
          <div
            ref={card2Reveal.ref}
            className={`kin-card reveal-card rounded-2xl p-5 sm:p-6 ${
              card2Reveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[14px] font-medium text-white">
                Where the work ships
              </h3>
              <span className="rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-[#C6A7F5]">
                Full-Stack
              </span>
            </div>

            {/* Full-width solid lavender bar */}
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full rounded-full bg-[#C6A7F5]" />
            </div>

            <div className="font-mono-tabular mt-3 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
              <span className="inline-flex items-center gap-1.5 text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6A7F5]" />
                Backend, APIs, UI &amp; DevOps · 100%
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#8E8E98]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DDF236]" />
                Production verified · Live
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[12px] text-white/85 transition hover:border-white/20 hover:bg-white/10"
              >
                <span>Explore GitHub</span>
                <kbd className="font-mono-tabular text-[10.5px] text-white/50">
                  ⌘G
                </kbd>
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[12px] text-white/85 transition hover:border-white/20 hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5 text-[#DDF236]" />
                <span>Discuss a project</span>
                <kbd className="font-mono-tabular text-[10.5px] text-white/50">
                  ⌘E
                </kbd>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

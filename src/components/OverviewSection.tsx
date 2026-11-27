import { useEffect, useState } from 'react';
import { ArrowUp, Check, Plus, Sparkles } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface OverviewSectionProps {
  onSelectProject: (projectId: string) => void;
  onQuickSearch: (query: string) => void;
}

const TYPEWRITER_PROMPTS = [
  'Explore CompliFi multi-tenant compliance...',
  'Inspect Wyntrax 6-chain Web3 payments...',
  'Review PERURI webMethods & CA services...',
  'Check Python FastAPI KTP OCR pipeline...',
];

const BAR_HEIGHTS = [46, 62, 38, 34, 76, 58, 72];

export function OverviewSection({
  onSelectProject,
  onQuickSearch,
}: OverviewSectionProps) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Live typewriter loop matching the reference Section 2 prompt dock
  useEffect(() => {
    if (isEditing || userInput.length > 0) return;

    const full = TYPEWRITER_PROMPTS[promptIdx];
    let timer: number;

    if (typedLen < full.length) {
      timer = window.setTimeout(() => setTypedLen((v) => v + 1), 58);
    } else {
      timer = window.setTimeout(() => {
        setTypedLen(0);
        setPromptIdx((v) => (v + 1) % TYPEWRITER_PROMPTS.length);
      }, 2200);
    }

    return () => window.clearTimeout(timer);
  }, [promptIdx, typedLen, isEditing, userInput]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = userInput.trim() || TYPEWRITER_PROMPTS[promptIdx];
    onQuickSearch(q);
    setUserInput('');
    setIsEditing(false);
  };

  const jumpToProject = (id: string) => {
    onSelectProject(id);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="overview"
      className="relative z-[5] flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-28 sm:px-8"
    >
      {/*
        Signature Light-Mode Stage:
        The centered rounded-[24px] div is TRANSPARENT inside and casts a 180vmax #ECECF2 box-shadow,
        filling the entire section with cool off-white while revealing the persistent 3D particle portrait
        cleanly framed on pure black inside!
      */}
      <div className="relative mx-auto flex w-full max-w-[1140px] items-center justify-center">
        {/* Centered Black Rounded Window */}
        <div
          className="relative flex h-[470px] w-full max-w-[780px] flex-col items-center justify-between rounded-[24px] border border-black/15 bg-transparent px-6 pt-7 pb-10 sm:h-[530px]"
          style={{
            boxShadow:
              '0 0 0 180vmax #ECECF2, 0 28px 80px -20px rgba(17, 17, 24, 0.35)',
          }}
        >
          {/* Top inside stage: Pill + Two-tone heading */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
              <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#67f0d2]" />
              Gifar OS · Full-Stack
            </span>
            <h2 className="text-[24px] leading-[1.2] font-normal tracking-[-0.02em] sm:text-[32px]">
              <span className="block text-white">Everything I architect,</span>
              <span className="block text-[#8E8E98]">in one quiet place.</span>
            </h2>
          </div>

          <div className="h-8" />
        </div>

        {/* LEFT FLOATING WIDGETS */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[260px] flex-col justify-center gap-4 lg:flex">
          {/* Profile Card using Gifar's actual pixel-art portrait */}
          <div className="pointer-events-auto w-[196px] overflow-hidden rounded-2xl border border-black/10 bg-[#1a1a20] shadow-[0_20px_48px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5">
            <div className="relative h-[156px] w-full overflow-hidden">
              <img
                src="/profile.jpg"
                alt={PROFILE.fullName}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pt-6 pb-2.5 text-[11.5px]">
                <span className="font-medium text-white">Gifar Zaini</span>
                <span className="font-mono-tabular text-white/75">
                  {PROFILE.yearsExperience}
                </span>
              </div>
            </div>
          </div>

          {/* Systems / Domains Card */}
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="pointer-events-auto ml-7 w-[178px] overflow-hidden rounded-2xl border border-black/10 bg-[#18181d] p-3 text-left shadow-[0_18px_40px_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5"
          >
            <div className="mb-2.5 grid grid-cols-3 gap-1.5">
              {PROJECTS.slice(0, 6).map((p, idx) => (
                <div
                  key={p.id}
                  className="flex h-9 items-center justify-center rounded-lg border border-white/8 text-[9px] font-medium"
                  style={{
                    background:
                      idx === 0
                        ? 'rgba(221,242,54,0.16)'
                        : 'rgba(198,167,245,0.14)',
                    color: idx === 0 ? '#DDF236' : '#E2D4FB',
                  }}
                >
                  {p.shortName.slice(0, 4)}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="text-white/90">Shipped</span>
              <span className="font-mono-tabular text-white/60">
                {PROJECTS.length}
              </span>
            </div>
          </button>

          {/* Compact Action Chip */}
          <a
            href="#experience"
            className="pointer-events-auto inline-flex w-fit items-center gap-2 rounded-xl border border-black/10 bg-[#3c3c44]/95 px-3.5 py-2 text-[12px] text-white/90 shadow-lg backdrop-blur-md transition hover:bg-[#2c2c34]"
          >
            <span>5+ yrs timeline</span>
            <Plus className="h-3.5 w-3.5 text-white/70" />
          </a>
        </div>

        {/* RIGHT FLOATING WIDGETS */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[290px] flex-col items-end justify-center gap-4 lg:flex">
          {/* Quick-action shimmer toolbar */}
          <div className="shimmer-sweep pointer-events-auto flex items-center gap-1 rounded-xl border border-white/15 bg-[#36363e]/92 p-1.5 text-[11.5px] text-white shadow-[0_18px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl">
            <button
              type="button"
              onClick={() => jumpToProject('complifi')}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition hover:bg-white/14"
            >
              <span>CompliFi</span>
              <kbd className="font-mono-tabular rounded bg-white/12 px-1 py-0.5 text-[10px] text-white/75">
                ⌘1
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => jumpToProject('wyntrax')}
              className="flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 transition hover:bg-white/18"
            >
              <span>Wyntrax</span>
              <kbd className="font-mono-tabular rounded bg-white/14 px-1 py-0.5 text-[10px] text-white/80">
                ⌘2
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => jumpToProject('narrax')}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 transition hover:bg-white/14"
            >
              <span>Narrax</span>
              <kbd className="font-mono-tabular rounded bg-white/12 px-1 py-0.5 text-[10px] text-white/75">
                ⌘3
              </kbd>
            </button>
          </div>

          {/* Mini Bar Chart Card — matching "Focus this week" */}
          <div className="pointer-events-auto w-[238px] rounded-2xl border border-white/12 bg-[#25252c]/95 p-4 text-white shadow-[0_20px_50px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11.5px] font-medium text-white/85">
                Production scale
              </span>
              <span className="font-mono-tabular rounded-md bg-white/10 px-1.5 py-0.5 text-[10.5px] text-[#C6A7F5]">
                +6 live
              </span>
            </div>
            <div className="flex h-[74px] items-end gap-1.5">
              {BAR_HEIGHTS.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[4px] transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    backgroundColor:
                      i === BAR_HEIGHTS.length - 1 ? '#DDF236' : '#C6A7F5',
                  }}
                />
              ))}
            </div>
            <div className="font-mono-tabular mt-2 flex justify-between text-[10px] text-white/45">
              <span>API</span>
              <span>WEB3</span>
              <span className="text-[#DDF236]">NOW</span>
            </div>
          </div>

          {/* Verification Toast Chip */}
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#2f2f37]/92 px-3.5 py-2 text-[11.5px] text-white/90 shadow-lg backdrop-blur-xl">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A7F5] text-[#111111]">
              <Check className="h-2.5 w-2.5 stroke-[3]" />
            </span>
            <span>Done. 115+ routes &amp; 40+ models live.</span>
          </div>
        </div>

        {/* BOTTOM OVERLAPPING PROMPT / FILTER DOCK */}
        <form
          onSubmit={handleSubmit}
          className="absolute -bottom-11 left-1/2 z-30 w-[94%] max-w-[490px] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#46464e]/92 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl"
        >
          <div className="relative mb-3 flex items-center">
            <input
              type="text"
              value={userInput}
              onFocus={() => setIsEditing(true)}
              onBlur={() => setIsEditing(false)}
              onChange={(e) => setUserInput(e.target.value)}
              aria-label="Jump to project or skill"
              placeholder=""
              className="w-full bg-transparent text-[14px] text-white outline-none placeholder:text-white/55"
            />
            {!isEditing && userInput.length === 0 && (
              <span className="pointer-events-none absolute inset-0 flex items-center text-[14px] text-white/90">
                {TYPEWRITER_PROMPTS[promptIdx].slice(0, typedLen)}
                <span className="caret-blink ml-0.5 inline-block h-4 w-[1.5px] bg-white/85" />
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/12 text-white/80">
                <Sparkles className="h-3 w-3" />
              </span>
              {(['Enterprise', 'Web3', 'AI & OCR'] as const).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onQuickSearch(tag)}
                  className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] text-white/85 transition hover:bg-white/20"
                >
                  {tag}
                </button>
              ))}
            </div>

            <button
              type="submit"
              aria-label="Search or jump to section"
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#111111] transition hover:bg-[#DDF236] active:scale-95"
            >
              <ArrowUp className="h-3.5 w-3.5 stroke-[2.5]" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

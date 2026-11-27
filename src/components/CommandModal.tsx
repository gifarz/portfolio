import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface CommandModalProps {
  mode: 'closed' | 'command' | 'contact';
  onClose: () => void;
  onJumpProject: (projectId: string) => void;
}

export function CommandModal({
  mode,
  onClose,
  onJumpProject,
}: CommandModalProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (mode === 'closed') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  if (mode === 'closed') return null;

  const q = query.trim().toLowerCase();
  const matchingProjects = PROJECTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/14 bg-[#141418]/95 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {mode === 'contact' ? (
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/profile.jpg"
                  alt={PROFILE.fullName}
                  className="h-10 w-10 rounded-xl border border-white/15 object-cover"
                />
                <div>
                  <h3 className="text-[15px] font-medium text-white">
                    {PROFILE.fullName}
                  </h3>
                  <p className="text-[12px] text-[#8E8E98]">
                    {PROFILE.role} · {PROFILE.shortLocation}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mb-5 text-[13.5px] leading-relaxed text-white/75">
              Reach out directly for full-stack roles, enterprise API /
              webMethods integrations, or Web3 &amp; AI product development.
            </p>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-4 py-3">
                <div>
                  <div className="text-[11px] text-[#8E8E98]">Direct Email</div>
                  <div className="font-mono-tabular text-[13.5px] text-white">
                    {PROFILE.email}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/8 px-3 py-1.5 text-[12px] text-white hover:bg-white/14"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#67f0d2]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#DDF236] px-3 py-1.5 text-[12px] font-medium text-[#111111] hover:bg-[#e8fb55]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send</span>
                  </a>
                </div>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-4 py-3 transition hover:border-white/20"
              >
                <div>
                  <div className="text-[11px] text-[#8E8E98]">GitHub</div>
                  <div className="font-mono-tabular text-[13.5px] text-white">
                    {PROFILE.githubHandle}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#C6A7F5]" />
              </a>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
              <Search className="h-4 w-4 text-[#8E8E98]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, stack, or section..."
                className="w-full bg-transparent text-[13.5px] text-white outline-none placeholder:text-[#8E8E98]"
              />
              <button
                type="button"
                onClick={onClose}
                className="font-mono-tabular rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/60 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[340px] space-y-1 overflow-y-auto p-2.5">
              <div className="px-2 py-1 text-[10.5px] tracking-wider text-[#8E8E98] uppercase">
                Projects
              </div>
              {matchingProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onJumpProject(p.id);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-white/8"
                >
                  <div>
                    <div className="text-[13px] font-medium text-white">
                      {p.name}
                    </div>
                    <div className="text-[11.5px] text-[#8E8E98]">
                      {p.subtitle}
                    </div>
                  </div>
                  <span className="font-mono-tabular text-[10.5px] text-[#C6A7F5]">
                    {p.category}
                  </span>
                </button>
              ))}

              <div className="px-2 pt-2 pb-1 text-[10.5px] tracking-wider text-[#8E8E98] uppercase">
                Sections
              </div>
              {[
                { label: 'Overview — Gifar OS', href: '#overview' },
                { label: 'Work Experience — 2020–Present', href: '#experience' },
                { label: 'Technical Stack & Credentials', href: '#stack' },
                { label: 'Contact & Direct Email', href: '#contact' },
              ].map((nav) => (
                <a
                  key={nav.href}
                  href={nav.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-[13px] text-white/85 transition hover:bg-white/8 hover:text-white"
                >
                  <span>{nav.label}</span>
                  <span className="font-mono-tabular text-[11px] text-[#DDF236]">
                    ↵
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

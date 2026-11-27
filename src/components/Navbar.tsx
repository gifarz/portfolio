import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenCommand: () => void;
  onOpenContact: () => void;
}

export function Navbar({ onOpenCommand, onOpenContact }: NavbarProps) {
  const [timeStr, setTimeStr] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatClock(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/12 bg-[#1a1a1f]/82 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:gap-2.5"
      >
        {/* 3x3 Dot Grid Launcher -> Command Palette */}
        <button
          type="button"
          onClick={onOpenCommand}
          title="Open command palette (⌘K)"
          aria-label="Open command palette"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/18 active:scale-95"
        >
          <span className="grid grid-cols-3 gap-[2.5px]">
            {Array.from({ length: 9 }).map((_, idx) => (
              <span
                key={idx}
                className="h-[2.5px] w-[2.5px] rounded-full bg-white/80"
              />
            ))}
          </span>
        </button>

        {/* Live Ticking Digital Clock */}
        <span className="font-mono-tabular hidden px-1.5 text-[11.5px] tracking-tight text-white/85 sm:inline-block">
          {timeStr}
        </span>

        {/* Live Status Pill */}
        <div className="hidden items-center gap-1.5 border-l border-white/10 pl-2.5 pr-1 text-[11.5px] text-white/70 md:flex">
          <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#67f0d2]" />
          <span>Gifar is available</span>
        </div>

        {/* Center Anchor Links */}
        <div className="flex items-center gap-0.5 px-1 text-[12px] text-white/70 sm:gap-1 sm:px-2">
          <a
            href="#overview"
            className="rounded-full px-2 py-1 transition hover:bg-white/8 hover:text-white"
          >
            Overview
          </a>
          <a
            href="#projects"
            className="rounded-full px-2 py-1 transition hover:bg-white/8 hover:text-white"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="rounded-full px-2 py-1 transition hover:bg-white/8 hover:text-white"
          >
            Experience
          </a>
          <a
            href="#stack"
            className="hidden rounded-full px-2 py-1 transition hover:bg-white/8 hover:text-white sm:inline-block"
          >
            Stack
          </a>
        </div>

        {/* Right Actions */}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium text-white/90 transition hover:bg-white/16 sm:inline-flex"
        >
          GitHub
        </a>
        <button
          type="button"
          onClick={onOpenContact}
          className="rounded-full bg-[#DDF236] px-3.5 py-1.5 text-[12px] font-medium text-[#111111] transition hover:bg-[#e7fa52] active:scale-95"
        >
          Get in touch
        </button>
      </nav>
    </header>
  );
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

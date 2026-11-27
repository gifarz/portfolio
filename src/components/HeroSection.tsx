import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function HeroSection() {
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const ratio = Math.max(0, Math.min(1, window.scrollY / (vh * 0.65)));
      setScrollRatio(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const blurPx = (scrollRatio * 14).toFixed(1);
  const textOpacity = Math.max(0, 1 - scrollRatio * 1.15);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-transparent"
    >
      {/* Giant Background Display Headline — layered BEHIND the 3D particle portrait (z-0 vs canvas z-[1]) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-[26vh] z-0 flex select-none items-center justify-center px-2 sm:top-[22vh]"
        style={{
          opacity: textOpacity,
          filter: `blur(${blurPx}px)`,
          transform: `translateY(${scrollRatio * -28}px) scale(${1 - scrollRatio * 0.04})`,
          willChange: 'transform, opacity, filter',
        }}
      >
        <h1 className="flex w-full max-w-[1600px] items-baseline justify-between whitespace-nowrap px-3 text-center leading-none tracking-tight text-white/88">
          <span className="text-[10.5vw] font-extralight tracking-[-0.03em] sm:text-[10.2vw]">
            HELLO,
          </span>
          <span className="font-pixel text-[8.2vw] font-normal tracking-[-0.04em] text-white/86 sm:text-[8vw]">
            I&apos;M {PROFILE.firstName}
          </span>
        </h1>
      </div>

      {/* Accessible screen-reader H1 */}
      <span className="sr-only">
        {PROFILE.fullName} — {PROFILE.role} | {PROFILE.tagline}
      </span>

      {/* Bottom-left Editorial Block — layered ABOVE the particle canvas (z-10) */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-6 pb-10 sm:px-10 sm:pb-12"
        style={{
          opacity: textOpacity,
          filter: `blur(${(scrollRatio * 8).toFixed(1)}px)`,
          transform: `translateY(${scrollRatio * 18}px)`,
        }}
      >
        <div className="max-w-md space-y-3">
          <div className="flex flex-wrap items-center gap-2.5 text-[11.5px]">
            <span className="kin-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-white/90">
              <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#67f0d2]" />
              {PROFILE.tagline}
            </span>
            <span className="font-mono-tabular text-[#8E8E98]">
              {PROFILE.shortLocation} · {PROFILE.yearsExperience}
            </span>
          </div>

          <p className="text-[22px] leading-[1.24] font-normal tracking-[-0.02em] sm:text-[26px]">
            <span className="block text-white">
              {PROFILE.fullName} builds resilient APIs &amp; Web3 systems.
            </span>
            <span className="block text-[#8E8E98]">
              From Peruri compliance to AI agents.
            </span>
          </p>
        </div>

        {/* Subtle scroll cue bottom-right */}
        <a
          href="#overview"
          className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11.5px] text-white/65 backdrop-blur-md transition hover:border-white/20 hover:text-white md:inline-flex"
        >
          <span>Scroll to explore</span>
          <span className="font-mono-tabular text-[#DDF236]">↓</span>
        </a>
      </div>
    </section>
  );
}

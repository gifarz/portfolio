import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  ORGANISATION,
  SKILL_GROUPS,
} from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function StackSection() {
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const card1Reveal = useReveal(0.12);
  const card2Reveal = useReveal(0.12);

  const visibleGroups = activeGroupId
    ? SKILL_GROUPS.filter((g) => g.id === activeGroupId)
    : SKILL_GROUPS;

  const totalSkills = SKILL_GROUPS.reduce((sum, g) => sum + g.skills.length, 0);

  return (
    <section
      id="stack"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] items-center px-6 py-28 sm:px-10"
    >
      {/* Left Column Telemetry Cards alongside re-condensed warm close-up particle portrait on Right */}
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {/* CARD 1 — Technical Stack Telemetry (matching "Time saved today" card) */}
          <div
            ref={card1Reveal.ref}
            className={`kin-card reveal-card rounded-2xl p-5 sm:p-6 ${
              card1Reveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-medium text-white">
                  Technical Stack &amp; Capabilities
                </h2>
                <p className="mt-0.5 text-[12px] text-[#8E8E98]">
                  Click a domain bar to filter or view all 6 domains
                </p>
              </div>
              <div className="flex items-center gap-2">
                {activeGroupId && (
                  <button
                    type="button"
                    onClick={() => setActiveGroupId(null)}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/70 hover:text-white"
                  >
                    Show all
                  </button>
                )}
                <span className="font-mono-tabular rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11.5px] text-white/90">
                  {SKILL_GROUPS.length} Domains
                </span>
              </div>
            </div>

            {/* Vertical Bar Chart Telemetry */}
            <div className="mb-5 grid h-[108px] grid-cols-6 items-end gap-2.5">
              {SKILL_GROUPS.map((group, idx) => {
                const isSelected = activeGroupId === group.id;
                const isHighlight = isSelected || (!activeGroupId && idx === 0);
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() =>
                      setActiveGroupId(isSelected ? null : group.id)
                    }
                    className="group flex h-full flex-col items-center justify-end gap-2"
                  >
                    <div className="flex w-full flex-1 items-end">
                      <div
                        className="w-full rounded-t-[5px] transition-all duration-300 group-hover:brightness-110"
                        style={{
                          height: `${group.proficiency}%`,
                          backgroundColor: isHighlight ? '#DDF236' : '#C6A7F5',
                        }}
                      />
                    </div>
                    <span
                      className={`font-mono-tabular text-[10.5px] ${
                        isHighlight ? 'text-[#DDF236]' : 'text-[#8E8E98]'
                      }`}
                    >
                      {group.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Skill Groups & Chips */}
            <div className="space-y-3.5">
              {visibleGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-white/6 bg-black/40 p-3.5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[12.5px] font-medium text-white/90">
                      {group.label}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#C6A7F5]">
                      {group.skills.length} tools
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-tabular rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[11px] text-white/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="font-mono-tabular mt-4 text-[11.5px] text-[#8E8E98]">
              {totalSkills} production technologies · Comfortable picking up any
              language a project needs
            </div>
          </div>

          {/* CARD 2 — Credentials & Education (matching "Golden time" 48-tick card) */}
          <div
            ref={card2Reveal.ref}
            className={`kin-card reveal-card rounded-2xl p-5 sm:p-6 ${
              card2Reveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-medium text-white">
                Education &amp; Credentials
              </h3>
              <span className="font-mono-tabular rounded-full border border-[#DDF236]/35 bg-[#DDF236]/12 px-3 py-0.5 text-[11px] text-[#DDF236]">
                {CERTIFICATIONS.length} Certs · B.Sc
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-mono-tabular text-[34px] leading-none font-normal tracking-tight text-white">
                5+ yrs
              </span>
              <span className="text-[13px] text-[#8E8E98]">
                production engineering · {EDUCATION.degree} (GPA {EDUCATION.gpa})
              </span>
            </div>

            {/* Signature 48-Tick Segmented Progress Meter (Lavender + Acid-Yellow right ticks) */}
            <div
              aria-hidden="true"
              className="my-5 flex h-7 w-full items-center justify-between gap-[3px]"
            >
              {Array.from({ length: 48 }).map((_, i) => {
                const isYellow = i >= 37;
                return (
                  <span
                    key={i}
                    className="h-full flex-1 rounded-full"
                    style={{
                      backgroundColor: isYellow ? '#DDF236' : '#C6A7F5',
                      opacity: isYellow ? 0.92 : 0.72,
                    }}
                  />
                );
              })}
            </div>

            {/* Education + Certifications + Organisation */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-3">
                <div className="rounded-xl border border-white/6 bg-black/40 p-3.5">
                  <div className="font-mono-tabular text-[10.5px] text-[#C6A7F5]">
                    {EDUCATION.period}
                  </div>
                  <div className="mt-1 text-[13.5px] font-medium text-white">
                    {EDUCATION.institution}
                  </div>
                  <div className="text-[12px] text-[#8E8E98]">
                    {EDUCATION.degree} · GPA {EDUCATION.gpa}
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-white/50">
                    {EDUCATION.location}
                  </div>
                </div>

                <div className="rounded-xl border border-white/6 bg-black/40 p-3.5">
                  <div className="font-mono-tabular text-[10.5px] text-[#DDF236]">
                    {ORGANISATION.period} · {ORGANISATION.role}
                  </div>
                  <div className="mt-1 text-[13.5px] font-medium text-white">
                    {ORGANISATION.name} — {ORGANISATION.location}
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#8E8E98]">
                    {ORGANISATION.description}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/6 bg-black/40 p-3.5">
                <div className="mb-2 text-[12px] font-medium text-white/90">
                  Certifications &amp; Training
                </div>
                <ul className="space-y-2 text-[12px]">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={`${cert.year}-${cert.title}`}
                      className="flex items-start justify-between gap-2 border-b border-white/5 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <span className="block text-white/85">{cert.title}</span>
                        <span className="text-[11px] text-[#8E8E98]">
                          {cert.issuer}
                        </span>
                      </div>
                      <span className="font-mono-tabular shrink-0 text-[10.5px] text-[#C6A7F5]">
                        {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}

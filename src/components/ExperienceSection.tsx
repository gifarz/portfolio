import { useState } from 'react';
import { EXPERIENCE } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function ExperienceSection() {
  const allSubRoles = EXPERIENCE.flatMap((exp) =>
    exp.subRoles.map((sr) => ({
      ...sr,
      company: exp.company,
      location: exp.location,
      companyPeriod: exp.period,
    }))
  );

  const [activeId, setActiveId] = useState(allSubRoles[0].id);
  const headerReveal = useReveal(0.12);
  const listReveal = useReveal(0.12);

  return (
    <section
      id="experience"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] items-center px-6 py-28 sm:px-10"
    >
      {/* Inverted Split: Left ~56% Experience & Craft, Right ~44% open for the dispersing particle cloud */}
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-6 rounded-3xl bg-black/55 p-1 backdrop-blur-[2px] lg:col-span-7">
          <div
            ref={headerReveal.ref}
            className={`reveal-card space-y-4 ${
              headerReveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            <div className="flex items-center gap-2.5 text-[12px]">
              <span className="kin-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-white/90">
                <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#DDF236]" />
                Experience
              </span>
              <span className="font-mono-tabular text-[#8E8E98]">
                Feb 2020 – Present
              </span>
            </div>

            <h2 className="text-[30px] leading-[1.16] font-normal tracking-[-0.025em] sm:text-[40px]">
              <span className="block text-white">
                Five years shipping mission-critical software.
              </span>
              <span className="block text-[#8E8E98]">
                Enterprise integrations to full-stack products.
              </span>
            </h2>

            <p className="max-w-xl text-[14.5px] leading-relaxed text-[#A0A0AA]">
              From national-scale Certificate Authority &amp; e-Meterai
              integrations at PERURI and Telkomsel L2 operations, to building
              end-to-end POS and CMS platforms.
            </p>

            {/* Shortcut Action Pills matching Section 4 ("Ask Kin ⌘K · Summarize ⌘S · Later L") */}
            <div className="flex flex-wrap gap-2 pt-1">
              {allSubRoles.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[12px] transition ${
                      active
                        ? 'border-[#DDF236]/50 bg-[#DDF236]/14 text-[#DDF236]'
                        : 'border-white/10 bg-[#17171c]/90 text-white/75 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <span>{item.project.split('—')[0].trim()}</span>
                    <kbd className="font-mono-tabular text-[10px] opacity-65">
                      {item.shortcut}
                    </kbd>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Company Timeline Cards */}
          <div
            ref={listReveal.ref}
            className={`reveal-card space-y-4 ${
              listReveal.visible ? 'reveal-visible' : 'reveal-hidden'
            }`}
          >
            {EXPERIENCE.map((company) => (
              <div
                key={company.company}
                className="kin-card rounded-2xl p-5 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/8 pb-3.5">
                  <div>
                    <h3 className="text-[16px] font-medium text-white">
                      {company.company}
                    </h3>
                    <p className="text-[12.5px] text-[#8E8E98]">
                      {company.title} · {company.location}
                    </p>
                  </div>
                  <span className="font-mono-tabular rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-[#C6A7F5]">
                    {company.period}
                  </span>
                </div>

                <div className="space-y-3">
                  {company.subRoles.map((sub) => {
                    const isFocused = sub.id === activeId;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setActiveId(sub.id)}
                        className={`block w-full rounded-xl border p-3.5 text-left transition ${
                          isFocused
                            ? 'border-[#C6A7F5]/40 bg-white/[0.05]'
                            : 'border-white/6 bg-black/35 hover:border-white/14'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isFocused ? 'bg-[#DDF236]' : 'bg-[#C6A7F5]'
                              }`}
                            />
                            <span className="text-[13.5px] font-medium text-white">
                              {sub.project}
                            </span>
                            <span className="text-[12px] text-[#8E8E98]">
                              ({sub.role})
                            </span>
                          </div>
                          <span className="font-mono-tabular text-[11px] text-[#8E8E98]">
                            {sub.period}
                          </span>
                        </div>

                        <p className="mt-2 text-[13px] leading-relaxed text-white/75">
                          {sub.summary}
                        </p>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {sub.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-tabular rounded bg-white/[0.05] px-2 py-0.5 text-[10.5px] text-white/70"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}

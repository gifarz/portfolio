import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-16 pb-20 sm:px-10"
    >
      <div className="kin-card rounded-3xl p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11.5px] text-white/85">
              <span className="status-dot h-1.5 w-1.5 rounded-full bg-[#67f0d2]" />
              Open to full-stack, integration &amp; Web3 roles
            </span>
            <h2 className="text-[28px] leading-[1.15] font-normal tracking-[-0.025em] sm:text-[38px]">
              <span className="block text-white">Let&apos;s build something</span>
              <span className="block text-[#8E8E98]">that ships cleanly.</span>
            </h2>
            <p className="text-[14px] leading-relaxed text-[#8E8E98]">
              Available for senior full-stack engineering, API &amp; enterprise
              integration consulting, and Web3 / AI product builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#DDF236] px-5 py-2.5 text-[13px] font-medium text-[#111111] transition hover:bg-[#e8fb55]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-[13px] text-white/85 transition hover:border-white/25 hover:bg-white/10"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#67f0d2]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-white/60" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2.5 text-[13px] text-white/85 transition hover:border-white/25 hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/55" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5 text-[12px] text-[#8E8E98]">
          <div className="flex items-center gap-2">
            <span className="font-medium text-white/85">{PROFILE.fullName}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#C6A7F5]" />
              {PROFILE.location}
            </span>
          </div>
          <div className="font-mono-tabular text-[11.5px] text-white/45">
            {PROFILE.role} · {PROFILE.tagline}
          </div>
        </div>
      </div>
    </footer>
  );
}

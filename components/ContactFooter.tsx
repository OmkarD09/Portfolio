'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { OPEN_SOURCE, OWNER } from '@/data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from '@/components/BrandIcons';

export function ContactFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <section id="contact" data-chapter="carbon" className="w-full bg-carbon text-bone">
        <div className="w-full px-5 sm:px-8 lg:px-12 pt-20 pb-8">
          <h2 className="m-0 font-display font-extrabold text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.03em] text-bone">
            Contact
          </h2>
        </div>

        <div className="w-full flex flex-col">
          <div className="w-full bg-charcoal text-bone px-5 sm:px-8 lg:px-12 py-8 sm:py-11 flex items-center justify-between gap-4">
            <span className="font-display font-medium text-[clamp(1.75rem,4.8vw,4.25rem)] leading-[1.04] tracking-[-0.03em]">
              {OWNER.location}
            </span>
          </div>

          <a
            href={OWNER.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full bg-carbon hover:bg-slate-panel text-bone px-5 sm:px-8 lg:px-12 py-8 sm:py-11 flex items-center justify-between gap-4 transition-colors duration-200"
          >
            <span
              translate="no"
              className="font-display font-medium text-[clamp(1.55rem,4.8vw,4.25rem)] leading-[1.04] tracking-[-0.03em] break-all sm:break-normal"
            >
              github.com/{OWNER.handle}
            </span>
            <ArrowUpRight
              className="w-8 h-8 sm:w-12 sm:h-12 shrink-0 text-lime transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>

          <div className="w-full bg-charcoal text-bone px-5 sm:px-8 lg:px-12 py-8 sm:py-11 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href={`mailto:${OWNER.email}`}
              translate="no"
              className="font-display font-medium text-[clamp(1.3rem,4.2vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-bone hover:text-lime transition-colors duration-200 break-all sm:break-normal"
            >
              {OWNER.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-3 bg-carbon text-bone hover:bg-lime hover:text-carbon text-sm font-bold transition-colors duration-200 cursor-pointer shrink-0"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copiedEmail ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <a
            href={`mailto:${OWNER.email}?subject=${encodeURIComponent('Hello from omkar.dev')}`}
            data-chapter="lime"
            className="group w-full bg-lime hover:bg-lime-hover text-carbon px-5 sm:px-8 lg:px-12 py-12 sm:py-16 flex items-center justify-between gap-6 transition-colors duration-200"
          >
            <span className="font-display font-extrabold text-[clamp(2.5rem,7.8vw,6.75rem)] leading-[0.95] tracking-[-0.04em]">
              Build together
            </span>
            <span className="w-16 h-16 sm:w-24 sm:h-24 shrink-0 bg-carbon text-lime inline-flex items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="w-8 h-8 sm:w-11 sm:h-11" strokeWidth={1.85} aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      <footer
        data-chapter="carbon"
        className="w-full bg-carbon text-bone px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-8 flex flex-col justify-between min-h-[60svh] gap-16"
      >
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-base">
          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-bold text-bone">Navigate</span>
            <ul className="m-0 p-0 list-none flex flex-col gap-2 text-stone">
              <li>
                <a href="#top" className="hover:text-lime transition-colors duration-200">Top</a>
              </li>
              <li>
                <a href="#work" className="hover:text-lime transition-colors duration-200">Selected work</a>
              </li>
              <li>
                <a href="#open-source" className="hover:text-lime transition-colors duration-200">Open source</a>
              </li>
              <li>
                <a href="#achievements" className="hover:text-lime transition-colors duration-200">Achievements</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-lime transition-colors duration-200">Skills &amp; education</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="font-bold text-bone">Open Source</span>
            <ul className="m-0 p-0 list-none flex flex-col gap-2 text-stone">
              {OPEN_SOURCE.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    translate="no"
                    className="hover:text-lime transition-colors duration-200"
                  >
                    {item.repo}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-5 flex flex-col gap-3 lg:items-end">
            <span className="font-bold text-bone">Connect</span>
            <ul className="m-0 p-0 list-none flex flex-col lg:items-end gap-2.5 text-stone">
              <li>
                <a
                  href={OWNER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-lime transition-colors duration-200"
                >
                  <GitHubIcon className="w-4 h-4 shrink-0" />
                  <span translate="no">GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={OWNER.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-lime transition-colors duration-200"
                >
                  <LinkedInIcon className="w-4 h-4 shrink-0" />
                  <span translate="no">LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={OWNER.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-lime transition-colors duration-200"
                >
                  <XIcon className="w-4 h-4 shrink-0" />
                  <span translate="no">X / @{OWNER.handle}</span>
                </a>
              </li>
              <li>
                <a
                  href={OWNER.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-lime transition-colors duration-200"
                >
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                  <span translate="no">Instagram / @{OWNER.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-auto">
          <div translate="no" aria-hidden="true" className="w-full overflow-hidden select-none">
            <svg viewBox="0 0 960 175" className="w-full h-auto block" role="presentation">
              <text
                x="0"
                y="148"
                fill="#F2F4EF"
                fontFamily="var(--font-display), system-ui, sans-serif"
                fontWeight="800"
                fontSize="174"
                letterSpacing="-7"
              >
                OMKAR
              </text>
              <text
                x="582"
                y="148"
                fill="#C8F169"
                fontFamily="var(--font-display), system-ui, sans-serif"
                fontWeight="800"
                fontSize="174"
                letterSpacing="-7"
              >
                .DEV
              </text>
            </svg>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-stone">
            <span suppressHydrationWarning>
              &copy; {new Date().getFullYear()} {OWNER.name}. Verified from resumes and GitHub ({OWNER.verifiedDate}).
            </span>
            <span>Next.js 16 · React 19 · GSAP · Motion</span>
          </div>
        </div>
      </footer>
    </>
  );
}

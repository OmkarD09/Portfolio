'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ACHIEVEMENTS, LEADERSHIP } from '@/data/portfolio';
import { usePortfolio } from '@/components/PortfolioContext';
import { EASE_GSAP_EDITORIAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function AchievementsSection() {
  const { jumpToProject } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const blocks = sectionRef.current?.querySelectorAll('.ach-reveal');
      if (blocks && blocks.length > 0) {
        gsap.fromTo(
          blocks,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.68,
            ease: EASE_GSAP_EDITORIAL,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="achievements"
      ref={sectionRef}
      data-chapter="carbon"
      className="w-full bg-carbon text-bone px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Hackathon Achievements */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <h2 className="m-0 font-display font-extrabold text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.03em] text-bone">
            Hackathons &amp; recognition
          </h2>

          <div className="flex flex-col gap-4">
            {ACHIEVEMENTS.map((ach) => (
              <button
                key={ach.event}
                type="button"
                onClick={() => jumpToProject(ach.projectId)}
                className="ach-reveal group w-full bg-charcoal hover:bg-slate-panel px-6 py-7 text-left transition-colors duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-lime tabular-nums leading-none">
                    {ach.rank}
                  </span>
                  <span className="font-display font-bold text-xl text-bone leading-snug">
                    {ach.event}
                  </span>
                  <span className="text-sm text-stone">
                    {ach.scale}
                  </span>
                </div>

                <span className="text-sm font-semibold text-bone underline underline-offset-4 group-hover:text-lime transition-colors duration-200 shrink-0">
                  View <span translate="no">{ach.project}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Leadership Roles */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <h2 className="m-0 font-display font-extrabold text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.03em] text-bone">
            Leadership
          </h2>

          <div className="flex flex-col gap-4">
            {LEADERSHIP.map((lead) => (
              <article
                key={lead.role}
                className="ach-reveal bg-charcoal px-6 py-7 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="m-0 font-display font-bold text-2xl tracking-[-0.02em] text-bone">
                    {lead.role}
                  </h3>
                  <span className="text-sm font-semibold text-lime tabular-nums">
                    {lead.period}
                  </span>
                </div>

                <span className="text-sm font-medium text-stone">
                  {lead.context}
                </span>

                <p className="m-0 text-base text-bone leading-[1.58]">
                  {lead.impact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

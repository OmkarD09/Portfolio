'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { OWNER } from '@/data/portfolio';
import { HeroSignalCanvas } from '@/components/HeroSignalCanvas';
import { EASE_GSAP_EXPO, EASE_GSAP_EDITORIAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const HERO_FACTS = [
  { value: '8.2 / 10', label: 'B.E. Computer Engineering CGPA' },
  { value: '5th / 80+', label: 'SIH Internal Hackathon 2026' },
  { value: 'Top 15 / 180', label: 'Hacktoberfest Hack Day Mumbai' },
] as const;

export function KineticHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const lines = titleRef.current?.querySelectorAll('.hero-line');
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { yPercent: 22 },
          {
            yPercent: 0,
            duration: 0.78,
            stagger: 0.07,
            ease: EASE_GSAP_EXPO,
            clearProps: 'transform',
          }
        );
      }

      if (leadRef.current) {
        gsap.fromTo(
          leadRef.current.children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.14,
            stagger: 0.07,
            ease: EASE_GSAP_EDITORIAL,
            clearProps: 'transform',
          }
        );
      }

      if (factsRef.current) {
        gsap.fromTo(
          factsRef.current.children,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.28,
            stagger: 0.06,
            ease: EASE_GSAP_EDITORIAL,
            clearProps: 'transform',
          }
        );
      }

      if (titleRef.current && sectionRef.current) {
        gsap.to(titleRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      data-chapter="carbon"
      className="relative w-full min-h-[100svh] bg-carbon text-bone pt-[72px] flex flex-col justify-between px-5 sm:px-8 lg:px-12 pb-10 sm:pb-12 overflow-x-clip"
    >
      <HeroSignalCanvas />

      <div className="relative z-10 my-auto py-12 sm:py-16 lg:py-20 flex flex-col gap-8 lg:gap-10">
        <h1
          ref={titleRef}
          translate="no"
          className="m-0 font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(3.3rem,12.6vw,11rem)]"
        >
          <span className="hero-line block text-bone whitespace-nowrap">
            Omkar
          </span>
          <span className="hero-line block text-lime whitespace-nowrap">
            Dhakane
          </span>
        </h1>

        <div
          ref={leadRef}
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <p className="lg:col-span-6 m-0 text-lg sm:text-xl lg:text-2xl font-normal leading-[1.4] text-bone max-w-[38ch]">
            {OWNER.heroSummary}
          </p>

          <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 px-6 py-4 bg-lime text-carbon hover:bg-lime-hover text-base font-bold leading-none transition-colors duration-200 active:scale-[0.98]"
            >
              <span>Selected work</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>

            <a
              href={OWNER.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-4 bg-charcoal text-bone hover:bg-slate-panel text-base font-semibold leading-none transition-colors duration-200"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="w-4 h-4 text-lime transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom factual anchor strip from Omkar's resumes */}
      <div
        ref={factsRef}
        className="relative z-10 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-6"
      >
        {HERO_FACTS.map((fact) => (
          <div
            key={fact.label}
            className="bg-charcoal px-5 py-4 flex flex-col gap-1"
          >
            <span className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-lime tabular-nums leading-none">
              {fact.value}
            </span>
            <span className="text-sm text-stone leading-snug">
              {fact.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

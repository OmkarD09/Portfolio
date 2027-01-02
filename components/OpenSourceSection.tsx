'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE, OWNER } from '@/data/portfolio';
import { EASE_GSAP_EDITORIAL, springs } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function OpenSourceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const items = sectionRef.current?.querySelectorAll('.oss-item');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.65,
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
      id="open-source"
      ref={sectionRef}
      data-chapter="lime"
      className="w-full bg-lime text-carbon px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
        <div className="lg:col-span-7">
          <h2 className="m-0 font-display font-extrabold text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.03em] text-carbon">
            Open source
          </h2>
        </div>
        <p className="lg:col-span-5 m-0 text-base sm:text-lg leading-[1.55] text-lime-ink max-w-[44ch] lg:justify-self-end">
          Merged fixes, upstream reviews, bug reports, and active forks across agreement runtimes, mobile agent tooling, local AI assistants, and security platforms.
        </p>
      </div>

      {/* Uniform alternating Acid Lime rows with gliding Carbon hover/focus highlight */}
      <div
        className="w-full flex flex-col"
        onMouseLeave={() => setHoveredId(null)}
      >
        {OPEN_SOURCE.map((item, idx) => {
          const isOpenPr = item.statusTone === 'active';
          const isActive = hoveredId === item.id;
          const restBg = idx % 2 === 0 ? '#B8E05A' : '#C8F169';

          return (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onFocus={() => setHoveredId(item.id)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHoveredId((prev) => (prev === item.id ? null : prev));
                }
              }}
              className="oss-item relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center px-6 py-7"
              style={{ backgroundColor: restBg }}
            >
              {isActive ? (
                <motion.div
                  layoutId="oss-active-bg"
                  transition={prefersReducedMotion ? { duration: 0.01 } : springs.snappy}
                  className="pointer-events-none absolute inset-0 bg-carbon"
                  aria-hidden="true"
                />
              ) : null}

              <div className="relative z-10 lg:col-span-4 flex flex-col gap-1 min-w-0">
                <span
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: isActive ? '#9BA19B' : '#171C0B' }}
                >
                  {item.org}
                </span>
                <h3
                  translate="no"
                  className="m-0 font-display font-bold text-2xl tracking-[-0.02em] leading-tight break-words transition-colors duration-200"
                  style={{ color: isActive ? '#F2F4EF' : '#0E0F10' }}
                >
                  {item.repo}
                </h3>
              </div>

              <div className="relative z-10 lg:col-span-2">
                <span
                  className="inline-block px-3 py-1.5 text-sm font-bold leading-none whitespace-nowrap transition-colors duration-200"
                  style={{
                    backgroundColor: isActive
                      ? '#C8F169'
                      : isOpenPr
                      ? '#0E0F10'
                      : '#171C0B',
                    color: isActive ? '#0E0F10' : isOpenPr ? '#C8F169' : '#F2F4EF',
                  }}
                >
                  {item.status}
                </span>
              </div>

              <div className="relative z-10 lg:col-span-4 flex flex-col gap-1">
                <p
                  className="m-0 text-base font-medium leading-[1.45] transition-colors duration-200"
                  style={{ color: isActive ? '#F2F4EF' : '#0E0F10' }}
                >
                  {item.description}
                </p>
                <p
                  className="m-0 text-sm leading-[1.5] transition-colors duration-200"
                  style={{ color: isActive ? '#9BA19B' : '#171C0B' }}
                >
                  {item.detail}
                </p>
              </div>

              <div className="relative z-10 lg:col-span-2 flex lg:justify-end">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 transition-colors duration-200 hover:opacity-75 whitespace-nowrap"
                  style={{ color: isActive ? '#C8F169' : '#0E0F10' }}
                >
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="w-full pt-8 flex flex-wrap items-center justify-between gap-4 text-sm font-medium text-lime-ink">
        <span className="tabular-nums">
          {OWNER.publicReposCount} public repositories on GitHub including original projects and upstream forks.
        </span>
        <a
          href={OWNER.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-bold text-carbon underline underline-offset-4 hover:opacity-75"
        >
          <span>Follow @{OWNER.handle}</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

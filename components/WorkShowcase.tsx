'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS, type InteractiveState } from '@/data/portfolio';
import { usePortfolio } from '@/components/PortfolioContext';
import { EASE_GSAP_EDITORIAL, motionTokens, springs } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const TAG_STYLE: Record<InteractiveState['tag'], { bg: string; ink: string; label: string }> = {
  verified: { bg: '#C8F169', ink: '#0E0F10', label: 'Verified' },
  blocked: { bg: '#F2F4EF', ink: '#0E0F10', label: 'Blocked / Escalated' },
  review: { bg: '#202328', ink: '#C8F169', label: 'Human Gate' },
  unrun: { bg: '#0E0F10', ink: '#9BA19B', label: 'Not Run / Unknown' },
};

/**
 * Single unified project showcase — every project appears ONCE on the entire page.
 * Combines resume highlights, GitHub metadata, honest caveats, and each project's
 * own interactive state inspector inside one sleek stage.
 */
export function WorkShowcase() {
  const { activeProjectId, setActiveProjectId } = usePortfolio();
  const [stateIdx, setStateIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === activeProjectId)
  );
  const project = PROJECTS[activeIdx] ?? PROJECTS[0];
  const currentState = project.states[stateIdx] ?? project.states[0];
  const badge = TAG_STYLE[currentState.tag];

  useEffect(() => {
    setStateIdx(0);
  }, [activeProjectId]);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const items = sectionRef.current?.querySelectorAll('.work-reveal');
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.65,
            ease: EASE_GSAP_EDITORIAL,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  const handleRailKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = PROJECTS[(activeIdx + 1) % PROJECTS.length];
      setActiveProjectId(next.id);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = PROJECTS[(activeIdx - 1 + PROJECTS.length) % PROJECTS.length];
      setActiveProjectId(prev.id);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      data-chapter="carbon"
      className="w-full bg-carbon text-bone px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32"
    >
      <div className="work-reveal w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
        <h2 className="m-0 font-display font-extrabold text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.03em] text-bone">
          Selected work
        </h2>
        <p className="m-0 text-base text-stone max-w-[44ch] leading-[1.55]">
          Six original public repositories. Select a project to explore its architecture, interactive state rules, and verified links.
        </p>
      </div>

      {/* Unified Split Stage: Selector Rail (Left) + Single Rich Interactive Stage (Right) */}
      <div className="work-reveal w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Project Selector Rail */}
        <div
          role="tablist"
          aria-label="Choose a project"
          onKeyDown={handleRailKeyDown}
          className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 lg:sticky lg:top-24"
        >
          {PROJECTS.map((item) => {
            const isActive = item.id === project.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveProjectId(item.id)}
                className="relative w-full px-5 py-4 text-left cursor-pointer transition-colors duration-200 flex flex-col gap-1.5"
                style={{
                  backgroundColor: isActive ? '#17191C' : '#0E0F10',
                }}
              >
                {isActive ? (
                  <motion.span
                    layoutId="active-work-bar"
                    transition={prefersReducedMotion ? { duration: 0.01 } : springs.snappy}
                    className="absolute inset-y-0 left-0 w-1 bg-lime"
                    aria-hidden="true"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-3">
                  <span
                    translate="no"
                    className="font-display font-bold text-xl tracking-[-0.02em]"
                    style={{ color: isActive ? '#C8F169' : '#F2F4EF' }}
                  >
                    {item.title}
                  </span>
                  <span className="text-sm text-stone tabular-nums shrink-0">
                    {item.date.replace(' to ', '–')}
                  </span>
                </div>

                <span className="text-sm text-stone leading-snug line-clamp-1">
                  {item.recognition ?? item.roleLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Stage */}
        <div className="lg:col-span-8 bg-charcoal p-6 sm:p-8 lg:p-10 min-h-[540px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : motionTokens.duration.fast,
                ease: motionTokens.easing.expoOut,
              }}
              className="flex flex-col gap-8"
            >
              {/* Header */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-medium text-stone">
                    {project.roleLabel}
                  </span>
                  {project.recognition ? (
                    <span className="px-3 py-1 bg-lime text-carbon text-sm font-bold leading-none">
                      {project.recognition}
                    </span>
                  ) : null}
                </div>

                <h3
                  translate="no"
                  className="m-0 font-display font-extrabold text-[clamp(2rem,4vw,3.25rem)] leading-[0.98] tracking-[-0.03em] text-bone"
                >
                  {project.title}
                </h3>

                <p className="m-0 text-lg text-bone leading-[1.48] max-w-[60ch]">
                  {project.tagline}
                </p>
              </div>

              {/* Verified Resume & README Highlights */}
              <ul className="m-0 p-0 list-none flex flex-col gap-3">
                {project.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-base text-bone leading-[1.58]"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 bg-lime shrink-0 mt-2.5"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Embedded Interactive System State Inspector (Lives right inside the project!) */}
              <div data-ui="state-inspector" className="bg-carbon p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-sm font-bold text-bone">
                    {project.interactivePrompt}
                  </span>
                  <div
                    role="radiogroup"
                    aria-label={`${project.title} interactive states`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.states.map((st, idx) => {
                      const active = idx === stateIdx;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setStateIdx(idx)}
                          className="px-3 py-1.5 text-sm font-semibold cursor-pointer transition-colors duration-200"
                          style={{
                            backgroundColor: active ? '#C8F169' : '#202328',
                            color: active ? '#0E0F10' : '#F2F4EF',
                          }}
                        >
                          {st.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  aria-live="polite"
                  className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                >
                  <div className="md:col-span-7 flex flex-col gap-3">
                    <div>
                      <span className="text-sm text-stone block mb-1">Input</span>
                      <p className="m-0 text-base text-bone leading-[1.5]">
                        {currentState.input}
                      </p>
                    </div>
                    <div>
                      <span className="text-sm text-stone block mb-1">System behavior</span>
                      <p className="m-0 text-base text-stone leading-[1.5]">
                        {currentState.modelAction}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-charcoal p-4 flex flex-col gap-2">
                    <span
                      className="self-start px-2.5 py-1 text-sm font-bold leading-none"
                      style={{ backgroundColor: badge.bg, color: badge.ink }}
                    >
                      {badge.label}
                    </span>
                    <span className="font-display font-bold text-lg text-bone leading-tight pt-1">
                      {currentState.systemOutcome}
                    </span>
                    <span className="text-sm text-stone leading-[1.45]">
                      {currentState.detail}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    translate="no"
                    className="px-3 py-1.5 bg-slate-panel text-bone text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Proof, Limitation & Direct Links */}
              <div className="flex flex-col gap-5 pt-2">
                <div className="flex flex-col gap-1.5 text-sm leading-[1.55]">
                  <span className="text-lime font-semibold tabular-nums">
                    {project.proofLine}
                  </span>
                  <span className="text-stone">
                    Note: {project.limitation}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-lime text-carbon hover:bg-lime-hover text-sm font-bold transition-colors duration-200"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </a>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-carbon text-bone hover:bg-slate-panel text-sm font-semibold transition-colors duration-200"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight className="w-4 h-4 text-lime" strokeWidth={1.85} aria-hidden="true" />
                    </a>
                  ) : null}

                  {project.videoUrl ? (
                    <a
                      href={project.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-carbon text-bone hover:bg-slate-panel text-sm font-semibold transition-colors duration-200"
                    >
                      <Play className="w-4 h-4 text-lime" strokeWidth={1.85} aria-hidden="true" />
                      <span>Demo video</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

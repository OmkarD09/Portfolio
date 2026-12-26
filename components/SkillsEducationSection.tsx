'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EDUCATION, SKILL_GROUPS } from '@/data/portfolio';
import { EASE_GSAP_EDITORIAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function SkillsEducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const rows = sectionRef.current?.querySelectorAll('.skill-row');
      if (rows && rows.length > 0) {
        gsap.fromTo(
          rows,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.6,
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
      id="skills"
      ref={sectionRef}
      data-chapter="charcoal"
      className="w-full bg-charcoal text-bone px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32"
    >
      {/* Technical Skills */}
      <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
        <h2 className="m-0 font-display font-extrabold text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.03em] text-bone">
          Technical stack
        </h2>
        <p className="m-0 text-base text-stone max-w-[44ch] leading-[1.55]">
          Core languages, frameworks, AI pipelines, and data tools used across shipped projects and hackathons.
        </p>
      </div>

      <div className="w-full flex flex-col gap-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="skill-row grid grid-cols-1 lg:grid-cols-12 gap-4 items-start lg:items-center bg-carbon px-6 py-5"
          >
            <h3 className="lg:col-span-3 m-0 font-display font-bold text-lg text-lime">
              {group.category}
            </h3>
            <div className="lg:col-span-9 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  translate="no"
                  className="px-3 py-1.5 bg-charcoal text-bone text-sm font-medium transition-colors duration-200 hover:bg-lime hover:text-carbon"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Education Anchor */}
      <div id="education" className="w-full pt-24 sm:pt-28 lg:pt-32 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <h2 className="lg:col-span-4 m-0 font-display font-extrabold text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.03em] text-bone">
            Education
          </h2>

          <div className="lg:col-span-8 bg-carbon p-6 sm:p-8 lg:p-10 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h3 className="m-0 font-display font-bold text-xl sm:text-3xl tracking-[-0.02em] text-bone leading-tight">
                  {EDUCATION.school}
                </h3>
                <p className="m-0 text-base text-stone">
                  {EDUCATION.university} · {EDUCATION.location}
                </p>
              </div>
              <span className="px-3.5 py-1.5 bg-lime text-carbon text-sm font-bold tabular-nums self-start shrink-0">
                CGPA {EDUCATION.cgpa}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-base">
              <span className="font-semibold text-bone">{EDUCATION.degree}</span>
              <span className="text-stone tabular-nums">{EDUCATION.period}</span>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <span className="text-sm font-semibold text-stone">
                Relevant coursework
              </span>
              <div className="flex flex-wrap gap-2">
                {EDUCATION.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 bg-charcoal text-bone text-sm font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

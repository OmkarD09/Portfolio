'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Search, X } from 'lucide-react';
import { OPEN_SOURCE, OWNER, PROJECTS } from '@/data/portfolio';
import { usePortfolio } from '@/components/PortfolioContext';
import { motionTokens } from '@/lib/motion';

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, jumpToProject } = usePortfolio();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!paletteOpen) {
      setQuery('');
      return;
    }

    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      if (window.innerWidth >= 768) {
        inputRef.current?.focus();
      }
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [paletteOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const q = query.trim().toLowerCase();
  const filteredProjects = PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q)) ||
      (p.recognition ?? '').toLowerCase().includes(q)
  );
  const filteredOss = OPEN_SOURCE.filter(
    (o) =>
      o.repo.toLowerCase().includes(q) ||
      o.org.toLowerCase().includes(q)
  );

  return (
    <AnimatePresence>
      {paletteOpen ? (
        <motion.div
          key="palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : motionTokens.duration.instant,
            ease: motionTokens.easing.editorial,
          }}
          onClick={() => setPaletteOpen(false)}
          className="fixed inset-0 z-[80] bg-carbon/85 flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation index"
            onClick={(e) => e.stopPropagation()}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : motionTokens.duration.fast,
              ease: motionTokens.easing.expoOut,
            }}
            className="w-full max-w-xl bg-charcoal text-bone flex flex-col overflow-hidden"
            style={{
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.6)',
              overscrollBehavior: 'contain',
            }}
          >
            <div className="px-5 py-4 bg-carbon flex items-center gap-3 focus-within:ring-2 focus-within:ring-inset focus-within:ring-lime">
              <Search className="w-4 h-4 text-stone shrink-0" strokeWidth={1.85} aria-hidden="true" />
              <label htmlFor="palette-search" className="sr-only">
                Search projects or open source repositories
              </label>
              <input
                id="palette-search"
                ref={inputRef}
                type="text"
                name="command-search"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, open source…"
                className="w-full bg-transparent text-base text-bone placeholder:text-stone focus-visible:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Close search dialog"
                className="w-9 h-9 shrink-0 inline-flex items-center justify-center text-stone hover:text-bone cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-5 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center justify-between gap-2 px-4 py-3 bg-carbon text-bone hover:bg-lime hover:text-carbon text-sm font-bold transition-colors duration-200 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    {copied ? (
                      <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                    )}
                    {copied ? 'Email copied' : 'Copy email'}
                  </span>
                  <span className="text-sm opacity-75 truncate">{OWNER.email.split('@')[0]}</span>
                </button>

                <a
                  href={OWNER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-4 py-3 bg-carbon text-bone hover:bg-lime hover:text-carbon text-sm font-bold transition-colors duration-200"
                >
                  <span>GitHub profile</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                </a>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email copied to clipboard' : ''}
              </span>

              {filteredProjects.length > 0 ? (
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-stone pb-1">
                    Selected projects
                  </span>
                  {filteredProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => jumpToProject(proj.id)}
                      className="w-full px-4 py-3 bg-carbon hover:bg-slate-panel text-left flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer"
                    >
                      <span translate="no" className="text-base font-semibold text-bone truncate">
                        {proj.title}
                      </span>
                      <span className="text-sm text-lime font-semibold shrink-0">
                        Jump
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}

              {filteredOss.length > 0 ? (
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-stone pb-1">
                    Open source
                  </span>
                  {filteredOss.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-4 py-3 bg-carbon hover:bg-slate-panel flex items-center justify-between gap-3 transition-colors duration-200"
                    >
                      <span translate="no" className="text-base font-semibold text-bone truncate">
                        {item.repo}
                      </span>
                      <span className="text-sm text-stone shrink-0">
                        {item.status}
                      </span>
                    </a>
                  ))}
                </div>
              ) : null}

              {filteredProjects.length === 0 && filteredOss.length === 0 ? (
                <p className="m-0 py-6 text-center text-sm text-stone">
                  No matching projects or repositories.
                </p>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

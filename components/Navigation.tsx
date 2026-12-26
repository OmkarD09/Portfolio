'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { OWNER } from '@/data/portfolio';
import { usePortfolio } from '@/components/PortfolioContext';
import { motionTokens } from '@/lib/motion';

type ChapterTheme = 'carbon' | 'charcoal' | 'lime';

const THEME_MAP: Record<
  ChapterTheme,
  { bg: string; ink: string; muted: string; ctaBg: string; ctaInk: string }
> = {
  carbon: {
    bg: '#0E0F10',
    ink: '#F2F4EF',
    muted: '#9BA19B',
    ctaBg: '#C8F169',
    ctaInk: '#0E0F10',
  },
  charcoal: {
    bg: '#17191C',
    ink: '#F2F4EF',
    muted: '#9BA19B',
    ctaBg: '#C8F169',
    ctaInk: '#0E0F10',
  },
  lime: {
    bg: '#C8F169',
    ink: '#0E0F10',
    muted: '#171C0B',
    ctaBg: '#0E0F10',
    ctaInk: '#F2F4EF',
  },
};

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#open-source', label: 'Open Source' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
] as const;

export function Navigation() {
  const { setPaletteOpen } = usePortfolio();
  const [chapter, setChapter] = useState<ChapterTheme>('carbon');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const updateChapter = () => {
      ticking = false;
      const probeY = 42;
      const sections = document.querySelectorAll<HTMLElement>('[data-chapter]');
      let found: ChapterTheme = 'carbon';

      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const val = el.dataset.chapter as ChapterTheme | undefined;
          if (val && val in THEME_MAP) {
            found = val;
          }
          break;
        }
      }

      setChapter((prev) => (prev === found ? prev : found));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateChapter);
      }
    };

    updateChapter();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const theme = THEME_MAP[chapter];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-[background-color,color] duration-300"
      style={{ backgroundColor: theme.bg, color: theme.ink }}
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#top"
          translate="no"
          className="inline-flex items-center gap-2.5 font-display font-bold text-lg tracking-[-0.03em] leading-none hover:opacity-80 transition-opacity duration-200 whitespace-nowrap"
          style={{ color: theme.ink }}
        >
          <span
            aria-hidden="true"
            className="w-4 h-4 relative inline-block shrink-0"
          >
            <span
              className="absolute top-0 left-0 w-2.5 h-2.5"
              style={{ backgroundColor: chapter === 'lime' ? '#0E0F10' : '#C8F169' }}
            />
            <span
              className="absolute bottom-0 right-0 w-2.5 h-2.5"
              style={{ backgroundColor: chapter === 'lime' ? '#F2F4EF' : '#F2F4EF' }}
            />
          </span>
          <span>{OWNER.brand}</span>
        </a>

        <nav aria-label="Primary Navigation" className="flex items-center gap-4 xl:gap-7">
          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium leading-none hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
                style={{ color: theme.muted }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command search (Command K)"
            className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium leading-none hover:opacity-75 transition-opacity duration-200 cursor-pointer whitespace-nowrap"
            style={{ color: theme.ink }}
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden xl:inline">⌘&nbsp;K</span>
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold leading-none hover:opacity-85 transition-opacity duration-200 active:scale-[0.98] whitespace-nowrap"
            style={{ backgroundColor: theme.ctaBg, color: theme.ctaInk }}
          >
            <span>Connect</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 cursor-pointer hover:opacity-80 transition-opacity duration-200"
            style={{ color: theme.ink }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-panel"
            role="region"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : motionTokens.duration.fast,
              ease: motionTokens.easing.editorial,
            }}
            className="lg:hidden px-5 pb-8 pt-4 flex flex-col gap-4"
            style={{ backgroundColor: theme.bg, color: theme.ink }}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-bold tracking-[-0.02em] py-2 hover:opacity-75 transition-opacity duration-200"
                  style={{ color: theme.ink }}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setPaletteOpen(true);
                }}
                className="text-left text-2xl font-bold tracking-[-0.02em] py-2 cursor-pointer hover:opacity-75 transition-opacity duration-200"
                style={{ color: theme.muted }}
              >
                Search
              </button>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-between px-5 py-4 text-base font-bold"
              style={{ backgroundColor: theme.ctaBg, color: theme.ctaInk }}
            >
              <span>Connect</span>
              <ArrowUpRight className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

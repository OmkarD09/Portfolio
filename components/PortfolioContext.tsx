'use client';

import React, { createContext, use, useCallback, useEffect, useState } from 'react';
import { PROJECTS } from '@/data/portfolio';

interface PortfolioContextValue {
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  jumpToProject: (id: string) => void;
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const jumpToProject = useCallback((id: string) => {
    setActiveProjectId(id);
    setPaletteOpen(false);
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape' && paletteOpen) {
        setPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen]);

  return (
    <PortfolioContext
      value={{
        activeProjectId,
        setActiveProjectId,
        jumpToProject,
        paletteOpen,
        setPaletteOpen,
      }}
    >
      {children}
    </PortfolioContext>
  );
}

export function usePortfolio() {
  const ctx = use(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}

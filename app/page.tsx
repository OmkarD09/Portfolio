import React from 'react';
import { PortfolioProvider } from '@/components/PortfolioContext';
import { Navigation } from '@/components/Navigation';
import { KineticHero } from '@/components/KineticHero';
import { WorkShowcase } from '@/components/WorkShowcase';
import { OpenSourceSection } from '@/components/OpenSourceSection';
import { AchievementsSection } from '@/components/AchievementsSection';
import { SkillsEducationSection } from '@/components/SkillsEducationSection';
import { ContactFooter } from '@/components/ContactFooter';
import { CommandPalette } from '@/components/CommandPalette';

export default function Home() {
  return (
    <PortfolioProvider>
      <div className="min-h-[100dvh] w-full bg-carbon text-bone">
        <Navigation />
        <main id="main-content" className="w-full">
          <KineticHero />
          <WorkShowcase />
          <OpenSourceSection />
          <AchievementsSection />
          <SkillsEducationSection />
        </main>
        <ContactFooter />
        <CommandPalette />
      </div>
    </PortfolioProvider>
  );
}

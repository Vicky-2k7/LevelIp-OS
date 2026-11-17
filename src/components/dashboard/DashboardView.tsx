import React from 'react';
import { AcademicProtectionBanner } from './AcademicProtectionBanner';
import { TimeCapitalCard } from './TimeCapitalCard';
import { HeroFocus } from './HeroFocus';
import { ReadinessGauge } from './ReadinessGauge';
import { UpcomingDeadlines } from './UpcomingDeadlines';
import { QuestionAnswerGrid } from './QuestionAnswerGrid';
import { FocusDashboardCard } from '../focus/FocusDashboardCard';

export const DashboardView: React.FC = () => {
  return (
    <div className="space-y-4 pb-8">
      {/* Academic protection banner */}
      <AcademicProtectionBanner />

      {/* TIME IS CAPITAL — always visible at top */}
      <TimeCapitalCard />

      {/* Focus tracking card */}
      <FocusDashboardCard />

      {/* Primary focus card — full width */}
      <HeroFocus />

      {/* Two-column: readiness + deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ReadinessGauge />
        <UpcomingDeadlines />
      </div>

      {/* Strategic insights grid */}
      <QuestionAnswerGrid />
    </div>
  );
};

import React, { useState } from 'react';
import { RoadmapProvider, useRoadmap } from './context/RoadmapContext';
import { FocusProvider } from './context/FocusContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { DashboardView } from './components/dashboard/DashboardView';
import { MasterRoadmapView } from './components/roadmap/MasterRoadmapView';
import { SkillTreeView } from './components/skills/SkillTreeView';
import { WeeklyPlannerView } from './components/planner/WeeklyPlannerView';
import { DailyTrackerView } from './components/planner/DailyTrackerView';
import { ProjectsView } from './components/projects/ProjectsView';
import { PlacementPrepView } from './components/placement/PlacementPrepView';
import { ResearchTrackerView } from './components/research/ResearchTrackerView';
import { CalendarView } from './components/calendar/CalendarView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { SettingsView } from './components/settings/SettingsView';
import { HabitsView } from './components/habits/HabitsView';
import { DsaPracticeView } from './components/dsa/DsaPracticeView';

const MainLayout: React.FC = () => {
  const { currentView } = useRoadmap();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    localStorage.getItem('levelup_sidebar_collapsed') === 'true'
  );

  const handleToggleCollapse = () => {
    setSidebarCollapsed(c => {
      const next = !c;
      localStorage.setItem('levelup_sidebar_collapsed', String(next));
      return next;
    });
  };

  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':  return <DashboardView />;
      case 'roadmap':    return <MasterRoadmapView />;
      case 'skills':     return <SkillTreeView />;
      case 'planner':    return <WeeklyPlannerView />;
      case 'daily':      return <DailyTrackerView />;
      case 'habits':     return <HabitsView />;
      case 'projects':   return <ProjectsView />;
      case 'placement':  return <PlacementPrepView />;
      case 'dsa':        return <DsaPracticeView />;
      case 'research':   return <ResearchTrackerView />;
      case 'calendar':   return <CalendarView />;
      case 'analytics':  return <AnalyticsView />;
      case 'settings':   return <SettingsView />;
      default:           return <DashboardView />;
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--bg-app)', color: 'var(--text-primary)', fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
      />

      {/* Content — dynamic left margin matching sidebar width */}
      <div
        className="flex flex-col min-h-screen"
        style={{
          marginLeft: sidebarCollapsed ? 56 : 220,
          transition: 'margin-left 0.2s ease',
          flex: 1,
          minWidth: 0,
        }}
      >
        <Header onMobileMenuToggle={() => setMobileMenuOpen(p => !p)} />
        <main className="flex-1 overflow-auto">
          <div className="page-container">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => (
  <RoadmapProvider>
    <FocusProvider>
      <MainLayout />
    </FocusProvider>
  </RoadmapProvider>
);

export default App;

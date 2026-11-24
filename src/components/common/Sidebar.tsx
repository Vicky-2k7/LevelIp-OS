import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import {
  LayoutDashboard, Compass, Network, CalendarRange, CheckSquare,
  FolderGit2, Briefcase, FileText, Calendar, BarChart3,
  Settings, X, Activity, Flame, Code2, ChevronRight, ChevronLeft
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard',      icon: LayoutDashboard },
      { id: 'roadmap',   label: 'Master Roadmap', icon: Compass },
      { id: 'skills',    label: 'Skill Tree',     icon: Network },
    ]
  },
  {
    label: 'Execution',
    items: [
      { id: 'planner',  label: 'Weekly Planner', icon: CalendarRange },
      { id: 'daily',    label: 'Daily Tracker',  icon: CheckSquare },
      { id: 'habits',   label: 'Habits',         icon: Activity },
      { id: 'projects', label: 'Projects',       icon: FolderGit2 },
    ]
  },
  {
    label: 'Career',
    items: [
      { id: 'placement', label: 'Placement Prep',   icon: Briefcase },
      { id: 'dsa',       label: 'DSA Practice',     icon: Code2 },
      { id: 'research',  label: 'Research Tracker', icon: FileText },
      { id: 'calendar',  label: 'Calendar',         icon: Calendar },
    ]
  },
  {
    label: 'Tools',
    items: [
      { id: 'analytics', label: 'Analytics', icon: BarChart3 },
      { id: 'settings',  label: 'Settings',  icon: Settings },
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  onMobileClose,
  collapsed,
  onToggleCollapse,
}) => {
  const { currentView, setCurrentView, profile, streakDays } = useRoadmap();

  const handleNav = (id: string) => {
    setCurrentView(id);
    onMobileClose();
  };

  const sidebarWidth = collapsed ? 56 : 220;

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      style={{
        width: sidebarWidth,
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-subtle)',
        transition: 'width 0.2s ease, transform 0.25s ease-in-out',
        overflow: 'hidden',
      }}
    >
      {/* Brand */}
      <div
        className="flex items-center justify-between flex-shrink-0"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          padding: collapsed ? '10px 0' : '10px 14px',
          justifyContent: collapsed ? 'center' : 'space-between',
          minHeight: 52,
        }}
      >
        <div className="flex items-center gap-2.5" style={{ overflow: 'hidden' }}>
          {/* LVL Badge */}
          <div
            className="flex items-center justify-center font-bold font-mono flex-shrink-0"
            style={{
              width: 28,
              height: 28,
              fontSize: 10,
              borderRadius: 6,
              background: 'var(--accent-dim)',
              color: 'var(--accent)',
              border: '1px solid var(--border-accent)',
            }}
          >
            LVL
          </div>
          {/* Text — hidden when collapsed */}
          {!collapsed && (
            <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
              <div className="font-bold leading-tight" style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                LEVELUP OS
              </div>
              <div className="font-medium" style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                BTech CSE · AI/ML
              </div>
            </div>
          )}
        </div>
        {/* Mobile close — only when expanded on mobile */}
        {!collapsed && (
          <button
            onClick={onMobileClose}
            className="lg:hidden p-1 rounded"
            style={{ color: 'var(--text-muted)', flexShrink: 0 }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto overflow-x-hidden py-3"
        style={{ padding: collapsed ? '12px 0' : '12px 10px', display: 'flex', flexDirection: 'column', gap: 16 }}
      >
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            {/* Group label — hidden when collapsed */}
            {!collapsed && (
              <div
                className="section-label px-2 mb-1"
                style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
              >
                {group.label}
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {group.items.map(item => {
                const Icon = item.icon;
                const active = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    title={collapsed ? item.label : undefined}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: collapsed ? 0 : 8,
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      height: 36,
                      width: '100%',
                      borderRadius: 6,
                      cursor: 'pointer',
                      border: 'none',
                      paddingLeft: collapsed ? 0 : 8,
                      paddingRight: collapsed ? 0 : 8,
                      transition: 'background 0.15s',
                      background: active ? 'var(--cyan-dim)' : 'transparent',
                      borderLeft: active ? '2px solid var(--cyan)' : '2px solid transparent',
                      color: active ? 'var(--cyan)' : 'var(--text-secondary)',
                      fontSize: 12,
                      fontWeight: active ? 600 : 400,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                    }}
                  >
                    <Icon size={15} style={{ flexShrink: 0 }} />
                    {!collapsed && <span style={{ fontSize: 12 }}>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User status card — hidden when collapsed */}
      {!collapsed && (
        <div
          className="mx-2.5 mb-2 rounded-md p-3"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            fontSize: 11,
            flexShrink: 0,
          }}
        >
          <div className="font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>
            {profile.name}
          </div>
          <div className="mb-1.5 leading-relaxed" style={{ color: 'var(--text-muted)', fontSize: 10 }}>
            {profile.currentYear}
          </div>
          <div className="flex items-center gap-1" style={{ color: 'var(--warn)' }}>
            <Flame size={11} />
            <span className="font-semibold tabnum">{streakDays}</span>
            <span style={{ color: 'var(--text-muted)' }}>day streak</span>
          </div>
        </div>
      )}

      {/* Collapsed streak indicator */}
      {collapsed && (
        <div
          className="flex items-center justify-center mb-2 flex-shrink-0"
          title={`${streakDays} day streak`}
          style={{ color: 'var(--warn)', fontSize: 11, fontWeight: 600 }}
        >
          <Flame size={13} />
        </div>
      )}

      {/* Collapse toggle button */}
      <button
        onClick={onToggleCollapse}
        className="hidden lg:flex items-center justify-center flex-shrink-0"
        style={{
          height: 36,
          background: 'transparent',
          border: 'none',
          borderTop: '1px solid var(--border-subtle)',
          cursor: 'pointer',
          color: 'var(--text-muted)',
          width: '100%',
        }}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
      </button>
    </aside>
  );
};

import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import {
  LayoutDashboard, Compass, Network, CalendarRange, CheckSquare,
  FolderGit2, Briefcase, FileText, Calendar, BarChart3,
  Settings, X, Activity, Flame, Code2
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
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
      { id: 'placement', label: 'Placement Prep',    icon: Briefcase },
      { id: 'dsa',       label: 'DSA Practice',      icon: Code2 },
      { id: 'research',  label: 'Research Tracker',  icon: FileText },
      { id: 'calendar',  label: 'Calendar',          icon: Calendar },
    ]
  },
  {
    label: 'Tools',
    items: [
      { id: 'analytics', label: 'Analytics',        icon: BarChart3 },
      { id: 'settings',  label: 'Settings',         icon: Settings },
    ]
  }
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const { currentView, setCurrentView, profile, streakDays } = useRoadmap();

  const handleNav = (id: string) => {
    setCurrentView(id);
    onMobileClose();
  };

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col transition-transform duration-250 ease-in-out lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      style={{
        width: 200,
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border-subtle)',
      }}
    >
      {/* Brand */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded flex items-center justify-center text-[10px] font-bold font-mono flex-shrink-0"
            style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
          >
            LVL
          </div>
          <div>
            <div className="font-bold text-[13px] leading-tight" style={{ color: 'var(--text-primary)' }}>LEVELUP OS</div>
            <div className="text-[10px] font-medium" style={{ color: 'var(--text-muted)' }}>BTech CSE · AI/ML</div>
          </div>
        </div>
        <button
          onClick={onMobileClose}
          className="lg:hidden p-1 rounded transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <X size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
        {NAV_GROUPS.map(group => (
          <div key={group.label}>
            <div className="section-label px-2 mb-1">{group.label}</div>
            <div className="space-y-0.5">
              {group.items.map(item => {
                const Icon = item.icon;
                const active = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`nav-item ${active ? 'active' : ''}`}
                  >
                    <Icon size={14} className="flex-shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User status card */}
      <div
        className="mx-2.5 mb-2.5 rounded-md p-3 text-[11px]"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        <div className="font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>{profile.name}</div>
        <div className="mb-1.5 leading-relaxed" style={{ color: 'var(--text-muted)', fontSize: 10 }}>
          {profile.currentYear}
        </div>
        <div className="flex items-center gap-1" style={{ color: 'var(--warn)' }}>
          <Flame size={11} />
          <span className="font-semibold tabnum">{streakDays}</span>
          <span style={{ color: 'var(--text-muted)' }}>day streak</span>
        </div>
      </div>
    </aside>
  );
};

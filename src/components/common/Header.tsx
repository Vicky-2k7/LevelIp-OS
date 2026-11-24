import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { ShieldAlert, Shield, Flame, Award, Menu, Sun, Moon, Monitor } from 'lucide-react';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuToggle }) => {
  const {
    profile,
    toggleAcademicProtection,
    streakDays,
    placementReadinessScore,
    theme,
    setTheme,
  } = useRoadmap();

  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  );

  useEffect(() => {
    const t = setInterval(() =>
      setClock(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      ),
    1000);
    return () => clearInterval(t);
  }, []);

  // Cycle theme: dark → light → system → dark
  const cycleTheme = () => {
    if (theme === 'dark')        { setTheme('light'); }
    else if (theme === 'light')  { setTheme('system'); }
    else                         { setTheme('dark'); }
  };

  const ThemeIcon  = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;
  const themeLabel = theme === 'dark' ? 'Dark' : theme === 'light' ? 'Light' : 'System';

  return (
    <header
      className="app-header"
      style={{ background: 'var(--bg-sidebar)', borderBottom: '1px solid var(--border-subtle)' }}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={onMobileMenuToggle}
        className="lg:hidden btn btn-ghost p-1.5"
        aria-label="Open menu"
      >
        <Menu size={16} />
      </button>

      {/* Live clock (IST) */}
      <div
        className="hidden md:flex items-center gap-1.5 font-mono font-semibold tabnum"
        style={{ color: 'var(--cyan)', letterSpacing: '0.05em', fontSize: 13 }}
      >
        {clock}
      </div>

      {/* Separator dot */}
      <span className="hidden md:inline" style={{ color: 'var(--border)', fontSize: 12, margin: '0 2px' }}>•</span>

      {/* Current course/position — compact */}
      <div className="flex-1 min-w-0 hidden md:flex items-center gap-2">
        <span className="font-medium truncate" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
          Position:
        </span>
        <span
          className="font-semibold px-2 py-0.5 rounded font-mono truncate"
          style={{
            fontSize: 11,
            background: 'var(--warn-dim)',
            color: 'var(--warn)',
            border: '1px solid #F4B74030',
          }}
        >
          {profile.currentCourseTopic}
        </span>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Academic protection toggle */}
        <button
          onClick={toggleAcademicProtection}
          className="flex items-center gap-1.5 btn"
          style={
            profile.academicProtectionActive
              ? { background: 'var(--warn-dim)', color: 'var(--warn)', border: '1px solid #F4B74035' }
              : { background: 'var(--bg-elevated)', color: 'var(--text-muted)', border: '1px solid var(--border)' }
          }
          title="Toggle Academic Protection (exam mode)"
        >
          {profile.academicProtectionActive ? <ShieldAlert size={13} /> : <Shield size={13} />}
          <span className="hidden sm:inline font-semibold" style={{ fontSize: 11 }}>
            {profile.academicProtectionActive ? 'Exam Mode' : 'Normal'}
          </span>
        </button>

        {/* Streak */}
        <div
          className="flex items-center gap-1 px-2 py-1 rounded font-semibold font-mono tabnum"
          style={{
            fontSize: 11,
            background: 'var(--bg-elevated)',
            color: 'var(--warn)',
            border: '1px solid var(--border)',
          }}
          title="Current study streak (Asia/Kolkata)"
        >
          <Flame size={12} className="fill-current" />
          <span>{streakDays}d</span>
        </div>

        {/* Readiness */}
        <div
          className="hidden sm:flex items-center gap-1 px-2 py-1 rounded font-semibold font-mono tabnum"
          style={{
            fontSize: 11,
            background: 'var(--bg-elevated)',
            color: 'var(--accent)',
            border: '1px solid var(--border)',
          }}
          title="Placement readiness index"
        >
          <Award size={12} />
          <span>{placementReadinessScore}%</span>
        </div>

        {/* Theme toggle */}
        <button
          onClick={cycleTheme}
          className="btn btn-ghost p-1.5"
          title={`Theme: ${themeLabel} — click to cycle`}
          style={{ border: '1px solid var(--border)' }}
        >
          <ThemeIcon size={13} style={{ color: 'var(--text-muted)' }} />
        </button>
      </div>
    </header>
  );
};

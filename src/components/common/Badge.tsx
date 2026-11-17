import React from 'react';
import { SkillCategory } from '../../types/roadmap';

interface BadgeProps {
  category?: SkillCategory | string;
  children: React.ReactNode;
  size?: 'sm' | 'md';
  className?: string;
}

const CATEGORY_STYLES: Record<string, { bg: string; color: string; border: string }> = {
  'must-have': { bg: 'var(--accent-dim)',    color: 'var(--accent)',   border: '#20C99730' },
  'useful':    { bg: 'var(--warn-dim)',      color: 'var(--warn)',     border: '#F4B74030' },
  'optional':  { bg: 'var(--violet-dim)',    color: 'var(--violet)',   border: '#A78BFA30' },
  'academic':  { bg: 'var(--blue-dim)',      color: 'var(--blue)',     border: '#60A5FA30' },
  'exam':      { bg: 'var(--warn-dim)',      color: 'var(--warn)',     border: '#F4B74030' },
  'research':  { bg: 'var(--violet-dim)',    color: 'var(--violet)',   border: '#A78BFA30' },
  'career-milestone': { bg: 'var(--accent-dim)', color: 'var(--accent)', border: '#20C99730' },
  'project-deadline': { bg: '#60A5FA20',    color: 'var(--blue)',     border: '#60A5FA30' },
  'default':   { bg: '#253143',             color: 'var(--text-secondary)', border: 'var(--border)' },
};

export const Badge: React.FC<BadgeProps> = ({ category = 'default', children, size = 'md', className = '' }) => {
  const style = CATEGORY_STYLES[category] || CATEGORY_STYLES['default'];
  const fontSize = size === 'sm' ? '10px' : '10px';
  const padding  = size === 'sm' ? '1px 5px' : '2px 6px';

  return (
    <span
      className={`inline-flex items-center font-semibold uppercase tracking-wide rounded ${className}`}
      style={{
        background: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        fontSize,
        padding,
        letterSpacing: '0.04em',
        lineHeight: 1.4,
        borderRadius: 4,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
};

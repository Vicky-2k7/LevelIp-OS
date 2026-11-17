import React from 'react';
import { SkillCategory } from '../../types/roadmap';

interface ProgressBarProps {
  // New API
  value?: number;
  variant?: 'accent' | 'warn' | 'danger' | 'violet';
  // Old API (legacy compat)
  progress?: number;
  category?: SkillCategory | string;
  height?: number | 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const CATEGORY_TO_VARIANT: Record<string, string> = {
  'must-have': 'accent',
  'useful':    'warn',
  'optional':  'violet',
  'academic':  'accent',
};

const VARIANT_COLORS: Record<string, string> = {
  accent:  'var(--accent)',
  warn:    'var(--warn)',
  danger:  '#EF4444',
  violet:  'var(--violet)',
};

const HEIGHT_MAP: Record<string, number> = { sm: 3, md: 4, lg: 6 };

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  variant,
  progress,
  category,
  height = 4,
  showLabel = false,
  className = '',
}) => {
  // Resolve value
  const pct = Math.min(100, Math.max(0, value ?? progress ?? 0));

  // Resolve variant
  const resolvedVariant = variant ?? CATEGORY_TO_VARIANT[category ?? ''] ?? 'accent';
  const color = VARIANT_COLORS[resolvedVariant] ?? VARIANT_COLORS.accent;

  // Resolve height
  const heightPx = typeof height === 'string' ? HEIGHT_MAP[height] ?? 4 : height;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div
        className="flex-1 overflow-hidden"
        style={{ height: heightPx, background: 'var(--bg-elevated)', borderRadius: 99 }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: color,
            borderRadius: 99,
            transition: 'width 0.4s ease',
          }}
        />
      </div>
      {showLabel && (
        <span
          className="text-[10px] font-semibold font-mono tabnum flex-shrink-0"
          style={{ color: 'var(--text-muted)', minWidth: 28 }}
        >
          {pct}%
        </span>
      )}
    </div>
  );
};

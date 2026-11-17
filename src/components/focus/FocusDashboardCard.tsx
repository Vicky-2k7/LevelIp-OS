import React from 'react';
import { Zap, Clock, Flame } from 'lucide-react';
import { useFocus } from '../../context/FocusContext';
import { useRoadmap } from '../../context/RoadmapContext';

const fmtFocusTime = (secs: number): string => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return `${secs}s`;
};

const fmtCountdown = (secs: number): string => {
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return `${mm}:${ss}`;
};

const S: Record<string, React.CSSProperties> = {
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 12,
    padding: 16,
  },
  progressBar: {
    height: 4,
    borderRadius: 4,
    background: 'var(--border-subtle)',
    overflow: 'hidden',
    marginTop: 6,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    background: 'var(--accent)',
    transition: 'width 0.5s ease',
  },
  statBox: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: 2,
  },
};

export const FocusDashboardCard: React.FC = () => {
  const { todayStats, streak, settings, timerState, remainingSeconds } = useFocus();
  const { setCurrentView } = useRoadmap();

  const hasStats = todayStats && (todayStats.totalFocusedSeconds > 0 || todayStats.completedSessions > 0);
  const targetPct = settings.dailyFocusTargetSecs > 0
    ? Math.min(100, Math.round(((todayStats?.totalFocusedSeconds ?? 0) / settings.dailyFocusTargetSecs) * 100))
    : 0;

  return (
    <div style={S.card}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap size={14} color="var(--accent)" />
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Focus</span>
        </div>
        {streak && streak.currentStreak > 0 && (
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: 'var(--warn-dim)', borderRadius: 10,
              padding: '2px 8px', fontSize: 11,
              color: 'var(--warn)', fontWeight: 600,
            }}
          >
            <Flame size={11} />
            {streak.currentStreak}d streak
          </div>
        )}
      </div>

      {/* Live timer indicator */}
      {timerState.isActive && (
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--accent-dim)', borderRadius: 8,
            padding: '8px 12px', marginBottom: 10,
          }}
        >
          <span
            style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--accent)', display: 'inline-block',
              animation: 'dashPulse 1.4s ease-in-out infinite',
            }}
          />
          <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
            {timerState.mode === 'work' ? 'Focusing' : 'On Break'} —
          </span>
          <span style={{ fontSize: 14, fontFamily: 'monospace', fontWeight: 700, color: 'var(--accent)' }}>
            {fmtCountdown(remainingSeconds)}
          </span>
          <span style={{ fontSize: 10, color: 'var(--text-muted)', marginLeft: 'auto' }}>remaining</span>
        </div>
      )}

      {hasStats ? (
        <>
          {/* Big time */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              {fmtFocusTime(todayStats.totalFocusedSeconds)}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>focused today</div>
          </div>

          {/* Stats row */}
          <div className="flex justify-between mb-3">
            <div style={S.statBox}>
              <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
                {todayStats.completedSessions}
              </span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>done</span>
            </div>
            {todayStats.interruptedSessions > 0 && (
              <div style={S.statBox}>
                <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--danger)' }}>
                  {todayStats.interruptedSessions}
                </span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>interrupted</span>
              </div>
            )}
            <div style={S.statBox}>
              <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
                {targetPct}%
              </span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>of target</span>
            </div>
          </div>

          {/* Target progress bar */}
          <div style={{ marginBottom: 12 }}>
            <div className="flex justify-between mb-1">
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Daily Target</span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                {fmtFocusTime(todayStats.totalFocusedSeconds)} / {fmtFocusTime(settings.dailyFocusTargetSecs)}
              </span>
            </div>
            <div style={S.progressBar}>
              <div style={{ ...S.progressFill, width: `${targetPct}%` }} />
            </div>
          </div>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '16px 0' }}>
          <Clock size={22} color="var(--text-disabled)" style={{ marginBottom: 6 }} />
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>No sessions today</div>
          <div style={{ fontSize: 11, color: 'var(--text-disabled)', marginTop: 2 }}>Start focusing to track progress</div>
        </div>
      )}

      {/* CTA */}
      {!timerState.isActive && (
        <button
          onClick={() => setCurrentView('daily')}
          style={{
            width: '100%', padding: '7px', borderRadius: 7,
            background: 'var(--accent)', color: '#000',
            fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          }}
        >
          <Zap size={12} />
          {hasStats ? 'Continue Focusing' : 'Start Focus'}
        </button>
      )}

      <style>{`
        @keyframes dashPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
};

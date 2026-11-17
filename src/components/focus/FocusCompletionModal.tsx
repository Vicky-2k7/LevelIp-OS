import React, { useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { FocusSession, FocusDayStats, FocusStreak, FocusSettings } from '../../types/focus';

interface Props {
  open: boolean;
  session: FocusSession | null;
  todayStats: FocusDayStats;
  streak: FocusStreak;
  onDismiss: () => void;
  onStartBreak: (type: 'short-break' | 'long-break') => void;
  onStartWork: () => void;
  settings: FocusSettings;
}

const fmtDuration = (secs: number): string => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
};

const S: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed', inset: 0, zIndex: 9999,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(8px)',
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: 28,
    width: '100%',
    maxWidth: 440,
    position: 'relative',
  },
  btn: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    gap: 6, padding: '9px 16px', borderRadius: 8, fontSize: 13,
    fontWeight: 500, cursor: 'pointer', border: 'none', width: '100%',
  },
  statBox: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 8, padding: '10px 12px', textAlign: 'center' as const,
  },
};

export const FocusCompletionModal: React.FC<Props> = ({
  open, session, todayStats, streak, onDismiss, onStartBreak, onStartWork, settings,
}) => {
  useEffect(() => {
    if (open && confetti) {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }
  }, [open]);

  if (!open) return null;

  const targetPct = todayStats && settings.dailyFocusTargetSecs > 0
    ? Math.min(100, Math.round((todayStats.totalFocusedSeconds / settings.dailyFocusTargetSecs) * 100))
    : 0;

  return (
    <div style={S.overlay} onClick={onDismiss}>
      <div style={S.card} onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button
          onClick={onDismiss}
          style={{
            position: 'absolute', top: 14, right: 14,
            background: 'transparent', border: 'none', cursor: 'pointer', padding: 4,
          }}
        >
          <X size={16} color="var(--text-muted)" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle size={22} color="var(--accent)" />
          <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)' }}>
            Session Complete!
          </span>
        </div>

        {/* Session details */}
        {session && (
          <div
            style={{
              background: 'var(--bg-elevated)', borderRadius: 8,
              padding: '10px 14px', marginBottom: 16, fontSize: 12,
              color: 'var(--text-secondary)',
            }}
          >
            <div className="flex justify-between">
              <span>Planned</span>
              <span style={{ color: 'var(--text-primary)' }}>{fmtDuration(session.plannedDuration)}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span>Actual focused time</span>
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{fmtDuration(session.actualDuration)}</span>
            </div>
          </div>
        )}

        {/* Today stats grid */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          <div style={S.statBox}>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>
              {fmtDuration(todayStats?.totalFocusedSeconds ?? 0)}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Today's Focus</div>
          </div>
          <div style={S.statBox}>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>
              {todayStats?.completedSessions ?? 0}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Sessions Today</div>
          </div>
          <div style={S.statBox}>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--violet)' }}>
              {streak?.currentStreak ?? 0}d
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Current Streak</div>
          </div>
          <div style={S.statBox}>
            <div style={{ fontSize: 18, fontWeight: 700, color: targetPct >= 100 ? 'var(--accent)' : 'var(--warn)' }}>
              {targetPct}%
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Target Progress</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <button
              onClick={() => onStartBreak('short-break')}
              style={{ ...S.btn, background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
            >
              Short Break (5m)
            </button>
            <button
              onClick={() => onStartBreak('long-break')}
              style={{ ...S.btn, background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
            >
              Long Break (15m)
            </button>
          </div>
          <button
            onClick={onStartWork}
            style={{ ...S.btn, background: 'var(--accent)', color: '#000' }}
          >
            Another Focus Session
          </button>
        </div>

        {/* Footer note */}
        <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 14 }}>
          Great work! Keep the momentum going. 🚀
        </p>
      </div>
    </div>
  );
};

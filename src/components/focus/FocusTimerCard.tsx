import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play, Pause, RotateCcw, SkipForward, Settings, Volume2, VolumeX,
} from 'lucide-react';
import { useFocus } from '../../context/FocusContext';
import { useAudioAlarm } from '../../hooks/useAudioAlarm';
import type { FocusSubject, FocusSessionType, FocusSession } from '../../types/focus';
import { FocusSettingsPanel } from './FocusSettingsPanel';
import { FocusCompletionModal } from './FocusCompletionModal';

const SUBJECT_LABELS: Record<string, string> = {
  python: 'Python',
  cpp: 'C++',
  dsa: 'DSA',
  academics: 'Academics',
  'sql-dbms': 'SQL & DBMS',
  os: 'Operating Systems',
  cn: 'Computer Networks',
  projects: 'Projects',
  research: 'Research',
  other: 'Other',
};

const SUBJECTS: FocusSubject[] = [
  'python', 'cpp', 'dsa', 'academics', 'sql-dbms', 'os', 'cn', 'projects', 'research', 'other',
];

type Preset = { label: string; mode: FocusSessionType; secs: number };
const PRESETS: Preset[] = [
  { label: 'Focus 25m', mode: 'work', secs: 25 * 60 },
  { label: 'Focus 50m', mode: 'work', secs: 50 * 60 },
  { label: 'Deep Work 60m', mode: 'work', secs: 60 * 60 },
  { label: 'Short Break 5m', mode: 'short-break', secs: 5 * 60 },
  { label: 'Long Break 15m', mode: 'long-break', secs: 15 * 60 },
];

const S: Record<string, React.CSSProperties> = {
  card: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: 20 },
  btn: {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: 6, padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
    cursor: 'pointer', border: 'none', transition: 'opacity 0.15s',
  },
  btnPrimary: { background: 'var(--accent)', color: '#000' },
  btnSecondary: { background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)' },
  btnGhost: { background: 'transparent', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' },
  input: {
    background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)',
    borderRadius: 6, padding: '5px 10px', fontSize: 12, width: '100%', outline: 'none',
  },
  select: {
    background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)',
    borderRadius: 6, padding: '5px 10px', fontSize: 12, outline: 'none', width: '100%', cursor: 'pointer',
  },
  modeTab: {
    padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 500,
    cursor: 'pointer', border: 'none', transition: 'all 0.15s',
  },
};

export const FocusTimerCard: React.FC = () => {
  const {
    timerState, remainingSeconds, settings, startTimer, pauseTimer, resumeTimer, resetTimer, skipTimer,
    setMode, onSessionComplete, todayStats, streak, sessions,
  } = useFocus();
  const { playAlarm, unlockAudio } = useAudioAlarm();

  const [subject, setSubject] = useState<FocusSubject>('dsa');
  const [notes, setNotes] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [completedSession, setCompletedSession] = useState<FocusSession | null>(null);

  const displaySecs = remainingSeconds;

  // Register session complete handler
  // onSessionComplete.current is () => void — get the last session from sessions list
  useEffect(() => {
    onSessionComplete.current = () => {
      playAlarm(settings.soundTone, settings.soundVolume);
      // The most recently completed session will be at the head after context updates
      setShowModal(true);
    };
  }, [onSessionComplete, playAlarm, settings.soundTone, settings.soundVolume]);

  // Keep completedSession in sync with the latest session from context
  useEffect(() => {
    if (showModal) {
      const last = sessions
        .filter(s => s.status === 'completed')
        .sort((a, b) => b.startTime - a.startTime)[0] ?? null;
      setCompletedSession(last);
    }
  }, [showModal, sessions]);

  const handleStart = useCallback(() => {
    unlockAudio();
    if (timerState.isPaused) {
      resumeTimer();
    } else {
      startTimer(subject, notes);
    }
  }, [unlockAudio, timerState.isPaused, resumeTimer, startTimer, subject, notes]);

  const handleModeTab = (mode: FocusSessionType) => {
    if (timerState.isActive && !timerState.isPaused) return;
    setMode(mode);
  };

  const handlePreset = (p: Preset) => {
    if (timerState.isActive && !timerState.isPaused) return;
    setMode(p.mode, p.secs);
  };

  // Ring math
  const RADIUS = 52;
  const STROKE = 6;
  const CX = 60;
  const CY = 60;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const total = timerState.plannedDurationSecs || 1;
  const pct = Math.max(0, Math.min(1, displaySecs / total));
  const dashOffset = CIRCUMFERENCE * (1 - pct);
  const isWork = timerState.mode === 'work';
  const ringColor = isWork ? 'var(--accent)' : 'var(--warn)';

  const mm = String(Math.floor(displaySecs / 60)).padStart(2, '0');
  const ss = String(displaySecs % 60).padStart(2, '0');

  const modeLabel = timerState.mode === 'work' ? 'FOCUS' : timerState.mode === 'short-break' ? 'SHORT BREAK' : 'LONG BREAK';

  const sessionsBeforeLong = settings.sessionsBeforeLongBreak;
  const todayCompleted = todayStats?.completedSessions ?? 0;
  const sessionInCycle = todayCompleted % sessionsBeforeLong;

  return (
    <>
      <div style={S.card}>
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Focus Timer</span>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {sessionInCycle}/{sessionsBeforeLong} sessions
            </span>
            {settings.soundEnabled
              ? <Volume2 size={14} color="var(--text-secondary)" />
              : <VolumeX size={14} color="var(--text-disabled)" />}
            <button
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 2 }}
              onClick={() => setShowSettings(s => !s)}
              title="Settings"
            >
              <Settings size={15} color={showSettings ? 'var(--accent)' : 'var(--text-muted)'} />
            </button>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex gap-1 mb-4">
          {(['work', 'short-break', 'long-break'] as FocusSessionType[]).map(mode => (
            <button
              key={mode}
              onClick={() => handleModeTab(mode)}
              style={{
                ...S.modeTab,
                background: timerState.mode === mode ? 'var(--bg-elevated)' : 'transparent',
                color: timerState.mode === mode ? 'var(--text-primary)' : 'var(--text-muted)',
                border: timerState.mode === mode ? '1px solid var(--border)' : '1px solid transparent',
              }}
            >
              {mode === 'work' ? 'Focus' : mode === 'short-break' ? 'Short Break' : 'Long Break'}
            </button>
          ))}
        </div>

        {/* SVG Ring */}
        <div className="flex flex-col items-center mb-4">
          <svg width={120} height={120} viewBox="0 0 120 120">
            {/* Background ring */}
            <circle
              cx={CX} cy={CY} r={RADIUS}
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth={STROKE}
            />
            {/* Progress ring */}
            <circle
              cx={CX} cy={CY} r={RADIUS}
              fill="none"
              stroke={ringColor}
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              style={{
                transform: 'rotate(-90deg)',
                transformOrigin: '60px 60px',
                transition: 'stroke-dashoffset 0.5s ease',
                animation: (timerState.isActive && !timerState.isPaused) ? 'pulse 2s ease-in-out infinite' : 'none',
              }}
            />
            {/* Time text */}
            <text
              x={CX} y={CY - 6}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{
                fontSize: 28,
                fontFamily: 'monospace',
                fontWeight: 700,
                fill: 'var(--text-primary)',
              }}
            >
              {mm}:{ss}
            </text>
            {/* Mode label */}
            <text
              x={CX} y={CY + 18}
              textAnchor="middle"
              style={{ fontSize: 10, fill: 'var(--text-muted)', letterSpacing: 1 }}
            >
              {modeLabel}
            </text>
          </svg>
        </div>

        {/* Preset buttons */}
        <div className="flex flex-wrap gap-1 mb-3 justify-center">
          {PRESETS.map(p => (
            <button
              key={p.label}
              onClick={() => handlePreset(p)}
              style={{
                ...S.btnGhost,
                ...S.btn,
                padding: '3px 8px',
                fontSize: 11,
                opacity: (timerState.isActive && !timerState.isPaused) ? 0.4 : 1,
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Subject + Notes */}
        {!timerState.isActive && (
          <div className="space-y-2 mb-4">
            <select
              value={subject}
              onChange={e => setSubject(e.target.value as FocusSubject)}
              style={S.select}
            >
              {SUBJECTS.map(s => (
                <option key={s} value={s}>{SUBJECT_LABELS[s]}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Notes (optional)..."
              value={notes}
              onChange={e => setNotes(e.target.value)}
              style={S.input}
            />
          </div>
        )}

        {/* Controls */}
        <div className="flex gap-2 justify-center">
          {/* Start / Resume */}
          {(!timerState.isActive || timerState.isPaused) && (
            <button onClick={handleStart} style={{ ...S.btn, ...S.btnPrimary }}>
              <Play size={14} />
              {timerState.isPaused ? 'Resume' : 'Start'}
            </button>
          )}
          {/* Pause */}
          {timerState.isActive && !timerState.isPaused && (
            <button onClick={pauseTimer} style={{ ...S.btn, ...S.btnSecondary }}>
              <Pause size={14} /> Pause
            </button>
          )}
          {/* Reset */}
          <button onClick={resetTimer} style={{ ...S.btn, ...S.btnSecondary }}>
            <RotateCcw size={14} />
          </button>
          {/* Skip */}
          {timerState.isActive && (
            <button onClick={skipTimer} style={{ ...S.btn, ...S.btnGhost }}>
              <SkipForward size={14} />
            </button>
          )}
        </div>

        {/* Settings panel inline */}
        {showSettings && (
          <div className="mt-4">
            <FocusSettingsPanel onClose={() => setShowSettings(false)} />
          </div>
        )}
      </div>

      {/* Completion Modal */}
      <FocusCompletionModal
        open={showModal}
        session={completedSession}
        todayStats={todayStats}
        streak={streak}
        settings={settings}
        onDismiss={() => setShowModal(false)}
        onStartBreak={(type) => {
          setShowModal(false);
          setMode(type);
          startTimer(subject, notes);
        }}
        onStartWork={() => {
          setShowModal(false);
          setMode('work');
          startTimer(subject, notes);
        }}
      />

      <style>{`
        @keyframes timerPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </>
  );
};

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import type {
  FocusSession,
  FocusTimerState,
  FocusSettings,
  FocusStreak,
  FocusDayStats,
  FocusSubject,
  FocusSessionType,
} from '../types/focus';

const STORAGE_KEY = 'levelup_focus_v1';

const DEFAULT_SETTINGS: FocusSettings = {
  workDuration: 25 * 60,
  shortBreakDuration: 5 * 60,
  longBreakDuration: 15 * 60,
  sessionsBeforeLongBreak: 4,
  autoStartBreak: false,
  autoStartWork: false,
  dailyFocusTargetSecs: 4 * 3600,
  soundEnabled: true,
  soundVolume: 0.7,
  soundTone: 'bell',
  minimumSessionForStreak: 1,
  customSubjects: [],
};

const DEFAULT_TIMER: FocusTimerState = {
  sessionId: null,
  mode: 'work',
  startedAt: null,
  pausedAt: null,
  totalPausedMs: 0,
  plannedDurationSecs: 25 * 60,
  isActive: false,
  isPaused: false,
  completedThisSession: false,
  sessionSubject: 'python',
  sessionNotes: '',
};

function getISTDate(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

function generateId(): string {
  return `fs_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

interface StoredData {
  sessions: FocusSession[];
  settings: FocusSettings;
  timerState: FocusTimerState;
  completedWorkSessions: number;
}

function loadFromStorage(): StoredData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { sessions: [], settings: DEFAULT_SETTINGS, timerState: DEFAULT_TIMER, completedWorkSessions: 0 };
    const parsed = JSON.parse(raw) as Partial<StoredData>;
    return {
      sessions: parsed.sessions ?? [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
      timerState: { ...DEFAULT_TIMER, ...(parsed.timerState ?? {}) },
      completedWorkSessions: parsed.completedWorkSessions ?? 0,
    };
  } catch {
    return { sessions: [], settings: DEFAULT_SETTINGS, timerState: DEFAULT_TIMER, completedWorkSessions: 0 };
  }
}

function computeStreak(sessions: FocusSession[], minSessions: number): FocusStreak {
  // Filter only completed work sessions
  const workSessions = sessions.filter(s => s.sessionType === 'work' && s.status === 'completed');

  // Group by IST date
  const dateMap = new Map<string, { count: number; focusedSecs: number }>();
  for (const s of workSessions) {
    const entry = dateMap.get(s.date) ?? { count: 0, focusedSecs: 0 };
    entry.count += 1;
    entry.focusedSecs += s.actualDuration;
    dateMap.set(s.date, entry);
  }

  // Sort qualifying dates
  const qualifyingDates = Array.from(dateMap.entries())
    .filter(([, v]) => v.count >= minSessions)
    .map(([d]) => d)
    .sort();

  let currentStreak = 0;
  let longestStreak = 0;
  let lastQualifyingDate: string | null = null;

  if (qualifyingDates.length > 0) {
    const today = getISTDate();
    const yesterday = (() => {
      const d = new Date(`${today}T00:00:00+05:30`);
      d.setDate(d.getDate() - 1);
      return d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    })();

    lastQualifyingDate = qualifyingDates[qualifyingDates.length - 1];

    // Calculate current streak (must include today or yesterday to be active)
    if (lastQualifyingDate === today || lastQualifyingDate === yesterday) {
      currentStreak = 1;
      for (let i = qualifyingDates.length - 2; i >= 0; i--) {
        const prevDate = qualifyingDates[i];
        const nextDate = qualifyingDates[i + 1];
        const prev = new Date(`${prevDate}T00:00:00+05:30`);
        const next = new Date(`${nextDate}T00:00:00+05:30`);
        const diffDays = Math.round((next.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    // Calculate longest streak
    let runLength = 1;
    for (let i = 1; i < qualifyingDates.length; i++) {
      const prev = new Date(`${qualifyingDates[i - 1]}T00:00:00+05:30`);
      const curr = new Date(`${qualifyingDates[i]}T00:00:00+05:30`);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        runLength++;
      } else {
        longestStreak = Math.max(longestStreak, runLength);
        runLength = 1;
      }
    }
    longestStreak = Math.max(longestStreak, runLength, currentStreak);
  }

  const totalCompletedSessions = workSessions.length;
  const totalFocusedSeconds = workSessions.reduce((acc, s) => acc + s.actualDuration, 0);

  return { currentStreak, longestStreak, lastQualifyingDate, totalCompletedSessions, totalFocusedSeconds };
}

function computeTodayStats(sessions: FocusSession[], targetSecs: number): FocusDayStats {
  const today = getISTDate();
  const todaySessions = sessions.filter(s => s.date === today);

  const completedSessions = todaySessions.filter(s => s.status === 'completed').length;
  const interruptedSessions = todaySessions.filter(s => s.status === 'interrupted').length;
  const pausedSessions = todaySessions.filter(s => s.status === 'paused').length;
  const totalFocusedSeconds = todaySessions
    .filter(s => s.sessionType === 'work' && s.status === 'completed')
    .reduce((acc, s) => acc + s.actualDuration, 0);
  const targetMet = totalFocusedSeconds >= targetSecs;

  return { date: today, completedSessions, interruptedSessions, pausedSessions, totalFocusedSeconds, targetSecs, targetMet };
}

function computeWeekStats(sessions: FocusSession[], targetSecs: number): FocusDayStats[] {
  const stats: FocusDayStats[] = [];
  const today = new Date(`${getISTDate()}T00:00:00+05:30`);

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
    const daySessions = sessions.filter(s => s.date === dateStr);

    const completedSessions = daySessions.filter(s => s.status === 'completed').length;
    const interruptedSessions = daySessions.filter(s => s.status === 'interrupted').length;
    const pausedSessions = daySessions.filter(s => s.status === 'paused').length;
    const totalFocusedSeconds = daySessions
      .filter(s => s.sessionType === 'work' && s.status === 'completed')
      .reduce((acc, s) => acc + s.actualDuration, 0);
    const targetMet = totalFocusedSeconds >= targetSecs;

    stats.push({ date: dateStr, completedSessions, interruptedSessions, pausedSessions, totalFocusedSeconds, targetSecs, targetMet });
  }

  return stats;
}

interface FocusContextValue {
  timerState: FocusTimerState;
  remainingSeconds: number;
  elapsedSeconds: number;
  progressPercent: number;

  startTimer: (subject?: FocusSubject, notes?: string) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: () => void;
  skipTimer: () => void;
  completeSession: () => void;
  setMode: (mode: FocusSessionType, durationSecs?: number) => void;

  sessions: FocusSession[];
  todaySessions: FocusSession[];
  editSession: (id: string, updates: Partial<FocusSession>) => void;
  deleteSession: (id: string) => void;

  todayStats: FocusDayStats;
  weekStats: FocusDayStats[];
  streak: FocusStreak;

  settings: FocusSettings;
  updateSettings: (updates: Partial<FocusSettings>) => void;

  onSessionComplete: React.MutableRefObject<(() => void) | null>;

  audioUnlocked: boolean;
  setAudioUnlocked: (v: boolean) => void;

  completedWorkSessions: number;
}

const FocusContext = createContext<FocusContextValue | null>(null);

export const FocusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const stored = useRef<StoredData>(loadFromStorage());

  const [sessions, setSessions] = useState<FocusSession[]>(stored.current.sessions);
  const [settings, setSettings] = useState<FocusSettings>(stored.current.settings);
  const [timerState, setTimerState] = useState<FocusTimerState>(() => {
    const ts = stored.current.timerState;
    // On load, if timer was active and not paused, check if it already completed
    if (ts.isActive && !ts.isPaused && ts.startedAt !== null) {
      const now = Date.now();
      const elapsed = (now - ts.startedAt - ts.totalPausedMs) / 1000;
      const remaining = ts.plannedDurationSecs - Math.floor(elapsed);
      if (remaining <= 0) {
        // Session completed while away — mark completed flag; completion recording happens on first tick
        return { ...ts, completedThisSession: true };
      }
    }
    return ts;
  });
  const [completedWorkSessions, setCompletedWorkSessions] = useState<number>(stored.current.completedWorkSessions);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(timerState.plannedDurationSecs);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  const onSessionComplete = useRef<(() => void) | null>(null);

  // Persist to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ sessions, settings, timerState, completedWorkSessions }));
    } catch {
      // storage might be full
    }
  }, [sessions, settings, timerState, completedWorkSessions]);

  // Internal session complete handler
  const handleSessionComplete = useCallback((ts: FocusTimerState, sessionsSnapshot: FocusSession[]) => {
    const now = Date.now();
    const startedAt = ts.startedAt ?? now;
    const totalPausedMs = ts.totalPausedMs;
    const actualDuration = ts.mode === 'work'
      ? Math.min(ts.plannedDurationSecs, Math.floor((now - startedAt - totalPausedMs) / 1000))
      : 0;

    const newSession: FocusSession = {
      id: ts.sessionId ?? generateId(),
      date: getISTDate(),
      startTime: startedAt,
      endTime: now,
      plannedDuration: ts.plannedDurationSecs,
      actualDuration,
      sessionType: ts.mode,
      status: 'completed',
      subject: ts.sessionSubject,
      notes: ts.sessionNotes,
      totalPausedDuration: Math.floor(totalPausedMs / 1000),
      editHistory: [],
    };

    const nextSessions = [...sessionsSnapshot, newSession];
    setSessions(nextSessions);

    if (ts.mode === 'work') {
      setCompletedWorkSessions(prev => prev + 1);
    }

    // Advance mode
    setTimerState(prev => {
      const nextCompletedWork = ts.mode === 'work' ? completedWorkSessions + 1 : completedWorkSessions;
      let nextMode = prev.mode;
      if (prev.mode === 'work') {
        nextMode = nextCompletedWork % settings.sessionsBeforeLongBreak === 0 ? 'long-break' : 'short-break';
      } else {
        nextMode = 'work';
      }
      const nextPlanned = nextMode === 'work'
        ? settings.workDuration
        : nextMode === 'short-break'
        ? settings.shortBreakDuration
        : settings.longBreakDuration;

      return {
        ...DEFAULT_TIMER,
        mode: nextMode,
        plannedDurationSecs: nextPlanned,
        completedThisSession: true,
        sessionSubject: prev.sessionSubject,
        sessionNotes: '',
        isActive: false,
        isPaused: false,
        startedAt: null,
      };
    });

    onSessionComplete.current?.();
  }, [settings, completedWorkSessions]);

  // Tick — compute remaining from timestamps
  useEffect(() => {
    if (!timerState.isActive || timerState.isPaused || timerState.startedAt === null) {
      if (!timerState.isActive) {
        setRemainingSeconds(timerState.plannedDurationSecs);
        setElapsedSeconds(0);
      }
      return;
    }

    const tick = () => {
      const now = Date.now();
      const startedAt = timerState.startedAt!;
      const rawElapsedMs = now - startedAt - timerState.totalPausedMs;
      const elapsed = Math.floor(rawElapsedMs / 1000);
      const remaining = timerState.plannedDurationSecs - elapsed;

      setElapsedSeconds(Math.max(0, elapsed));
      setRemainingSeconds(Math.max(0, remaining));

      if (remaining <= 0 && !timerState.completedThisSession) {
        // Auto-complete: handled by marking completedThisSession in state then calling handler
        setTimerState(prev => {
          if (prev.completedThisSession) return prev;
          return { ...prev, completedThisSession: true };
        });
      }
    };

    tick();
    const id = setInterval(tick, 100);
    return () => clearInterval(id);
  }, [timerState.isActive, timerState.isPaused, timerState.startedAt, timerState.totalPausedMs, timerState.plannedDurationSecs, timerState.completedThisSession]);

  // Watch for completedThisSession becoming true while timer still has a sessionId (new completion event)
  const prevCompletedRef = useRef(timerState.completedThisSession);
  const sessionsRef = useRef(sessions);
  sessionsRef.current = sessions;
  const timerStateRef = useRef(timerState);
  timerStateRef.current = timerState;

  useEffect(() => {
    if (timerState.completedThisSession && !prevCompletedRef.current && timerState.isActive) {
      prevCompletedRef.current = true;
      handleSessionComplete(timerStateRef.current, sessionsRef.current);
    } else {
      prevCompletedRef.current = timerState.completedThisSession;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerState.completedThisSession]);

  // Handle tab visibility change
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const ts = timerStateRef.current;
        if (ts.isActive && !ts.isPaused && ts.startedAt !== null && !ts.completedThisSession) {
          const now = Date.now();
          const elapsed = (now - ts.startedAt - ts.totalPausedMs) / 1000;
          const remaining = ts.plannedDurationSecs - Math.floor(elapsed);
          if (remaining <= 0) {
            setTimerState(prev => ({ ...prev, completedThisSession: true }));
          }
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const progressPercent = timerState.plannedDurationSecs > 0
    ? Math.min(100, (elapsedSeconds / timerState.plannedDurationSecs) * 100)
    : 0;

  const startTimer = useCallback((subject?: FocusSubject, notes?: string) => {
    const now = Date.now();
    setTimerState(prev => ({
      ...prev,
      sessionId: generateId(),
      startedAt: now,
      pausedAt: null,
      totalPausedMs: 0,
      isActive: true,
      isPaused: false,
      completedThisSession: false,
      sessionSubject: subject ?? prev.sessionSubject,
      sessionNotes: notes ?? prev.sessionNotes,
      plannedDurationSecs: prev.plannedDurationSecs || (prev.mode === 'work'
        ? settings.workDuration
        : prev.mode === 'short-break'
        ? settings.shortBreakDuration
        : settings.longBreakDuration),
    }));
    prevCompletedRef.current = false;
  }, [settings]);

  const pauseTimer = useCallback(() => {
    const now = Date.now();
    setTimerState(prev => {
      if (!prev.isActive || prev.isPaused) return prev;
      return { ...prev, isPaused: true, pausedAt: now };
    });
  }, []);

  const resumeTimer = useCallback(() => {
    const now = Date.now();
    setTimerState(prev => {
      if (!prev.isPaused || prev.pausedAt === null) return prev;
      const pausedDuration = now - prev.pausedAt;
      return { ...prev, isPaused: false, pausedAt: null, totalPausedMs: prev.totalPausedMs + pausedDuration };
    });
  }, []);

  const resetTimer = useCallback(() => {
    setTimerState(prev => ({
      ...DEFAULT_TIMER,
      mode: prev.mode,
      sessionSubject: prev.sessionSubject,
      plannedDurationSecs: prev.plannedDurationSecs || (prev.mode === 'work'
        ? settings.workDuration
        : prev.mode === 'short-break'
        ? settings.shortBreakDuration
        : settings.longBreakDuration),
    }));
    prevCompletedRef.current = false;
  }, [settings]);

  const skipTimer = useCallback(() => {
    setTimerState(prev => {
      let nextMode = prev.mode;
      if (prev.mode === 'work') {
        const nextCount = completedWorkSessions;
        nextMode = nextCount % settings.sessionsBeforeLongBreak === 0 ? 'long-break' : 'short-break';
      } else {
        nextMode = 'work';
      }
      const nextPlanned = nextMode === 'work'
        ? settings.workDuration
        : nextMode === 'short-break'
        ? settings.shortBreakDuration
        : settings.longBreakDuration;
      return {
        ...DEFAULT_TIMER,
        mode: nextMode,
        plannedDurationSecs: nextPlanned,
        sessionSubject: prev.sessionSubject,
      };
    });
    prevCompletedRef.current = false;
  }, [settings, completedWorkSessions]);

  const completeSession = useCallback(() => {
    if (!timerState.isActive || timerState.completedThisSession) return;
    setTimerState(prev => ({ ...prev, completedThisSession: true }));
  }, [timerState.isActive, timerState.completedThisSession]);

  const setMode = useCallback((mode: FocusSessionType, durationSecs?: number) => {
    const planned = durationSecs ?? (
      mode === 'work'
        ? settings.workDuration
        : mode === 'short-break'
        ? settings.shortBreakDuration
        : settings.longBreakDuration
    );
    setTimerState(prev => ({
      ...DEFAULT_TIMER,
      mode,
      plannedDurationSecs: planned,
      sessionSubject: prev.sessionSubject,
      sessionNotes: prev.sessionNotes,
    }));
    setRemainingSeconds(planned);
    setElapsedSeconds(0);
    prevCompletedRef.current = false;
  }, [settings]);

  const editSession = useCallback((id: string, updates: Partial<FocusSession>) => {
    setSessions(prev => prev.map(s => {
      if (s.id !== id) return s;
      const editHistory = s.editHistory ?? [];
      const now = Date.now();
      const newHistory = Object.entries(updates).map(([field, newValue]) => ({
        field,
        oldValue: (s as unknown as Record<string, unknown>)[field],
        newValue,
        editedAt: now,
      }));
      return { ...s, ...updates, editHistory: [...editHistory, ...newHistory] };
    }));
  }, []);

  const deleteSession = useCallback((id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  }, []);

  const updateSettings = useCallback((updates: Partial<FocusSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  const today = getISTDate();
  const todaySessions = sessions.filter(s => s.date === today);
  const todayStats = computeTodayStats(sessions, settings.dailyFocusTargetSecs);
  const weekStats = computeWeekStats(sessions, settings.dailyFocusTargetSecs);
  const streak = computeStreak(sessions, settings.minimumSessionForStreak);

  const value: FocusContextValue = {
    timerState,
    remainingSeconds,
    elapsedSeconds,
    progressPercent,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    skipTimer,
    completeSession,
    setMode,
    sessions,
    todaySessions,
    editSession,
    deleteSession,
    todayStats,
    weekStats,
    streak,
    settings,
    updateSettings,
    onSessionComplete,
    audioUnlocked,
    setAudioUnlocked,
    completedWorkSessions,
  };

  return <FocusContext.Provider value={value}>{children}</FocusContext.Provider>;
};

export const useFocus = (): FocusContextValue => {
  const ctx = useContext(FocusContext);
  if (!ctx) throw new Error('useFocus must be used within a FocusProvider');
  return ctx;
};

export type FocusSessionStatus = 'completed' | 'interrupted' | 'paused' | 'active';
export type FocusSessionType = 'work' | 'short-break' | 'long-break';
export type FocusSubject = 'python' | 'cpp' | 'dsa' | 'academics' | 'sql-dbms' | 'os' | 'cn' | 'projects' | 'research' | 'other';

export interface FocusSession {
  id: string;
  date: string;              // YYYY-MM-DD in IST
  startTime: number;         // Unix ms timestamp
  endTime: number | null;    // Unix ms timestamp or null if incomplete
  plannedDuration: number;   // seconds
  actualDuration: number;    // seconds of actual focused time (excluding pauses)
  sessionType: FocusSessionType;
  status: FocusSessionStatus;
  subject: FocusSubject;
  customSubject?: string;    // when subject === 'other'
  notes: string;
  pausedAt?: number;         // timestamp when paused
  totalPausedDuration: number; // seconds of paused time (not counted as focus)
  linkedTaskId?: string;
  // edit history
  editHistory?: Array<{ field: string; oldValue: unknown; newValue: unknown; editedAt: number }>;
}

export interface FocusTimerState {
  sessionId: string | null;
  mode: FocusSessionType;
  startedAt: number | null;        // timestamp when timer started (null if stopped)
  pausedAt: number | null;         // timestamp when paused (null if not paused)
  totalPausedMs: number;           // ms paused so far in this session
  plannedDurationSecs: number;
  isActive: boolean;
  isPaused: boolean;
  completedThisSession: boolean;   // guard against double-recording
  sessionSubject: FocusSubject;
  sessionNotes: string;
}

export interface FocusSettings {
  workDuration: number;        // seconds, default 25*60
  shortBreakDuration: number;  // seconds, default 5*60
  longBreakDuration: number;   // seconds, default 15*60
  sessionsBeforeLongBreak: number; // default 4
  autoStartBreak: boolean;
  autoStartWork: boolean;
  dailyFocusTargetSecs: number;    // default 4*3600
  soundEnabled: boolean;
  soundVolume: number;             // 0–1
  soundTone: 'bell' | 'chime' | 'digital' | 'gentle';
  minimumSessionForStreak: number; // sessions per day for streak, default 1
  customSubjects: string[];
}

export interface FocusStreak {
  currentStreak: number;
  longestStreak: number;
  lastQualifyingDate: string | null; // YYYY-MM-DD IST
  totalCompletedSessions: number;
  totalFocusedSeconds: number;
}

export interface FocusDayStats {
  date: string;
  completedSessions: number;
  interruptedSessions: number;
  pausedSessions: number;
  totalFocusedSeconds: number;
  targetSecs: number;
  targetMet: boolean;
}

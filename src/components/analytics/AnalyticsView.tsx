import React, { useEffect, useMemo, useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { useFocus } from '../../context/FocusContext';
import { RESEARCH_SYNC_EVENT } from '../research/researchData';
import {
  collectUnifiedScheduledTasks,
  computeDailyExecutionStats,
  getTodayLocalISO,
  WeeklyTrendPoint,
} from '../../utils/taskAnalytics';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
  LineChart, Line, CartesianGrid,
} from 'recharts';
import { BarChart3, Flame, CheckSquare, Layers, TrendingUp } from 'lucide-react';
import { ProgressBar } from '../common/ProgressBar';

// ─── Utility ──────────────────────────────────────────────────────────────────

const getISTDateStr = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

const getLast30Days = (): string[] => {
  const days: string[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }));
  }
  return days;
};

const getLast7Days = (): string[] => getLast30Days().slice(-7);

// ─── Shared styles ────────────────────────────────────────────────────────────

// cardStyle kept for Recharts wrappers that need flex/gap; visual shell now uses jarvis-card
const cardStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
};

const tooltipStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-elevated)',
  borderColor: 'var(--border)',
  borderRadius: 8,
  fontSize: 11,
  color: 'var(--text-primary)',
};

const SectionHeader: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
}> = ({ icon, title, subtitle, badge, badgeColor }) => (
  <div className="flex items-start justify-between gap-3">
    <div className="flex items-center gap-2">
      {icon}
      <div>
        <div className="font-bold" style={{ fontSize: 14, color: 'var(--text-primary)' }}>{title}</div>
        {subtitle && (
          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{subtitle}</div>
        )}
      </div>
    </div>
    {badge && (
      <span
        className="text-[10px] font-semibold font-mono px-2 py-0.5 rounded flex-shrink-0"
        style={{ background: 'var(--bg-elevated)', color: badgeColor || 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
      >
        {badge}
      </span>
    )}
  </div>
);

const StatRow: React.FC<{ label: string; value: string | number; color?: string }> = ({ label, value, color }) => (
  <div className="flex items-center justify-between py-1" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
    <span className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>{label}</span>
    <span className="text-[12px] font-semibold font-mono tabnum" style={{ color: color || 'var(--text-primary)' }}>{value}</span>
  </div>
);

// ─── Focus Analytics Section ──────────────────────────────────────────────────

const SUBJECT_COLORS: Record<string, string> = {
  python:    'var(--blue)',
  cpp:       'var(--amber)',
  dsa:       'var(--teal)',
  academics: 'var(--violet)',
  'sql-dbms':'var(--cyan)',
  os:        'var(--red)',
  cn:        'var(--warn)',
  projects:  'var(--violet)',
  research:  'var(--pink)',
  other:     'var(--text-disabled)',
};

const FocusAnalyticsSection: React.FC = () => {
  const { sessions, todayStats, weekStats, streak, settings } = useFocus();

  // Last 14 days data
  const last14Days = useMemo(() => {
    const days: string[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }));
    }
    return days;
  }, []);

  const dailyFocusData = useMemo(() =>
    last14Days.map(dateStr => {
      const daySessions = sessions.filter(
        s => s.date === dateStr && s.sessionType === 'work' && s.status === 'completed'
      );
      const totalSecs = daySessions.reduce((acc, s) => acc + s.actualDuration, 0);
      const hours = +(totalSecs / 3600).toFixed(2);
      const label = new Date(dateStr).toLocaleDateString('en-IN', {
        weekday: 'short', day: 'numeric', timeZone: 'Asia/Kolkata',
      });
      return { date: dateStr, label, hours };
    }),
  [sessions, last14Days]);

  const subjectData = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of sessions.filter(s => s.sessionType === 'work' && s.status === 'completed')) {
      const key = s.subject;
      map.set(key, (map.get(key) ?? 0) + s.actualDuration);
    }
    return Array.from(map.entries()).map(([name, secs]) => ({
      name,
      value: +(secs / 3600).toFixed(2),
      color: SUBJECT_COLORS[name] ?? 'var(--text-disabled)',
    })).sort((a, b) => b.value - a.value);
  }, [sessions]);

  const completedSessions = sessions.filter(s => s.sessionType === 'work' && s.status === 'completed').length;
  const totalFocusedHours = +(sessions.filter(s => s.sessionType === 'work' && s.status === 'completed')
    .reduce((acc, s) => acc + s.actualDuration, 0) / 3600).toFixed(1);
  const avgSessionMins = completedSessions > 0
    ? +(sessions.filter(s => s.sessionType === 'work' && s.status === 'completed')
        .reduce((acc, s) => acc + s.actualDuration, 0) / completedSessions / 60).toFixed(0)
    : 0;
  const daysTargetMet = last14Days.filter(dateStr => {
    const daySecs = sessions
      .filter(s => s.date === dateStr && s.sessionType === 'work' && s.status === 'completed')
      .reduce((acc, s) => acc + s.actualDuration, 0);
    return daySecs >= settings.dailyFocusTargetSecs;
  }).length;

  if (sessions.length === 0) {
    return (
      <div className="jarvis-card p-4" style={cardStyle}>
        <SectionHeader
          icon={<BarChart3 size={15} style={{ color: 'var(--accent)' }} />}
          title="Focus &amp; Study Time Analytics"
          subtitle="Timer-based session data"
        />
        <div className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
          <BarChart3 size={28} style={{ margin: '0 auto 8px', opacity: 0.3 }} />
          <p className="text-[12px]">No focus sessions recorded yet.</p>
          <p className="text-[11px] mt-1">Start using the Focus Timer in Daily Tracker to see analytics here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="jarvis-card p-4" style={cardStyle}>
      <SectionHeader
        icon={<BarChart3 size={15} style={{ color: 'var(--accent)' }} />}
        title="Focus &amp; Study Time Analytics"
        subtitle="Based on your Pomodoro sessions"
        badge={`${completedSessions} sessions`}
        badgeColor="var(--accent)"
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Sessions', value: completedSessions, color: 'var(--accent)' },
          { label: 'Total Hours', value: `${totalFocusedHours}h`, color: 'var(--blue)' },
          { label: 'Avg Session', value: `${avgSessionMins}m`, color: 'var(--text-primary)' },
          { label: 'Current Streak', value: `${streak.currentStreak}d`, color: 'var(--warn)' },
          { label: 'Longest Streak', value: `${streak.longestStreak}d`, color: 'var(--amber)' },
          { label: 'Target Days (14d)', value: daysTargetMet, color: streak.currentStreak > 0 ? 'var(--accent)' : 'var(--text-muted)' },
        ].map(s => (
          <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="jarvis-stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="jarvis-stat-unit mt-0.5 leading-tight">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Daily focus bar chart */}
      <div>
        <div className="text-[10px] mb-2" style={{ color: 'var(--text-muted)' }}>Daily focused hours (last 14 days)</div>
        <div className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyFocusData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
              <XAxis dataKey="label" tick={{ fill: 'var(--text-secondary)', fontSize: 9 }} interval={1} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} domain={[0, 8]} unit="h" />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [`${v}h`, 'Focused']} />
              <Bar dataKey="hours" fill="var(--accent)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subject distribution */}
      {subjectData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-[10px] mb-2" style={{ color: 'var(--text-muted)' }}>Subject distribution (hours)</div>
            <div className="h-36 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={subjectData} cx="50%" cy="50%" innerRadius={35} outerRadius={60} paddingAngle={3} dataKey="value">
                    {subjectData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [`${v}h`, 'Hours']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-1.5">
            {subjectData.slice(0, 7).map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  <span className="w-2 h-2 rounded-full inline-block flex-shrink-0" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="text-[11px] font-mono tabnum" style={{ color: 'var(--text-primary)' }}>{d.value}h</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Analytics A: Habit Consistency ───────────────────────────────────────────

const HabitConsistencyPanel: React.FC = () => {
  const { habits } = useRoadmap();
  const today = getISTDateStr();
  const last7 = getLast7Days();
  const last30 = getLast30Days();

  const activeHabits = habits.filter(h => h.isActive);

  const isCompleted = (h: typeof habits[0], date: string) =>
    h.logs.some(l => l.date === date && l.completed);

  const todayCompleted = activeHabits.filter(h => isCompleted(h, today)).length;
  const todayMissed = activeHabits.length - todayCompleted;
  const todayPct = activeHabits.length > 0 ? Math.round((todayCompleted / activeHabits.length) * 100) : 0;

  // Weekly consistency: days where ≥1 habit was completed / 7
  const weeklyDaysWithAny = last7.filter(d =>
    activeHabits.some(h => isCompleted(h, d))
  ).length;
  const weeklyPct = Math.round((weeklyDaysWithAny / 7) * 100);

  // Monthly consistency
  const monthlyDaysWithAny = last30.filter(d =>
    activeHabits.some(h => isCompleted(h, d))
  ).length;
  const monthlyPct = Math.round((monthlyDaysWithAny / 30) * 100);

  // Best streak from habits
  const bestStreak = activeHabits.reduce((best, h) => Math.max(best, h.longestStreak), 0);
  const currentStreak = activeHabits.reduce((best, h) => Math.max(best, h.streak), 0);

  // Weekly chart: completion per day
  const weeklyChartData = last7.map(d => {
    const done = activeHabits.filter(h => isCompleted(h, d)).length;
    return {
      day: new Date(d + 'T00:00').toLocaleDateString('en-US', { weekday: 'short' }),
      done,
      total: activeHabits.length,
      pct: activeHabits.length > 0 ? Math.round((done / activeHabits.length) * 100) : 0,
    };
  });

  // 30-day heatmap: compact grid
  const heatData = last30.map(d => {
    const done = activeHabits.filter(h => isCompleted(h, d)).length;
    const pct = activeHabits.length > 0 ? done / activeHabits.length : 0;
    return { d, pct };
  });

  return (
    <div className="jarvis-card p-4" style={cardStyle}>
      <SectionHeader
        icon={<Flame size={15} style={{ color: 'var(--amber)' }} />}
        title="Daily Habit Consistency"
        subtitle="Based on your active habits"
        badge={`${activeHabits.length} habits`}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Today's %", value: `${todayPct}%`, sub: `${todayCompleted}/${activeHabits.length}`, color: todayPct >= 80 ? 'var(--accent)' : todayPct >= 50 ? 'var(--warn)' : 'var(--red)' },
          { label: 'Weekly', value: `${weeklyPct}%`, sub: `${weeklyDaysWithAny}/7 days`, color: 'var(--info)' },
          { label: 'Monthly', value: `${monthlyPct}%`, sub: `${monthlyDaysWithAny}/30 days`, color: 'var(--accent)' },
          { label: 'Best Streak', value: `${bestStreak}d`, sub: `Current: ${currentStreak}d`, color: 'var(--amber)' },
        ].map(s => (
          <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="jarvis-stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="jarvis-stat-unit font-medium mt-0.5">{s.label}</div>
            <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Weekly bar chart */}
      {activeHabits.length > 0 ? (
        <>
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
                <XAxis dataKey="day" tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} domain={[0, activeHabits.length]} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${v} completed`, 'Habits']} />
                <Bar dataKey="done" fill="var(--amber)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 30-day heatmap */}
          <div>
            <div className="text-[10px] mb-1.5" style={{ color: 'var(--text-muted)' }}>30-day consistency heatmap</div>
            <div className="flex flex-wrap gap-1">
              {heatData.map(({ d, pct }) => {
                const opacity = pct === 0 ? 0.1 : 0.2 + pct * 0.8;
                return (
                  <div
                    key={d}
                    title={`${d}: ${Math.round(pct * 100)}%`}
                    style={{
                      width: 14, height: 14, borderRadius: 2,
                      background: pct === 0 ? 'var(--bg-elevated)' : `rgba(245,158,11,${opacity})`,
                      border: '1px solid var(--border-subtle)',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Per-habit breakdown */}
          <div className="space-y-2">
            {activeHabits.slice(0, 5).map(h => {
              const done7 = last7.filter(d => isCompleted(h, d)).length;
              const pct = Math.round((done7 / 7) * 100);
              return (
                <div key={h.id}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {h.icon} {h.name}
                    </span>
                    <span className="text-[11px] font-mono tabnum" style={{ color: 'var(--text-primary)' }}>
                      {done7}/7 days
                    </span>
                  </div>
                  <ProgressBar value={pct} variant={pct >= 80 ? 'accent' : pct >= 50 ? 'warn' : 'danger'} height={3} />
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
          <Flame size={28} style={{ margin: '0 auto 8px', opacity: 0.3 }} />
          <p className="text-[12px]">No habits tracked yet.</p>
          <p className="text-[11px] mt-1">Add habits in the Habits section to see analytics here.</p>
        </div>
      )}
    </div>
  );
};

// ─── Analytics B: Daily Task Execution ────────────────────────────────────────

const TaskExecutionTooltip: React.FC<{
  active?: boolean;
  payload?: { payload?: WeeklyTrendPoint }[];
}> = ({ active, payload }) => {
  if (!active || !payload || !payload[0]?.payload) return null;
  const pt = payload[0].payload;
  return (
    <div
      style={{
        ...tooltipStyle,
        border: '1px solid var(--border)',
        padding: '8px 10px',
      }}
    >
      <div className="font-mono font-bold text-[11px]" style={{ color: 'var(--cyan)' }}>
        {pt.day} · {pt.dateDisplay}
      </div>
      {pt.planned === 0 ? (
        <div className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
          No tasks planned
        </div>
      ) : (
        <div className="text-[11px] mt-1 space-y-0.5 font-mono">
          <div style={{ color: 'var(--text-primary)' }}>
            Completed: <strong>{pt.done} / {pt.planned}</strong>
          </div>
          <div style={{ color: pt.pct === 100 ? 'var(--teal)' : 'var(--accent)' }}>
            Completion: <strong>{pt.pct}%</strong>
          </div>
        </div>
      )}
    </div>
  );
};

const TaskExecutionPanel: React.FC = () => {
  const { dailyTasks, months, careerTracks, dsaProblems, calendarEvents } = useRoadmap();
  const [researchTick, setResearchTick] = useState(0);

  useEffect(() => {
    const bump = () => setResearchTick(v => v + 1);
    window.addEventListener(RESEARCH_SYNC_EVENT, bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener(RESEARCH_SYNC_EVENT, bump);
      window.removeEventListener('storage', bump);
    };
  }, []);

  const stats = useMemo(() => {
    void researchTick;
    const todayISO = getTodayLocalISO();
    const unified = collectUnifiedScheduledTasks({
      dailyTasks,
      months,
      careerTracks,
      dsaProblems,
      calendarEvents,
    });
    return computeDailyExecutionStats(unified, todayISO);
  }, [dailyTasks, months, careerTracks, dsaProblems, calendarEvents, researchTick]);

  const badgeColor =
    stats.todayPlanned === 0
      ? 'var(--text-muted)'
      : stats.todayPct >= 80
      ? 'var(--teal)'
      : stats.todayPct >= 50
      ? 'var(--warn)'
      : 'var(--red)';

  return (
    <div className="jarvis-card p-4" style={cardStyle}>
      <SectionHeader
        icon={<CheckSquare size={15} style={{ color: 'var(--accent)' }} />}
        title="Daily Task Execution"
        subtitle={`Unified across Daily, Research, Career, Weekly, DSA & Projects · ${stats.todayDisplay}`}
        badge={stats.todayPlanned > 0 ? `${stats.todayPct}% today` : '0 planned today'}
        badgeColor={badgeColor}
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Today Planned', value: stats.todayPlanned, sub: `${stats.todayDone} done`, color: 'var(--text-primary)' },
          { label: 'Incomplete', value: stats.todayIncomplete, sub: 'today', color: stats.todayIncomplete > 0 ? 'var(--warn)' : 'var(--accent)' },
          { label: 'Carried Fwd', value: stats.carriedForwardCount, sub: 'overdue past days', color: stats.carriedForwardCount > 0 ? 'var(--warn)' : 'var(--text-muted)' },
          { label: 'Perfect Days', value: `${stats.perfectDays30d}`, sub: 'last 30 days', color: 'var(--accent)' },
        ].map(s => (
          <div key={s.label} className="rounded-lg p-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="jarvis-stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="jarvis-stat-unit font-medium mt-0.5">{s.label}</div>
            <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* 7-day trend line chart */}
      <div>
        <div className="flex items-center justify-between text-[10px] mb-2" style={{ color: 'var(--text-muted)' }}>
          <span>7-day completion % trend ({stats.weeklyTrend[0]?.dateDisplay} – {stats.todayDisplay})</span>
          <span>Gaps = no tasks planned</span>
        </div>

        {!stats.has7DayData ? (
          <div
            className="h-28 w-full rounded-lg flex flex-col items-center justify-center text-center px-4"
            style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border)' }}
          >
            <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              No scheduled tasks recorded in the last 7 days
            </span>
            <span className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Schedule or complete tasks in Daily Tracker or connected roadmaps to view your trend.
            </span>
          </div>
        ) : (
          <div className="h-32 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.weeklyTrend} margin={{ top: 6, right: 10, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="day" tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} />
                <YAxis
                  tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  unit="%"
                />
                <Tooltip content={<TaskExecutionTooltip />} />
                <Line
                  type="monotone"
                  dataKey="pct"
                  connectNulls={false}
                  stroke="var(--accent)"
                  strokeWidth={2}
                  dot={{ r: 4, fill: 'var(--accent)', stroke: 'var(--bg-card)', strokeWidth: 1.5 }}
                  activeDot={{ r: 6, fill: 'var(--ice)', stroke: 'var(--cyan)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <StatRow
          label="Average daily completion (30d)"
          value={`${stats.avgDailyCompletion30d}% (${stats.eligibleDays30d}d w/ tasks)`}
          color={stats.eligibleDays30d === 0 ? 'var(--text-muted)' : stats.avgDailyCompletion30d >= 70 ? 'var(--accent)' : 'var(--warn)'}
        />
        <StatRow label="Days with tasks this month" value={stats.daysWithTasksThisMonth} />
        <StatRow label="Tasks planned today" value={`${stats.todayDone} / ${stats.todayPlanned}`} />
      </div>
    </div>
  );
};

// ─── Analytics C: Phase Completion ────────────────────────────────────────────

const PhaseCompletionPanel: React.FC = () => {
  const { careerTracks } = useRoadmap();

  // Build phase-level data from careerTracks
  // We group "placement core" tracks into phases
  const trackPhases = careerTracks
    .filter(t => !t.isOptional) // exclude AI/ML optional
    .map(track => {
      const milestones = track.milestones;
      const total = milestones.length;
      const completed = milestones.filter(m => m.status === 'completed').length;
      const ongoing = milestones.filter(m => m.status === 'ongoing').length;
      // Weighted completion: each milestone's actual progress
      const weightedPct = total > 0
        ? Math.round(milestones.reduce((acc, m) => acc + m.progress, 0) / total)
        : 0;

      let phaseStatus: string;
      if (completed === total && total > 0) phaseStatus = 'Completed';
      else if (ongoing > 0 || milestones.some(m => m.progress > 0)) phaseStatus = 'In Progress';
      else phaseStatus = 'Not Started';

      // Check for delayed: any milestone whose targetDate < today and not completed
      const today = getISTDateStr();
      const hasDelayed = milestones.some(
        m => m.targetDate < today && m.status !== 'completed'
      );
      if (hasDelayed && phaseStatus === 'In Progress') phaseStatus = 'Delayed';

      return {
        id: track.id,
        name: track.name,
        shortName: track.shortName,
        color: track.color,
        total,
        completed,
        ongoing,
        weightedPct,
        phaseStatus,
        milestones,
      };
    });

  const overallPct = trackPhases.length > 0
    ? Math.round(trackPhases.reduce((acc, t) => acc + t.weightedPct, 0) / trackPhases.length)
    : 0;

  const statusColor = (s: string) => {
    if (s === 'Completed') return 'var(--accent)';
    if (s === 'In Progress') return 'var(--info)';
    if (s === 'Delayed') return 'var(--red)';
    return 'var(--text-muted)';
  };

  return (
    <div className="jarvis-card p-4" style={cardStyle}>
      <SectionHeader
        icon={<Layers size={15} style={{ color: 'var(--info)' }} />}
        title="Phase Completion"
        subtitle="Progress calculated from actual milestone completion, not elapsed time"
        badge={`${overallPct}% overall`}
        badgeColor="var(--info)"
      />

      <div className="space-y-4">
        {trackPhases.map(phase => (
          <div key={phase.id} className="rounded-lg p-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: phase.color }} />
                <span className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {phase.shortName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-[9px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded"
                  style={{ background: `${statusColor(phase.phaseStatus)}18`, color: statusColor(phase.phaseStatus) }}
                >
                  {phase.phaseStatus}
                </span>
                <span className="text-[12px] font-bold font-mono tabnum" style={{ color: phase.color }}>
                  {phase.weightedPct}%
                </span>
              </div>
            </div>

            <ProgressBar value={phase.weightedPct} height={4} />

            <div className="flex items-center gap-4 mt-2">
              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                {phase.completed}/{phase.total} milestones
              </span>
              {phase.ongoing > 0 && (
                <span className="text-[10px]" style={{ color: 'var(--info)' }}>
                  {phase.ongoing} in progress
                </span>
              )}
            </div>

            {/* Milestone mini-list */}
            <div className="mt-2 space-y-1">
              {phase.milestones.slice(0, 4).map(m => (
                <div key={m.id} className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{
                      background: m.status === 'completed' ? 'var(--accent)'
                        : m.status === 'ongoing' ? 'var(--info)'
                        : 'var(--border)',
                    }}
                  />
                  <span className="text-[10px] truncate" style={{ color: 'var(--text-secondary)' }}>
                    {m.title}
                  </span>
                  <span className="text-[10px] font-mono ml-auto flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {m.targetMonth}
                  </span>
                </div>
              ))}
              {phase.milestones.length > 4 && (
                <div className="text-[9px]" style={{ color: 'var(--text-disabled)' }}>
                  +{phase.milestones.length - 4} more milestones
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Analytics D: Overall Summary ─────────────────────────────────────────────

const OverallSummaryPanel: React.FC = () => {
  const { careerTracks, habits, dailyTasks, dsaProblems, projects } = useRoadmap();
  const today = getISTDateStr();

  // Career roadmap overall
  const coreTracks = careerTracks.filter(t => !t.isOptional);
  const overallMilestones = coreTracks.flatMap(t => t.milestones);
  const completedMilestones = overallMilestones.filter(m => m.status === 'completed').length;
  const roadmapPct = overallMilestones.length > 0
    ? Math.round(overallMilestones.reduce((acc, m) => acc + m.progress, 0) / overallMilestones.length)
    : 0;

  // Placement readiness (critical path only)
  const criticalMilestones = overallMilestones.filter(m => m.isCriticalPath);
  const placementPct = criticalMilestones.length > 0
    ? Math.round(criticalMilestones.reduce((acc, m) => acc + m.progress, 0) / criticalMilestones.length)
    : 0;

  // Active habits today
  const activeHabits = habits.filter(h => h.isActive);
  const todayHabitsDone = activeHabits.filter(h =>
    h.logs.some(l => l.date === today && l.completed)
  ).length;
  const habitPct = activeHabits.length > 0 ? Math.round((todayHabitsDone / activeHabits.length) * 100) : 0;

  // Task execution today
  const todayTasks = dailyTasks.filter(t => t.date === today && t.status !== 'cancelled' && t.status !== 'skipped');
  const taskPct = todayTasks.length > 0 ? Math.round((todayTasks.filter(t => t.completed).length / todayTasks.length) * 100) : 0;

  // Overdue milestones
  const overdue = overallMilestones.filter(m => m.targetDate < today && m.status !== 'completed').length;

  // On-time milestones (completed before or on target date)
  const onTime = overallMilestones.filter(m =>
    m.status === 'completed' && m.actualCompletionDate && m.actualCompletionDate <= m.targetDate
  ).length;

  const gaugeData = [
    { name: 'Career Roadmap', value: roadmapPct, color: 'var(--accent)' },
    { name: 'Placement Ready', value: placementPct, color: 'var(--info)' },
    { name: "Today's Habits", value: habitPct, color: 'var(--amber)' },
    { name: "Today's Tasks", value: taskPct, color: 'var(--violet)' },
  ];

  return (
    <div className="jarvis-card p-4" style={cardStyle}>
      <SectionHeader
        icon={<TrendingUp size={15} style={{ color: 'var(--violet)' }} />}
        title="Overall Execution Summary"
        subtitle="Career roadmap progress · Placement readiness · Daily execution"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {gaugeData.map(g => (
          <div key={g.name} className="rounded-lg p-3 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="jarvis-stat-value" style={{ color: g.color }}>{g.value}%</div>
            <div className="jarvis-stat-unit mt-0.5 leading-tight">{g.name}</div>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        <StatRow label="Milestones completed" value={`${completedMilestones} / ${overallMilestones.length}`} color="var(--accent)" />
        <StatRow label="Overdue milestones" value={overdue} color={overdue > 0 ? 'var(--red)' : 'var(--accent)'} />
        <StatRow label="Completed on time" value={onTime} color="var(--accent)" />
        <StatRow label="DSA problems solved" value={dsaProblems.filter(p => p.status === 'solved').length} />
        <StatRow label="Projects completed" value={projects.filter(p => p.status === 'completed').length} />
      </div>

      {/* Important note about separation */}
      <div className="rounded p-2.5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
        <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text-secondary)' }}>Note:</strong> "Career Roadmap" tracks all core curriculum progress (Tracks A–C). "Placement Ready" tracks only critical-path milestones required for placement readiness. These are intentionally separate. AI/ML optional track is excluded from both.
        </div>
      </div>
    </div>
  );
};

// ─── Curriculum Category Pie (preserved) ──────────────────────────────────────

const CurriculumCategoryPie: React.FC = () => {
  const { careerTracks } = useRoadmap();
  const coreTracks = careerTracks.filter(t => !t.isOptional);
  const optionalTracks = careerTracks.filter(t => t.isOptional);

  const coreCount = coreTracks.flatMap(t => t.milestones).length;
  const optionalCount = optionalTracks.flatMap(t => t.milestones).length;

  const data = [
    { name: 'Core Programming & DSA', value: coreTracks[0]?.milestones.length || 0, color: 'var(--blue)' },
    { name: 'CS Fundamentals', value: coreTracks[1]?.milestones.length || 0, color: 'var(--teal)' },
    { name: 'Engineering Tools', value: coreTracks[2]?.milestones.length || 0, color: 'var(--violet)' },
    { name: 'Optional AI/ML', value: optionalCount, color: 'var(--pink)' },
  ].filter(d => d.value > 0);

  return (
    <div className="jarvis-card p-4" style={cardStyle}>
      <SectionHeader
        icon={<BarChart3 size={15} style={{ color: 'var(--accent)' }} />}
        title="Curriculum Distribution"
        subtitle={`${coreCount} core + ${optionalCount} optional milestones`}
      />
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        {data.map((d, i) => (
          <span key={i} className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: d.color }}>
            <span className="w-2 h-2 rounded-full inline-block" style={{ background: d.color }} />
            {d.name} ({d.value})
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── Main Analytics View ───────────────────────────────────────────────────────

export const AnalyticsView: React.FC = () => {
  const { placementReadinessScore } = useRoadmap();

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header */}
      <div className="jarvis-card p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <BarChart3 size={16} style={{ color: 'var(--accent)' }} />
              <h2 className="section-heading">
                Career Analytics
              </h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 12, maxWidth: 500, lineHeight: 1.6 }}>
              All charts derive from your actual habits logs, completed tasks, and milestone progress — no fabricated data.
            </p>
          </div>
          <div
            className="flex items-center gap-3 rounded-lg px-4 py-2.5 flex-shrink-0"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
          >
            <TrendingUp size={14} style={{ color: 'var(--accent)' }} />
            <div>
              <span className="jarvis-stat-unit block">Placement Index</span>
              <span className="jarvis-stat-value" style={{ fontSize: 15 }}>
                {placementReadinessScore}% Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 2-column on wide screens */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <FocusAnalyticsSection />
        <HabitConsistencyPanel />
        <TaskExecutionPanel />
        <PhaseCompletionPanel />
        <OverallSummaryPanel />
        {/* Only 2 of the original 4 charts kept */}
        <CurriculumCategoryPie />
      </div>
    </div>
  );
};

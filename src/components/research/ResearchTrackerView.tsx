import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Compass,
  Cpu,
  Edit3,
  Layers,
  Target,
  X,
} from 'lucide-react';
import { isValidDDMMYYYY } from './researchDateUtils';
import { TRACK_B_STATUSES } from './researchData';
import { useResearchCommandStore } from './researchStore';
import {
  MonthlyStage,
  TrackBStatus,
  TrackCGroup,
  TrackKey,
  WeeklyPlanItem,
} from './researchTypes';
import { MonthlyStageModal } from './MonthlyStageModal';
import { WeeklyTasksModal } from './WeeklyTasksModal';
import { LiteratureGapTab } from './LiteratureGapTab';

type MainTab = 'command' | 'literature';

const trackBStyle = (st: TrackBStatus): React.CSSProperties => {
  if (st === 'Completed') return { background: 'var(--teal-dim)', color: 'var(--teal)', border: '1px solid var(--border-teal)' };
  if (st === 'Currently learning') return { background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid var(--border-accent)' };
  if (st === 'Needs revision') return { background: 'var(--amber-dim)', color: 'var(--amber)', border: '1px solid rgba(255,176,32,0.35)' };
  return { background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' };
};

const monthStatusStyle = (st: MonthlyStage['status']) => {
  if (st === 'completed') return { color: 'var(--teal)', bg: 'var(--teal-dim)', border: 'var(--border-teal)', label: 'Completed' };
  if (st === 'active') return { color: 'var(--cyan)', bg: 'var(--cyan-dim)', border: 'var(--border-accent)', label: 'Active' };
  return { color: 'var(--text-muted)', bg: 'var(--bg-elevated)', border: 'var(--border-subtle)', label: 'Upcoming' };
};

const TRACK_C_GROUPS: TrackCGroup[] = [
  'Environment and tools',
  'Data handling',
  'Machine Learning and Deep Learning',
  'Research implementation',
];

export const ResearchTrackerView: React.FC = () => {
  const {
    state,
    metrics,
    updateMeta,
    updateMonth,
    toggleMonthMilestone,
    carryUnfinishedMonthTasks,
    toggleTrackATask,
    setTrackBStatus,
    toggleTrackCTask,
    updateDailyTrackSlot,
    updateWeeklyTask,
    addWeeklyTask,
    deleteWeeklyTask,
    carryWeeklyTaskToWeek,
    updatePaper,
    clearPaperSlot,
    upsertGap,
    deleteGap,
  } = useResearchCommandStore();

  const [activeTab, setActiveTab] = useState<MainTab>('command');
  const [editProjectOpen, setEditProjectOpen] = useState(false);
  const [metaDraft, setMetaDraft] = useState(state.meta);
  const [recalcWeeks, setRecalcWeeks] = useState(false);
  const [metaErr, setMetaErr] = useState('');

  const [selectedMonthId, setSelectedMonthId] = useState<string | null>(null);
  const [selectedWeekNum, setSelectedWeekNum] = useState<number | null>(null);
  const [weekMonthFilter, setWeekMonthFilter] = useState<number | 'all'>(
    metrics.activeMonth?.monthNumber || 1
  );

  const selectedMonth = state.months.find(m => m.id === selectedMonthId) || null;
  const selectedWeek: WeeklyPlanItem | null =
    selectedWeekNum !== null
      ? state.weeks.find(w => w.weekNumber === selectedWeekNum) || null
      : null;

  const visibleWeeks = useMemo(
    () =>
      weekMonthFilter === 'all'
        ? state.weeks
        : state.weeks.filter(w => w.monthNumber === weekMonthFilter),
    [state.weeks, weekMonthFilter]
  );

  const trackBById = useMemo(() => {
    const map = new Map<string, typeof state.trackB[number]>();
    state.trackB.forEach(t => map.set(t.id, t));
    return map;
  }, [state.trackB]);

  const openEditProject = () => {
    setMetaDraft(state.meta);
    setRecalcWeeks(false);
    setMetaErr('');
    setEditProjectOpen(true);
  };

  const handleSaveMeta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!metaDraft.title.trim()) return;
    if (!isValidDDMMYYYY(metaDraft.startDate) || !isValidDDMMYYYY(metaDraft.deadlineDate)) {
      setMetaErr('Both dates must use strict DD-MM-YYYY format (e.g. 10-12-2026).');
      return;
    }
    setMetaErr('');
    updateMeta(
      {
        ...metaDraft,
        title: metaDraft.title.trim(),
        startDate: metaDraft.startDate.trim(),
        deadlineDate: metaDraft.deadlineDate.trim(),
        supervisor: metaDraft.supervisor.trim(),
        targetVenue: metaDraft.targetVenue.trim(),
      },
      recalcWeeks
    );
    setEditProjectOpen(false);
  };

  const gapSummary = useMemo(() => {
    if (metrics.finalGapSelected) return 'Final gap selected';
    if (metrics.verifiedGapCount > 0) return `${metrics.verifiedGapCount} verified`;
    if (state.gaps.length > 0) return `${state.gaps.length} candidate${state.gaps.length > 1 ? 's' : ''}`;
    return 'None yet';
  }, [metrics.finalGapSelected, metrics.verifiedGapCount, state.gaps.length]);

  const dailyTrackRows: { key: TrackKey; label: string; color: string }[] = [
    { key: 'papers', label: 'Research Papers & Writing', color: 'var(--violet)' },
    { key: 'learning', label: 'Technical Learning', color: 'var(--cyan)' },
    { key: 'building', label: 'Practical Building', color: 'var(--teal)' },
  ];

  const daysColor =
    metrics.daysRemaining < 0
      ? 'var(--red)'
      : metrics.daysRemaining <= 30
      ? 'var(--amber)'
      : 'var(--cyan)';

  return (
    <div className="space-y-4 w-full pb-12">
      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* 1 & 2 — SIMPLIFIED JARVIS CONTROL CENTRE HEADER                   */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      <div className="jarvis-card-accent p-4 relative overflow-hidden">
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <div className="jarvis-active-dot" />
              <span
                className="font-mono text-[10px] font-bold uppercase tracking-widest"
                style={{ color: 'var(--cyan)' }}
              >
                JARVIS Academic Research Control Centre
              </span>
              <span
                className="badge"
                style={{
                  background: 'var(--bg-elevated)',
                  color: 'var(--ice)',
                  border: '1px solid var(--border)',
                }}
              >
                {state.meta.startDate} → {state.meta.deadlineDate}
              </span>
            </div>
            <h1
              className="font-bold leading-snug"
              style={{
                fontSize: 18,
                color: 'var(--text-primary)',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {state.meta.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={openEditProject}
              className="btn btn-secondary"
              style={{ fontSize: 11 }}
            >
              <Edit3 size={12} /> Edit Dates &amp; Info
            </button>
          </div>
        </div>

        {/* 7 Essential Readouts Only */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-3">
          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Days Remaining</div>
            <div className="font-mono font-bold text-[18px] mt-0.5" style={{ color: daysColor }}>
              {metrics.daysRemaining >= 0 ? `${metrics.daysRemaining}d` : `${Math.abs(metrics.daysRemaining)}d over`}
            </div>
            <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
              Due {state.meta.deadlineDate}
            </div>
          </div>

          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Overall Progress</div>
            <div className="font-mono font-bold text-[18px] mt-0.5" style={{ color: 'var(--cyan)' }}>
              {metrics.overallPct}%
            </div>
            <div className="progress-bar-track mt-1">
              <div className="progress-bar-fill" style={{ width: `${metrics.overallPct}%`, background: 'var(--cyan)' }} />
            </div>
          </div>

          <div className="p-2.5 rounded-lg col-span-2 sm:col-span-1 lg:col-span-2" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Current Roadmap Stage</div>
            <div className="text-[12px] font-semibold mt-0.5 line-clamp-1" style={{ color: 'var(--text-primary)' }}>
              {metrics.activeMonth?.title}
            </div>
            <div className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--cyan)' }}>
              {metrics.activeMonth?.startDate} → {metrics.activeMonth?.endDate}
            </div>
          </div>

          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Papers Screened</div>
            <div className="font-mono font-bold text-[18px] mt-0.5" style={{ color: 'var(--violet)' }}>
              {metrics.papersScreened} <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>/ 15</span>
            </div>
            <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
              {metrics.screeningPct}% screened
            </div>
          </div>

          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>Daily Research Hours</div>
            <div className="font-mono font-bold text-[18px] mt-0.5" style={{ color: 'var(--teal)' }}>
              {metrics.dailyHoursCompleted} <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>/ {state.meta.dailyMaxHours}h</span>
            </div>
            <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
              Today ({metrics.todayStr})
            </div>
          </div>
        </div>
      </div>

      {/* ── Crisp 2-Tab Navigation ───────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveTab('command')}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] font-semibold transition-all"
          style={{
            background: activeTab === 'command' ? 'var(--cyan-dim)' : 'var(--bg-card)',
            border: `1px solid ${activeTab === 'command' ? 'var(--cyan)' : 'var(--border-subtle)'}`,
            color: activeTab === 'command' ? 'var(--cyan)' : 'var(--text-secondary)',
          }}
        >
          <Compass size={13} />
          Command Centre (Tracks · Roadmap · 3h Daily)
        </button>

        <button
          onClick={() => setActiveTab('literature')}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-[12px] font-semibold transition-all"
          style={{
            background: activeTab === 'literature' ? 'var(--cyan-dim)' : 'var(--bg-card)',
            border: `1px solid ${activeTab === 'literature' ? 'var(--cyan)' : 'var(--border-subtle)'}`,
            color: activeTab === 'literature' ? 'var(--cyan)' : 'var(--text-secondary)',
          }}
        >
          <BookOpen size={13} />
          15 IEEE Papers &amp; Gaps ({metrics.papersScreened}/15 · {state.gaps.length})
        </button>
      </div>

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* TAB 1: COMMAND CENTRE                                              */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'command' && (
        <div className="space-y-4">
          {/* ── Row 1: This Week's Targets + Daily 3-Hour Progress Tracker ─ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Active Week Command Focus (5 cols) */}
            {metrics.activeWeek && (
              <div className="lg:col-span-5 jarvis-card p-4 flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Target size={14} style={{ color: 'var(--cyan)' }} />
                      <span
                        className="font-bold text-[14px]"
                        style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        This Week · Week {metrics.activeWeek.weekNumber}
                      </span>
                    </div>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--ice)' }}>
                      {metrics.activeWeek.startDate} – {metrics.activeWeek.endDate}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-[11px]">
                    <div className="p-2 rounded" style={{ background: 'var(--bg-elevated)', borderLeft: '2px solid var(--violet)' }}>
                      <span className="font-mono uppercase text-[9px] block" style={{ color: 'var(--violet)' }}>
                        Research This Week (Track A · 1h/day)
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>{metrics.activeWeek.researchTarget}</span>
                    </div>
                    <div className="p-2 rounded" style={{ background: 'var(--bg-elevated)', borderLeft: '2px solid var(--cyan)' }}>
                      <span className="font-mono uppercase text-[9px] block" style={{ color: 'var(--cyan)' }}>
                        Learn This Week (Track B · 1h/day)
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>{metrics.activeWeek.learningTarget}</span>
                    </div>
                    <div className="p-2 rounded" style={{ background: 'var(--bg-elevated)', borderLeft: '2px solid var(--teal)' }}>
                      <span className="font-mono uppercase text-[9px] block" style={{ color: 'var(--teal)' }}>
                        Build This Week (Track C · 1h/day)
                      </span>
                      <span style={{ color: 'var(--text-primary)' }}>{metrics.activeWeek.buildingTarget}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Week progress: <strong style={{ color: 'var(--cyan)' }}>{metrics.activeWeekDone}/{metrics.activeWeekTotal} ({metrics.activeWeekPct}%)</strong>
                  </span>
                  <button
                    onClick={() => setSelectedWeekNum(metrics.activeWeek.weekNumber)}
                    className="btn btn-primary"
                    style={{ fontSize: 11, padding: '5px 10px' }}
                  >
                    Open Week {metrics.activeWeek.weekNumber} Tasks
                  </button>
                </div>
              </div>
            )}

            {/* Section 5: Daily Three-Hour Progress Tracker (7 cols) */}
            <div className="lg:col-span-7 jarvis-card p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock size={14} style={{ color: 'var(--teal)' }} />
                  <h2
                    className="font-bold text-[14px]"
                    style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Daily Three-Hour Research Tracker ({metrics.todayStr})
                  </h2>
                </div>
                <span className="badge" style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid var(--border-accent)' }}>
                  Daily: {metrics.dailyCompletionPct}% ({metrics.dailyCompletedItems}/{metrics.dailyPlannedItems} tasks)
                </span>
              </div>

              {/* Clean 3-Row Planned vs Completed Table */}
              <div className="overflow-x-auto rounded-lg" style={{ border: '1px solid var(--border-subtle)' }}>
                <table className="w-full text-[12px]">
                  <thead>
                    <tr style={{ background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)' }}>
                      <th className="text-left px-3 py-2 font-mono text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Track</th>
                      <th className="text-left px-3 py-2 font-mono text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Planned</th>
                      <th className="text-left px-3 py-2 font-mono text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Completed (min)</th>
                      <th className="text-right px-3 py-2 font-mono text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>Done</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dailyTrackRows.map(row => {
                      const slot = metrics.todayLog[row.key];
                      return (
                        <tr key={row.key} style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}>
                          <td className="px-3 py-2 font-medium" style={{ color: row.color }}>
                            {row.label}
                          </td>
                          <td className="px-3 py-2 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                            {slot.plannedMinutes} min
                          </td>
                          <td className="px-3 py-2">
                            <input
                              type="number"
                              min={0}
                              max={180}
                              step={5}
                              className="input w-20 py-1 text-[11px] font-mono"
                              value={slot.completedMinutes}
                              onChange={e =>
                                updateDailyTrackSlot(row.key, {
                                  completedMinutes: Number(e.target.value) || 0,
                                })
                              }
                            />
                          </td>
                          <td className="px-3 py-2 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                updateDailyTrackSlot(row.key, { completed: !slot.completed })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded font-mono text-[10px] font-semibold transition-all"
                              style={{
                                background: slot.completed ? 'var(--teal-dim)' : 'var(--bg-elevated)',
                                color: slot.completed ? 'var(--teal)' : 'var(--text-muted)',
                                border: `1px solid ${slot.completed ? 'var(--border-teal)' : 'var(--border)'}`,
                              }}
                            >
                              {slot.completed ? <CheckCircle2 size={12} /> : <Circle size={12} />}
                              {slot.completed ? 'Done' : 'Mark'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Automatic Completion Readout Strip */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                {[
                  { label: 'Daily %', val: `${metrics.dailyCompletionPct}%`, color: 'var(--teal)' },
                  { label: 'Week %', val: `${metrics.activeWeekPct}%`, color: 'var(--cyan)' },
                  { label: 'Track A', val: `${metrics.trackAPct}%`, color: 'var(--violet)' },
                  { label: 'Track B', val: `${metrics.trackBPct}%`, color: 'var(--cyan)' },
                  { label: 'Track C', val: `${metrics.trackCPct}%`, color: 'var(--teal)' },
                  { label: 'Overall', val: `${metrics.overallPct}%`, color: 'var(--ice)' },
                ].map(item => (
                  <div
                    key={item.label}
                    className="p-1.5 rounded"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                  >
                    <div className="font-mono font-bold text-[13px]" style={{ color: item.color }}>{item.val}</div>
                    <div className="font-mono text-[9px] uppercase" style={{ color: 'var(--text-muted)' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Row 2: SECTION 4 — THREE PARALLEL TRACKS (Most Important) ──── */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers size={15} style={{ color: 'var(--cyan)' }} />
                <h2
                  className="font-bold text-[15px]"
                  style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Three Parallel Six-Month Tracks (1 Hour / Day Each)
                </h2>
              </div>
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Each track updates independently — notes stay in your notebook / VS Code
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
              {/* ── TRACK A: RESEARCH PAPERS & ACADEMIC WRITING ─────────── */}
              <div className="jarvis-card p-4 flex flex-col gap-3" style={{ borderColor: 'rgba(167,139,250,0.3)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--violet)' }}>
                      Track A · 60 min/day
                    </span>
                    <h3 className="font-bold text-[14px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                      Research Papers &amp; Academic Writing
                    </h3>
                  </div>
                  <span className="font-mono font-bold text-[16px]" style={{ color: 'var(--violet)' }}>
                    {metrics.trackAPct}%
                  </span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${metrics.trackAPct}%`, background: 'var(--violet)' }} />
                </div>

                {/* Track A Key Indicators */}
                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                  <div className="p-1.5 rounded" style={{ background: 'var(--bg-elevated)' }}>
                    Registered: <strong style={{ color: 'var(--text-primary)' }}>{metrics.papersRegistered}/15</strong>
                  </div>
                  <div className="p-1.5 rounded" style={{ background: 'var(--bg-elevated)' }}>
                    Screened: <strong style={{ color: 'var(--violet)' }}>{metrics.papersScreened}/15</strong>
                  </div>
                  <div className="p-1.5 rounded" style={{ background: 'var(--bg-elevated)' }}>
                    Deep Analyzed: <strong style={{ color: 'var(--cyan)' }}>{metrics.papersDeepAnalyzed}</strong>
                  </div>
                  <div className="p-1.5 rounded truncate" style={{ background: 'var(--bg-elevated)' }}>
                    Gap: <strong style={{ color: 'var(--amber)' }}>{gapSummary}</strong>
                  </div>
                  <div className="col-span-2 p-1.5 rounded flex items-center justify-between" style={{ background: 'var(--bg-elevated)' }}>
                    <span>Writing Progress</span>
                    <strong style={{ color: 'var(--teal)' }}>{metrics.writingPct}%</strong>
                  </div>
                </div>

                {/* Stages List */}
                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {(['Initial', 'Intermediate', 'Final'] as const).map(stage => {
                    const items = state.trackA.filter(t => t.stage === stage);
                    return (
                      <div key={stage} className="space-y-1">
                        <div className="font-mono text-[10px] uppercase tracking-wide" style={{ color: 'var(--violet)' }}>
                          {stage} Stage
                        </div>
                        {items.map(task => (
                          <div
                            key={task.id}
                            onClick={() => toggleTrackATask(task.id)}
                            className="flex items-start gap-2 p-1.5 rounded cursor-pointer hover:opacity-90"
                            style={{ background: 'var(--bg-elevated)' }}
                          >
                            <span className="mt-0.5 shrink-0" style={{ color: task.completed ? 'var(--teal)' : 'var(--text-disabled)' }}>
                              {task.completed ? <CheckCircle2 size={13} /> : <Circle size={13} />}
                            </span>
                            <span
                              className="text-[11px] leading-snug"
                              style={{
                                color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                                textDecoration: task.completed ? 'line-through' : 'none',
                              }}
                            >
                              {task.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── TRACK B: TECHNICAL LEARNING ─────────────────────────── */}
              <div className="jarvis-card p-4 flex flex-col gap-3" style={{ borderColor: 'var(--border-accent)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--cyan)' }}>
                      Track B · 60 min/day
                    </span>
                    <h3 className="font-bold text-[14px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                      Technical Learning Sequence
                    </h3>
                  </div>
                  <span className="font-mono font-bold text-[16px]" style={{ color: 'var(--cyan)' }}>
                    {metrics.trackBPct}%
                  </span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${metrics.trackBPct}%`, background: 'var(--cyan)' }} />
                </div>

                {/* Breakdown counts */}
                <div className="grid grid-cols-4 gap-1 text-center font-mono text-[9px]">
                  <div className="p-1 rounded" style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}>
                    Learning: {metrics.trackBLearning}
                  </div>
                  <div className="p-1 rounded" style={{ background: 'var(--teal-dim)', color: 'var(--teal)' }}>
                    Done: {metrics.trackBCompleted}
                  </div>
                  <div className="p-1 rounded" style={{ background: 'var(--amber-dim)', color: 'var(--amber)' }}>
                    Revision: {metrics.trackBRevision}
                  </div>
                  <div className="p-1 rounded" style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
                    Upcoming: {metrics.trackBUpcoming}
                  </div>
                </div>

                {/* 18 Ordered Skills */}
                <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
                  {state.trackB.map(topic => (
                    <div
                      key={topic.id}
                      className="flex items-center justify-between gap-2 p-2 rounded"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="font-mono text-[10px] font-bold mt-0.5 shrink-0" style={{ color: 'var(--text-muted)' }}>
                          {String(topic.order).padStart(2, '0')}
                        </span>
                        <span
                          className="text-[11px] leading-snug"
                          style={{
                            color: topic.status === 'Completed' ? 'var(--text-muted)' : 'var(--text-primary)',
                          }}
                        >
                          {topic.title}
                        </span>
                      </div>
                      <select
                        className="text-[10px] font-mono rounded px-1.5 py-0.5 shrink-0 outline-none"
                        style={trackBStyle(topic.status)}
                        value={topic.status}
                        onChange={e => setTrackBStatus(topic.id, e.target.value as TrackBStatus)}
                      >
                        {TRACK_B_STATUSES.map(st => (
                          <option key={st} value={st} style={{ background: 'var(--bg-modal)', color: 'var(--text-primary)' }}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── TRACK C: PRACTICAL BUILDING & IMPLEMENTATION ───────── */}
              <div className="jarvis-card p-4 flex flex-col gap-3" style={{ borderColor: 'var(--border-teal)' }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--teal)' }}>
                      Track C · 60 min/day
                    </span>
                    <h3 className="font-bold text-[14px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                      Practical Building &amp; Implementation
                    </h3>
                  </div>
                  <span className="font-mono font-bold text-[16px]" style={{ color: 'var(--teal)' }}>
                    {metrics.trackCPct}%
                  </span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: `${metrics.trackCPct}%`, background: 'var(--teal)' }} />
                </div>

                <div
                  className="px-2.5 py-1.5 rounded text-[10px] font-mono"
                  style={{ background: 'var(--bg-elevated)', color: 'var(--ice)', border: '1px solid var(--border-subtle)' }}
                >
                  Uses existing suitable crop datasets (no physical drone build required). Linked to Track B prerequisites.
                </div>

                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {TRACK_C_GROUPS.map(group => {
                    const tasks = state.trackC.filter(t => t.group === group);
                    return (
                      <div key={group} className="space-y-1">
                        <div className="font-mono text-[10px] uppercase tracking-wide flex items-center gap-1" style={{ color: 'var(--teal)' }}>
                          <Code2 size={10} /> {group}
                        </div>
                        {tasks.map(task => {
                          const prereq = task.prereqTrackBId ? trackBById.get(task.prereqTrackBId) : undefined;
                          const prereqReady =
                            !prereq ||
                            prereq.status === 'Completed' ||
                            prereq.status === 'Currently learning';
                          return (
                            <div
                              key={task.id}
                              onClick={() => toggleTrackCTask(task.id)}
                              className="flex items-start justify-between gap-2 p-1.5 rounded cursor-pointer hover:opacity-90"
                              style={{ background: 'var(--bg-elevated)' }}
                            >
                              <div className="flex items-start gap-2 min-w-0">
                                <span className="mt-0.5 shrink-0" style={{ color: task.completed ? 'var(--teal)' : 'var(--text-disabled)' }}>
                                  {task.completed ? <CheckCircle2 size={13} /> : <Circle size={13} />}
                                </span>
                                <span
                                  className="text-[11px] leading-snug"
                                  style={{
                                    color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                                    textDecoration: task.completed ? 'line-through' : 'none',
                                  }}
                                >
                                  {task.title}
                                </span>
                              </div>
                              {prereq && !task.completed && (
                                <span
                                  className="font-mono text-[9px] px-1.5 py-0.5 rounded shrink-0"
                                  style={{
                                    background: prereqReady ? 'var(--teal-dim)' : 'var(--bg-card)',
                                    color: prereqReady ? 'var(--teal)' : 'var(--text-disabled)',
                                  }}
                                  title={`Linked Track B prerequisite: ${prereq.title} (${prereq.status})`}
                                >
                                  B#{prereq.order}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ── Row 3: SECTION 3 — SIX-MONTH VISUAL ROADMAP ──────────────── */}
          <div className="jarvis-card p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calendar size={15} style={{ color: 'var(--cyan)' }} />
                <h2
                  className="font-bold text-[15px]"
                  style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Six-Month Research Roadmap ({state.meta.startDate} → {state.meta.deadlineDate})
                </h2>
              </div>
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Click any month to edit milestones, dates or carry unfinished tasks forward
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {state.months.map(month => {
                const ms = monthStatusStyle(month.status);
                const done = month.milestones.filter(x => x.completed).length;
                const total = month.milestones.length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                return (
                  <div
                    key={month.id}
                    onClick={() => setSelectedMonthId(month.id)}
                    className="p-3.5 rounded-lg cursor-pointer transition-all hover:opacity-95 flex flex-col justify-between gap-2.5"
                    style={{
                      background: 'var(--bg-elevated)',
                      border: `1px solid ${month.status === 'active' ? 'var(--cyan)' : month.status === 'completed' ? 'var(--border-teal)' : 'var(--border-subtle)'}`,
                    }}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold" style={{ color: ms.color }}>
                          {month.startDate} → {month.endDate}
                        </span>
                        <span className="badge text-[9px]" style={{ background: ms.bg, color: ms.color, border: `1px solid ${ms.border}` }}>
                          {ms.label}
                        </span>
                      </div>

                      <h3
                        className="font-bold text-[13px] leading-snug"
                        style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {month.title}
                      </h3>

                      <div className="space-y-1">
                        {month.milestones.slice(0, 3).map(m => (
                          <div key={m.id} className="flex items-center gap-1.5 text-[11px]" style={{ color: m.completed ? 'var(--text-muted)' : 'var(--text-secondary)' }}>
                            <CheckCircle2 size={10} style={{ color: m.completed ? 'var(--teal)' : 'var(--text-disabled)', flexShrink: 0 }} />
                            <span className="truncate">{m.text}</span>
                          </div>
                        ))}
                        {month.milestones.length > 3 && (
                          <div className="text-[10px] font-mono pl-4" style={{ color: 'var(--cyan)' }}>
                            +{month.milestones.length - 3} more milestones
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 space-y-1.5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                      <div className="text-[10px] line-clamp-2" style={{ color: 'var(--ice)' }}>
                        <strong>Outcome:</strong> {month.expectedOutcome}
                      </div>
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span style={{ color: 'var(--text-muted)' }}>{done}/{total} done</span>
                        <span style={{ color: ms.color }}>{pct}%</span>
                      </div>
                      <div className="progress-bar-track">
                        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: ms.color }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Row 4: SECTION 6 — COMPACT WEEKLY ROADMAP ────────────────── */}
          <div className="jarvis-card p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Cpu size={15} style={{ color: 'var(--cyan)' }} />
                <h2
                  className="font-bold text-[15px]"
                  style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Weekly Roadmap Breakdown ({state.weeks.length} Weeks)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {[1, 2, 3, 4, 5, 6].map(mNum => (
                  <button
                    key={mNum}
                    onClick={() => setWeekMonthFilter(mNum)}
                    className="px-2.5 py-1 rounded text-[11px] font-mono"
                    style={{
                      background: weekMonthFilter === mNum ? 'var(--cyan-dim)' : 'var(--bg-elevated)',
                      border: `1px solid ${weekMonthFilter === mNum ? 'var(--cyan)' : 'var(--border-subtle)'}`,
                      color: weekMonthFilter === mNum ? 'var(--cyan)' : 'var(--text-secondary)',
                    }}
                  >
                    M{mNum}
                  </button>
                ))}
                <button
                  onClick={() => setWeekMonthFilter('all')}
                  className="px-2.5 py-1 rounded text-[11px] font-mono"
                  style={{
                    background: weekMonthFilter === 'all' ? 'var(--cyan-dim)' : 'var(--bg-elevated)',
                    border: `1px solid ${weekMonthFilter === 'all' ? 'var(--cyan)' : 'var(--border-subtle)'}`,
                    color: weekMonthFilter === 'all' ? 'var(--cyan)' : 'var(--text-secondary)',
                  }}
                >
                  All 26
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {visibleWeeks.map(week => {
                const isActiveWeek = metrics.activeWeek?.weekNumber === week.weekNumber;
                const done = week.tasks.filter(t => t.status === 'completed').length;
                const total = week.tasks.length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                return (
                  <div
                    key={week.id}
                    onClick={() => setSelectedWeekNum(week.weekNumber)}
                    className="p-3 rounded-lg cursor-pointer transition-all hover:opacity-95 flex flex-col justify-between gap-2"
                    style={{
                      background: 'var(--bg-elevated)',
                      border: `1px solid ${isActiveWeek ? 'var(--cyan)' : pct === 100 && total > 0 ? 'var(--border-teal)' : 'var(--border-subtle)'}`,
                    }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-bold" style={{ color: isActiveWeek ? 'var(--cyan)' : 'var(--text-primary)' }}>
                          Week {week.weekNumber}
                        </span>
                        {isActiveWeek && (
                          <span className="badge text-[9px]" style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}>
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {week.startDate} – {week.endDate}
                      </div>

                      <div className="space-y-1 text-[10px] pt-1">
                        <div className="truncate" style={{ color: 'var(--violet)' }}>
                          <strong>R:</strong> {week.researchTarget}
                        </div>
                        <div className="truncate" style={{ color: 'var(--cyan)' }}>
                          <strong>L:</strong> {week.learningTarget}
                        </div>
                        <div className="truncate" style={{ color: 'var(--teal)' }}>
                          <strong>B:</strong> {week.buildingTarget}
                        </div>
                      </div>
                    </div>

                    <div className="pt-1.5 space-y-1">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span style={{ color: 'var(--text-muted)' }}>{done}/{total} tasks</span>
                        <span style={{ color: pct === 100 && total > 0 ? 'var(--teal)' : 'var(--cyan)' }}>{pct}%</span>
                      </div>
                      <div className="progress-bar-track">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${pct}%`, background: pct === 100 && total > 0 ? 'var(--teal)' : 'var(--cyan)' }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════ */}
      {/* TAB 2: SIMPLE LITERATURE REVIEW & RESEARCH GAP TRACKER            */}
      {/* ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'literature' && (
        <LiteratureGapTab
          papers={state.papers}
          papersScreened={metrics.papersScreened}
          screeningPct={metrics.screeningPct}
          gaps={state.gaps}
          onUpdatePaper={updatePaper}
          onClearPaper={clearPaperSlot}
          onUpsertGap={upsertGap}
          onDeleteGap={deleteGap}
        />
      )}

      {/* ── Edit Project Dates & Basic Info Popup ───────────────────────── */}
      {editProjectOpen && (
        <div className="jarvis-modal-backdrop" onClick={() => setEditProjectOpen(false)}>
          <div className="jarvis-modal p-5 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[15px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                Edit Research Project Info
              </h3>
              <button onClick={() => setEditProjectOpen(false)} className="btn btn-ghost p-1"><X size={16} /></button>
            </div>

            <form onSubmit={handleSaveMeta} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  Project Name *
                </label>
                <input
                  required
                  className="input"
                  value={metaDraft.title}
                  onChange={e => setMetaDraft(d => ({ ...d, title: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                    Start Date (DD-MM-YYYY)
                  </label>
                  <input
                    className="input font-mono"
                    value={metaDraft.startDate}
                    onChange={e => setMetaDraft(d => ({ ...d, startDate: e.target.value }))}
                    placeholder="10-12-2026"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                    Deadline (DD-MM-YYYY)
                  </label>
                  <input
                    className="input font-mono"
                    value={metaDraft.deadlineDate}
                    onChange={e => setMetaDraft(d => ({ ...d, deadlineDate: e.target.value }))}
                    placeholder="10-06-2027"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                    Supervisor (Optional)
                  </label>
                  <input
                    className="input"
                    value={metaDraft.supervisor}
                    onChange={e => setMetaDraft(d => ({ ...d, supervisor: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                    Max Daily Hours
                  </label>
                  <input
                    type="number"
                    step={0.5}
                    min={1}
                    max={8}
                    className="input font-mono"
                    value={metaDraft.dailyMaxHours}
                    onChange={e => setMetaDraft(d => ({ ...d, dailyMaxHours: Math.max(1, Number(e.target.value) || 3) }))}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-[11px] cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
                <input
                  type="checkbox"
                  checked={recalcWeeks}
                  onChange={e => setRecalcWeeks(e.target.checked)}
                />
                <span>Recalculate weekly dates from Start Date</span>
              </label>

              {metaErr && (
                <div className="text-[11px] font-mono" style={{ color: 'var(--red)' }}>
                  {metaErr}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <button type="button" onClick={() => setEditProjectOpen(false)} className="btn btn-ghost">Cancel</button>
                <button type="submit" className="btn btn-primary"><Check size={12} /> Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Monthly Stage Popup ─────────────────────────────────────────── */}
      {selectedMonth && (
        <MonthlyStageModal
          month={selectedMonth}
          totalMonths={state.months.length}
          onClose={() => setSelectedMonthId(null)}
          onUpdateMonth={updateMonth}
          onToggleMilestone={toggleMonthMilestone}
          onCarryUnfinished={carryUnfinishedMonthTasks}
        />
      )}

      {/* ── Weekly Tasks Popup ──────────────────────────────────────────── */}
      {selectedWeek && (
        <WeeklyTasksModal
          week={selectedWeek}
          allWeeks={state.weeks}
          onClose={() => setSelectedWeekNum(null)}
          onUpdateTask={updateWeeklyTask}
          onAddTask={addWeeklyTask}
          onDeleteTask={deleteWeeklyTask}
          onCarryTask={carryWeeklyTaskToWeek}
        />
      )}
    </div>
  );
};

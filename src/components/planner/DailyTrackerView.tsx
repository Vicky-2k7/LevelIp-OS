import React, { useEffect, useMemo, useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { DailyTask, SkillCategory } from '../../types/roadmap';
import { Badge } from '../common/Badge';
import { TaskEditorModal } from '../common/TaskEditorModal';
import { FocusTimerCard } from '../focus/FocusTimerCard';
import { FocusHistoryPanel } from '../focus/FocusHistoryPanel';
import { RESEARCH_SYNC_EVENT } from '../research/researchData';
import { toggleResearchBridgeTask } from '../research/researchBridge';
import { formatISOToDDMMYYYY } from '../../utils/taskAnalytics';
import {
  collectUnifiedScheduledTasks,
  computeDailyExecutionStats,
  getTodayLocalISO,
  UnifiedScheduledTask,
  UnifiedTaskSource,
} from '../../utils/taskAnalytics';
import {
  CheckSquare, Plus, Trash2,
  Flame, CheckCircle2, Clock, Edit3, Target, ChevronDown, ChevronRight, CalendarClock
} from 'lucide-react';
import confetti from 'canvas-confetti';
// confetti kept for task completion celebrations

const SOURCE_STYLE: Record<UnifiedTaskSource, { color: string; bg: string; border: string }> = {
  'Daily':          { color: 'var(--text-secondary)', bg: 'var(--bg-elevated)', border: 'var(--border)' },
  'Career':         { color: 'var(--amber)',          bg: 'var(--amber-dim)',   border: 'rgba(255,176,32,0.35)' },
  'Weekly Planner': { color: 'var(--blue)',           bg: 'var(--blue-dim)',    border: 'rgba(96,165,250,0.35)' },
  'Research':       { color: 'var(--cyan)',           bg: 'var(--cyan-dim)',    border: 'var(--border-accent)' },
  'DSA':            { color: 'var(--violet)',         bg: 'var(--violet-dim)',  border: 'rgba(167,139,250,0.35)' },
  'Projects':       { color: 'var(--teal)',           bg: 'var(--teal-dim)',    border: 'var(--border-teal)' },
};

const S = {
  card: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12 } as React.CSSProperties,
};

export const DailyTrackerView: React.FC = () => {
  const {
    dailyTasks,
    toggleDailyTask,
    addDailyTask,
    deleteDailyTask,
    setDailyTasks,
    streakDays,
    months,
    toggleMonthMilestone,
    careerTracks,
    updateTrackMilestoneStatus,
    dsaProblems,
    updateDsaProblem,
    calendarEvents,
    updateCalendarEvent,
  } = useRoadmap();

  const todayISO = getTodayLocalISO();
  const todayDisplay = formatISOToDDMMYYYY(todayISO);

  // Trigger recomputation when Research Tracker updates via custom event or storage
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

  // Source filter & Carried Forward toggle
  const [sourceFilter, setSourceFilter] = useState<'All' | UnifiedTaskSource>('All');
  const [showCarriedFwd, setShowCarriedFwd] = useState(false);

  // Task form
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<SkillCategory>('must-have');
  const [newMinutes, setNewMinutes] = useState(30);
  const [newDate, setNewDate] = useState(todayISO);

  // Editor modal
  const [editingTask, setEditingTask] = useState<DailyTask | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  // Reflection
  const [reflection, setReflection] = useState(() => localStorage.getItem('levelup_daily_reflection') || '');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  const executionStats = useMemo(() => {
    void researchTick;
    const all = collectUnifiedScheduledTasks({
      dailyTasks,
      months,
      careerTracks,
      dsaProblems,
      calendarEvents,
    });
    return computeDailyExecutionStats(all, todayISO);
  }, [dailyTasks, months, careerTracks, dsaProblems, calendarEvents, todayISO, researchTick]);

  const handleToggleUnifiedTask = (item: UnifiedScheduledTask) => {
    if (item.rawDailyTask) {
      toggleDailyTask(item.rawDailyTask.id);
      return;
    }
    if (item.weeklyRef) {
      toggleMonthMilestone(item.weeklyRef.monthId, item.weeklyRef.weekIndex, 0);
      return;
    }
    if (item.careerRef) {
      const nextCompleted = !item.completed;
      updateTrackMilestoneStatus(
        item.careerRef.trackId,
        item.careerRef.milestoneId,
        nextCompleted ? 'completed' : 'ongoing',
        nextCompleted ? 100 : 50
      );
      return;
    }
    if (item.dsaRef) {
      const target = dsaProblems.find(p => p.id === item.dsaRef!.problemId);
      if (target) {
        updateDsaProblem({
          ...target,
          status: target.status === 'solved' ? 'needs-revision' : 'solved',
          solvedDate: target.status === 'solved' ? target.solvedDate : todayISO,
        });
      }
      return;
    }
    if (item.calendarRef) {
      updateCalendarEvent(item.calendarRef.eventId, { completed: !item.completed });
      return;
    }
    if (item.researchRef) {
      toggleResearchBridgeTask(
        {
          kind: item.researchRef.kind,
          id: item.researchRef.id,
          track: item.researchRef.track,
          title: item.title,
          estimatedMinutes: item.estimatedMinutes,
          completed: item.completed,
        },
        item.dateDisplay
      );
      setResearchTick(v => v + 1);
    }
  };

  const displayedTasks = useMemo(
    () =>
      sourceFilter === 'All'
        ? executionStats.todayTasks
        : executionStats.todayTasks.filter(t => t.source === sourceFilter),
    [executionStats.todayTasks, sourceFilter]
  );

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addDailyTask({
      date: newDate || todayISO,
      title: newTitle.trim(),
      category: newCategory,
      estimatedMinutes: newMinutes,
      completed: false,
      isExamTask: newCategory === 'academic',
    });
    setNewTitle('');
    setNewDate(todayISO);
    setShowForm(false);
  };

  const completedCount = executionStats.todayDone;
  const totalTodayCount = executionStats.todayPlanned;
  const totalMins = executionStats.todayTasks.reduce((a, t) => a + t.estimatedMinutes, 0);

  return (
    <div className="space-y-4 pb-8 w-full">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold" style={{ fontSize: 20, color: 'var(--text-primary)' }}>Daily Tracker</h2>
          <p className="text-[11px] mt-0.5 font-mono" style={{ color: 'var(--text-muted)' }}>
            {todayDisplay} · {completedCount}/{totalTodayCount} done ({executionStats.todayPct}%) · {totalMins}m planned
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-semibold"
            style={{ background: 'var(--warn-dim)', color: 'var(--warn)', border: '1px solid #F4B74030' }}>
            <Flame size={12} />
            <span className="tabnum">{streakDays}d</span>
          </div>
          <button onClick={() => { setNewDate(todayISO); setShowForm(s => !s); }} className="btn btn-primary" style={{ fontSize: 12 }}>
            <Plus size={13} /> Add Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left: tasks list (2/3 width) */}
        <div className="xl:col-span-2 space-y-4">
          {/* Add task form */}
          {showForm && (
            <form onSubmit={handleAddTask} className="p-3 space-y-3" style={S.card}>
              <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>New Task</div>
              <input
                autoFocus
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                placeholder="Task title…"
                className="input"
              />
              <div className="flex flex-wrap gap-2">
                <select value={newCategory} onChange={e => setNewCategory(e.target.value as SkillCategory)} className="select flex-1">
                  <option value="academic">Academic</option>
                  <option value="must-have">Must-Have Career</option>
                  <option value="useful">Useful</option>
                  <option value="optional">Optional</option>
                </select>
                <input
                  type="date"
                  value={newDate}
                  onChange={e => setNewDate(e.target.value)}
                  className="input w-36 font-mono"
                  title={`Scheduled date (${formatISOToDDMMYYYY(newDate)})`}
                />
                <div className="flex items-center gap-1.5">
                  <input type="number" min={5} max={480} value={newMinutes} onChange={e => setNewMinutes(+e.target.value)}
                    className="input w-20" />
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>mins</span>
                </div>
                <button type="submit" className="btn btn-primary">Add</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn btn-ghost">Cancel</button>
              </div>
            </form>
          )}

          {/* Today's Tasks */}
          <div style={S.card} className="overflow-hidden">
            <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center gap-2">
                <CheckSquare size={14} style={{ color: 'var(--accent)' }} />
                <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Today&apos;s Tasks</span>
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {(['All', 'Daily', 'Research', 'Career', 'Weekly Planner', 'DSA', 'Projects'] as const).map(src => {
                  const active = sourceFilter === src;
                  return (
                    <button
                      key={src}
                      onClick={() => setSourceFilter(src)}
                      className="px-2 py-0.5 rounded text-[10px] font-mono transition-colors"
                      style={{
                        background: active ? 'var(--cyan-dim)' : 'var(--bg-elevated)',
                        border: `1px solid ${active ? 'var(--cyan)' : 'var(--border-subtle)'}`,
                        color: active ? 'var(--cyan)' : 'var(--text-muted)',
                      }}
                    >
                      {src}
                    </button>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div className="flex items-center gap-2">
                <div style={{ width: 80, height: 4, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${executionStats.todayPct}%`, height: '100%', background: 'var(--accent)', borderRadius: 99, transition: 'width 0.3s' }} />
                </div>
                <span className="text-[10px] font-mono tabnum" style={{ color: 'var(--text-muted)' }}>
                  {completedCount}/{totalTodayCount}
                </span>
              </div>
            </div>

            {displayedTasks.length === 0 && (
              <div className="empty-state py-8">
                <Target size={28} />
                <p>No tasks scheduled for {todayDisplay}{sourceFilter !== 'All' ? ` (${sourceFilter})` : ''}</p>
                <button onClick={() => { setNewDate(todayISO); setShowForm(true); }} className="btn btn-primary mt-2" style={{ fontSize: 12 }}>
                  <Plus size={12} /> Add first task
                </button>
              </div>
            )}

            <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {displayedTasks.map(task => {
                const srcStyle = SOURCE_STYLE[task.source];
                return (
                  <div key={task.uid} className="flex items-start gap-3 px-4 py-3 group transition-colors hover:bg-[#141D2A]">
                    {/* Checkbox */}
                    <button
                      onClick={() => handleToggleUnifiedTask(task)}
                      className="mt-0.5 flex-shrink-0 transition-colors"
                      style={{ color: task.completed ? 'var(--accent)' : 'var(--text-disabled)' }}
                    >
                      <CheckCircle2 size={16} />
                    </button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] leading-snug font-medium"
                        style={{
                          color: task.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                          textDecoration: task.completed ? 'line-through' : 'none',
                        }}>
                        {task.title}
                      </p>
                      {task.subtitle && (
                        <p className="text-[11px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-muted)' }}>{task.subtitle}</p>
                      )}
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span
                          className="text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold"
                          style={{
                            background: srcStyle.bg,
                            color: srcStyle.color,
                            border: `1px solid ${srcStyle.border}`,
                          }}
                        >
                          {task.source}
                        </span>
                        <Badge category={task.category}>{task.category}</Badge>
                        <span className="flex items-center gap-1 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                          <Clock size={9} />{task.estimatedMinutes}m
                        </span>
                        {task.isExamTask && (
                          <span className="text-[9px] px-1 py-0.5 rounded font-bold uppercase" style={{ background: 'var(--warn-dim)', color: 'var(--warn)' }}>exam</span>
                        )}
                      </div>
                    </div>

                    {/* Actions (editable for Daily tasks) */}
                    {task.rawDailyTask && (
                      <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditingTask(task.rawDailyTask!); setEditorOpen(true); }}
                          className="p-1 rounded transition-colors" style={{ color: 'var(--text-muted)' }}
                          title="Edit or reschedule task">
                          <Edit3 size={13} />
                        </button>
                        <button onClick={() => deleteDailyTask(task.rawDailyTask!.id)}
                          className="p-1 rounded transition-colors" style={{ color: 'var(--text-muted)' }}
                          title="Delete task">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Overdue / Carried Forward Section (synced 1:1 with Analytics Carried Fwd) */}
          {executionStats.carriedForwardCount > 0 && (
            <div style={S.card} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setShowCarriedFwd(s => !s)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-left"
                style={{ borderBottom: showCarriedFwd ? '1px solid var(--border-subtle)' : 'none' }}
              >
                <div className="flex items-center gap-2">
                  <CalendarClock size={14} style={{ color: 'var(--warn)' }} />
                  <span className="font-semibold text-[12px]" style={{ color: 'var(--text-primary)' }}>
                    Carried Forward / Overdue ({executionStats.carriedForwardCount})
                  </span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    Complete or reschedule past incomplete items
                  </span>
                </div>
                {showCarriedFwd ? <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} /> : <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />}
              </button>

              {showCarriedFwd && (
                <div className="divide-y max-h-72 overflow-y-auto" style={{ borderColor: 'var(--border-subtle)' }}>
                  {executionStats.carriedForwardTasks.map(task => {
                    const srcStyle = SOURCE_STYLE[task.source];
                    return (
                      <div key={task.uid} className="flex items-center justify-between gap-3 px-4 py-2.5">
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <button
                            onClick={() => handleToggleUnifiedTask(task)}
                            className="mt-0.5 shrink-0"
                            style={{ color: 'var(--warn)' }}
                            title="Mark overdue task complete"
                          >
                            <CheckCircle2 size={15} />
                          </button>
                          <div className="min-w-0">
                            <p className="text-[12px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                              {task.title}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span
                                className="text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold"
                                style={{ background: srcStyle.bg, color: srcStyle.color, border: `1px solid ${srcStyle.border}` }}
                              >
                                {task.source}
                              </span>
                              <span className="font-mono text-[10px]" style={{ color: 'var(--warn)' }}>
                                Scheduled: {task.dateDisplay}
                              </span>
                            </div>
                          </div>
                        </div>

                        {task.rawDailyTask && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() =>
                                setDailyTasks(prev =>
                                  prev.map(dt =>
                                    dt.id === task.rawDailyTask!.id ? { ...dt, date: todayISO } : dt
                                  )
                                )
                              }
                              className="btn btn-primary text-[10px]"
                              style={{ padding: '3px 8px' }}
                              title={`Move to Today (${todayDisplay})`}
                            >
                              → Today
                            </button>
                            <button
                              onClick={() => { setEditingTask(task.rawDailyTask!); setEditorOpen(true); }}
                              className="btn btn-secondary text-[10px]"
                              style={{ padding: '3px 8px' }}
                            >
                              Reschedule
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Daily reflection */}
          <div style={S.card} className="p-4 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Daily Reflection</div>
            <textarea
              value={reflection}
              onChange={e => { setReflection(e.target.value); setReflectionSaved(false); }}
              rows={3}
              placeholder="What did I learn today? What blocked me? What should I do differently tomorrow?"
              className="input resize-none"
              style={{ lineHeight: 1.6 }}
            />
            <div className="flex items-center justify-between">
              <span className="text-[11px]" style={{ color: reflectionSaved ? 'var(--accent)' : 'var(--text-muted)' }}>
                {reflectionSaved ? '✓ Saved' : 'Not yet saved'}
              </span>
              <button
                onClick={() => { localStorage.setItem('levelup_daily_reflection', reflection); setReflectionSaved(true); }}
                className="btn btn-secondary" style={{ fontSize: 11 }}>
                Save Reflection
              </button>
            </div>
          </div>
        </div>

        {/* Right: Focus Timer */}
        <div className="space-y-4">
          <FocusTimerCard />
          <FocusHistoryPanel />
        </div>
      </div>

      {/* Task editor modal */}
      <TaskEditorModal
        task={editingTask}
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        onSave={updated => setDailyTasks(prev => prev.map(t => t.id === updated.id ? updated : t))}
        onDelete={id => { deleteDailyTask(id); setEditorOpen(false); }}
      />
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { DailyTask } from '../../types/roadmap';
import { TaskEditorModal } from '../common/TaskEditorModal';
import { CalendarRange, ChevronLeft, ChevronRight, Plus, CheckCircle2, Clock, ShieldAlert, Edit3, Trash2, Target, X, CheckCheck } from 'lucide-react';

interface MilestoneVirtualTask {
  id: string;
  date: string;
  title: string;
  category: 'academic';
  completed: boolean;
  estimatedMinutes: number;
  isExamTask: boolean;
  isMilestone: true;
  monthId: string;
  weekIndex: number;
}

interface MilestoneEditState {
  monthId: string;
  weekIndex: number;
  milestone: { week: number; title: string; completed: boolean; tasks: string[] };
}

const getWeekDates = (offset: number) => {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const dow = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dow === 0 ? 6 : dow - 1) + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return {
      dateStr: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      monthShort: d.toLocaleDateString('en-US', { month: 'short' }),
    };
  });
};

const S = {
  card: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12 } as React.CSSProperties,
};

// ─── Milestone Edit Modal ───────────────────────────────────────────────────
interface MilestoneEditModalProps {
  monthId: string;
  weekIndex: number;
  milestone: { week: number; title: string; completed: boolean; tasks: string[] };
  onClose: () => void;
  onSave: (monthId: string, weekIndex: number, updates: Partial<{ title: string; completed: boolean; tasks: string[] }>) => void;
}

const MilestoneEditModal: React.FC<MilestoneEditModalProps> = ({ monthId, weekIndex, milestone, onClose, onSave }) => {
  const [title, setTitle] = useState(milestone.title);
  const [completed, setCompleted] = useState(milestone.completed);
  const [taskItems, setTaskItems] = useState<string[]>([...milestone.tasks]);
  const [newTaskText, setNewTaskText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSave = () => {
    onSave(monthId, weekIndex, { title: title.trim() || milestone.title, completed, tasks: taskItems });
    onClose();
  };

  const handleAddTask = () => {
    if (!newTaskText.trim()) return;
    setTaskItems(prev => [...prev, newTaskText.trim()]);
    setNewTaskText('');
  };

  const handleDeleteTask = (idx: number) => {
    setTaskItems(prev => prev.filter((_, i) => i !== idx));
  };

  const handleEditTask = (idx: number, val: string) => {
    setTaskItems(prev => prev.map((t, i) => i === idx ? val : t));
  };

  return (
    <div className="jarvis-modal-backdrop" onClick={onClose}>
      <div className="jarvis-modal" style={{ maxWidth: 520, width: '95vw' }} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: 'var(--amber)' }}>
              Week {milestone.week} Milestone
            </div>
            <h3 className="font-bold text-[16px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
              Edit Milestone
            </h3>
          </div>
          <button onClick={onClose} className="btn btn-ghost p-1.5" style={{ color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wide block mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Milestone Title
            </label>
            <input
              autoFocus
              className="input w-full"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Milestone title…"
            />
          </div>

          {/* Status toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCompleted(c => !c)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md transition-all"
              style={{
                background: completed ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                border: `1px solid ${completed ? 'var(--border-accent)' : 'var(--border)'}`,
                color: completed ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              <CheckCheck size={14} />
              <span className="text-[12px] font-semibold">{completed ? 'Completed' : 'Mark Complete'}</span>
            </button>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {completed ? 'This milestone is marked done.' : 'Click to mark this milestone done.'}
            </span>
          </div>

          {/* Sub-tasks */}
          <div>
            <label className="text-[11px] font-semibold uppercase tracking-wide block mb-2" style={{ color: 'var(--text-muted)' }}>
              Sub-tasks ({taskItems.length})
            </label>
            <div className="space-y-1.5 mb-2 max-h-48 overflow-y-auto pr-1">
              {taskItems.map((t, i) => (
                <div key={i} className="flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--amber)' }} />
                  <input
                    className="input flex-1 py-1 text-[12px]"
                    value={t}
                    onChange={e => handleEditTask(i, e.target.value)}
                  />
                  <button
                    onClick={() => handleDeleteTask(i)}
                    className="p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--red)' }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              {taskItems.length === 0 && (
                <div className="text-[11px] py-2 text-center" style={{ color: 'var(--text-disabled)' }}>
                  No sub-tasks yet. Add one below.
                </div>
              )}
            </div>
            {/* Add new sub-task */}
            <div className="flex items-center gap-2">
              <input
                className="input flex-1 py-1 text-[12px]"
                value={newTaskText}
                onChange={e => setNewTaskText(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleAddTask(); }}
                placeholder="Add sub-task… (Enter)"
              />
              <button onClick={handleAddTask} className="btn btn-secondary" style={{ padding: '5px 10px', fontSize: 11 }}>
                <Plus size={12} /> Add
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="btn btn-ghost text-[12px]"
                style={{ color: 'var(--red)' }}
              >
                <Trash2 size={13} /> Clear Sub-tasks
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[11px]" style={{ color: 'var(--red)' }}>Clear all sub-tasks?</span>
                <button
                  onClick={() => { setTaskItems([]); setConfirmDelete(false); }}
                  className="btn btn-danger text-[11px]"
                >Yes</button>
                <button onClick={() => setConfirmDelete(false)} className="btn btn-ghost text-[11px]">No</button>
              </div>
            )}
            <div className="flex gap-2">
              <button onClick={onClose} className="btn btn-ghost">Cancel</button>
              <button onClick={handleSave} className="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ─────────────────────────────────────────────────────────
export const WeeklyPlannerView: React.FC = () => {
  const {
    months, currentActiveMonth, profile,
    toggleMonthMilestone, updateMonthMilestone,
    dailyTasks, toggleDailyTask, addDailyTask, deleteDailyTask, setDailyTasks
  } = useRoadmap();

  const [weekOffset, setWeekOffset] = useState(0);
  const [quickAddDate, setQuickAddDate] = useState<string | null>(null);
  const [quickAddTitle, setQuickAddTitle] = useState('');
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [weeklyGoals, setWeeklyGoals] = useState(() => localStorage.getItem('levelup_weekly_goals_v1') || '');
  const [editingTask, setEditingTask] = useState<DailyTask | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<MilestoneEditState | null>(null);

  const todayStr = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).toISOString().split('T')[0];
  const weekDates = getWeekDates(weekOffset);
  const weekLabel = `${weekDates[0].monthShort} ${weekDates[0].dayNum} – ${weekDates[6].monthShort} ${weekDates[6].dayNum}`;

  // Generate virtual milestone tasks from all roadmap months
  const milestoneVirtualTasks = useMemo<MilestoneVirtualTask[]>(() => {
    const result: MilestoneVirtualTask[] = [];
    months.forEach(month => {
      const monthStart = new Date(month.targetDate + 'T00:00:00');
      if (isNaN(monthStart.getTime())) return;

      month.weeklyMilestones.forEach((wm, weekIdx) => {
        const weekOffsetDays = (wm.week - 1) * 7;
        const milestoneDate = new Date(monthStart);
        milestoneDate.setDate(monthStart.getDate() + weekOffsetDays);
        const dateStr = milestoneDate.toISOString().split('T')[0];

        result.push({
          id: `milestone-${month.id}-${weekIdx}`,
          date: dateStr,
          title: wm.title,
          category: 'academic',
          completed: wm.completed,
          estimatedMinutes: 60,
          isExamTask: false,
          isMilestone: true,
          monthId: month.id,
          weekIndex: weekIdx,
        });
      });
    });
    return result;
  }, [months]);

  // Merged list of all week items (manual + milestones)
  const allWeekItems = useMemo(() => {
    const manualTasks = dailyTasks.filter(t => weekDates.some(d => d.dateStr === t.date));
    const milestoneTasks = milestoneVirtualTasks.filter(t => weekDates.some(d => d.dateStr === t.date));
    return [...manualTasks, ...milestoneTasks];
  }, [dailyTasks, milestoneVirtualTasks, weekDates]);

  const catColor: Record<string, string> = {
    'must-have': 'var(--cyan)',
    'academic': 'var(--amber)',
    'optional': 'var(--violet)',
  };

  const handleQuickAdd = (dateStr: string) => {
    if (!quickAddTitle.trim()) return;
    addDailyTask({ date: dateStr, title: quickAddTitle.trim(), category: 'must-have', estimatedMinutes: 30, completed: false, isExamTask: false });
    setQuickAddTitle('');
    setQuickAddDate(null);
  };

  const openMilestoneEditor = (mt: MilestoneVirtualTask) => {
    const month = months.find(m => m.id === mt.monthId);
    if (!month) return;
    const milestone = month.weeklyMilestones[mt.weekIndex];
    if (!milestone) return;
    setEditingMilestone({ monthId: mt.monthId, weekIndex: mt.weekIndex, milestone });
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="jarvis-active-dot" />
            <h2 className="font-bold" style={{ fontSize: 20, color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>Weekly Planner</h2>
          </div>
          <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {weekLabel} · {profile.academicProtectionActive ? 'Exam Mode Active' : 'Normal Mode'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {profile.academicProtectionActive && (
            <span className="flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded"
              style={{ background: 'var(--warn-dim)', color: 'var(--warn)', border: '1px solid #F4B74030' }}>
              <ShieldAlert size={12} /> Exam Mode
            </span>
          )}
          <button onClick={() => setPlanModalOpen(true)} className="btn btn-secondary" style={{ fontSize: 11 }}>
            <Target size={12} /> Plan My Week
          </button>
        </div>
      </div>

      {/* Weekly Stats Bar */}
      {(() => {
        const totalTasks = allWeekItems.length;
        const completedTasks = allWeekItems.filter(t => t.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        const completionPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
        return (
          <div className="jarvis-card p-3 flex flex-wrap items-center gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Total</div>
              <div className="font-mono font-bold text-[18px]" style={{ color: 'var(--text-primary)' }}>{totalTasks}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Completed</div>
              <div className="font-mono font-bold text-[18px]" style={{ color: 'var(--teal)' }}>{completedTasks}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Pending</div>
              <div className="font-mono font-bold text-[18px]" style={{ color: 'var(--amber)' }}>{pendingTasks}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Done %</div>
              <div className="font-mono font-bold text-[18px]" style={{ color: 'var(--cyan)' }}>{completionPct}%</div>
            </div>
            <div className="w-full progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${completionPct}%`, background: 'var(--cyan)' }} />
            </div>
          </div>
        );
      })()}

      {/* Week navigation */}
      <div style={S.card} className="p-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setWeekOffset(o => o - 1)} className="btn btn-ghost p-1.5">
            <ChevronLeft size={15} />
          </button>
          <div className="text-center">
            <div className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>{weekLabel}</div>
            {weekOffset === 0 && <div className="text-[10px]" style={{ color: 'var(--accent)' }}>This week</div>}
            {weekOffset !== 0 && (
              <button onClick={() => setWeekOffset(0)} className="text-[10px]" style={{ color: 'var(--accent)' }}>→ Back to now</button>
            )}
          </div>
          <button onClick={() => setWeekOffset(o => o + 1)} className="btn btn-ghost p-1.5">
            <ChevronRight size={15} />
          </button>
        </div>

        {/* 7-day grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {weekDates.map(({ dateStr, dayName, dayNum, monthShort }) => {
            const dayTasks = dailyTasks.filter(t => t.date === dateStr);
            const dayMilestones = milestoneVirtualTasks.filter(t => t.date === dateStr);
            const allDayItems = [...dayTasks, ...dayMilestones];
            const done = allDayItems.filter(t => t.completed).length;
            const isToday = dateStr === todayStr;
            const isAdding = quickAddDate === dateStr;

            return (
              <div key={dateStr}
                className="rounded-md p-2 flex flex-col gap-1.5 min-h-[120px]"
                style={{
                  background: isToday ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                  border: `1px solid ${isToday ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                }}>
                {/* Day header */}
                <div className="text-center pb-1.5" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <div className="text-[9px] font-bold uppercase tracking-wide" style={{ color: isToday ? 'var(--accent)' : 'var(--text-muted)' }}>{dayName}</div>
                  <div className="font-bold tabnum leading-tight" style={{ fontSize: 15, color: isToday ? 'var(--accent)' : 'var(--text-primary)' }}>{dayNum}</div>
                  <div className="text-[9px]" style={{ color: 'var(--text-disabled)' }}>{monthShort}</div>
                  {allDayItems.length > 0 && (
                    <div className="text-[9px] font-mono font-semibold mt-0.5"
                      style={{ color: done === allDayItems.length ? 'var(--teal)' : 'var(--text-disabled)' }}>
                      {done}/{allDayItems.length}
                    </div>
                  )}
                </div>

                {/* Tasks */}
                <div className="flex-1 space-y-1 overflow-hidden">
                  {dayTasks.slice(0, 3).map(task => (
                    <div key={task.id}
                      className="flex items-start gap-1 group cursor-pointer"
                      onClick={() => { setEditingTask(task); setEditorOpen(true); }}>
                      <button
                        onClick={e => { e.stopPropagation(); toggleDailyTask(task.id); }}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: task.completed ? 'var(--accent)' : 'var(--text-disabled)' }}>
                        <CheckCircle2 size={11} />
                      </button>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1"
                        style={{ background: catColor[task.category] || 'var(--text-muted)' }} />
                      <span className="text-[10px] leading-tight truncate"
                        style={{ color: task.completed ? 'var(--text-muted)' : 'var(--text-secondary)', textDecoration: task.completed ? 'line-through' : 'none' }}>
                        {task.title}
                      </span>
                    </div>
                  ))}
                  {dayTasks.length > 3 && (
                    <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>+{dayTasks.length - 3} more</div>
                  )}
                  {/* Milestone tasks from roadmap — click opens edit modal */}
                  {dayMilestones.map(mt => (
                    <div key={mt.id} className="flex items-start gap-1 group cursor-pointer"
                      title={`Edit milestone: ${mt.title}`}
                      onClick={() => openMilestoneEditor(mt)}>
                      <button
                        onClick={e => { e.stopPropagation(); toggleMonthMilestone(mt.monthId, mt.weekIndex, 0); }}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: mt.completed ? 'var(--amber)' : 'var(--text-disabled)' }}>
                        <CheckCircle2 size={11} />
                      </button>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1" style={{ background: 'var(--amber)' }} />
                      <span className="text-[10px] leading-tight truncate"
                        style={{ color: mt.completed ? 'var(--text-muted)' : 'var(--amber)', textDecoration: mt.completed ? 'line-through' : 'none' }}>
                        {mt.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Add task */}
                {isAdding ? (
                  <div className="space-y-1">
                    <input autoFocus value={quickAddTitle} onChange={e => setQuickAddTitle(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') handleQuickAdd(dateStr); if (e.key === 'Escape') setQuickAddDate(null); }}
                      placeholder="Task…" className="w-full text-[10px] px-1.5 py-1 rounded outline-none"
                      style={{ background: 'var(--bg-input)', border: '1px solid var(--accent)', color: 'var(--text-primary)' }} />
                    <div className="flex gap-1">
                      <button onClick={() => handleQuickAdd(dateStr)}
                        className="flex-1 text-[9px] py-0.5 rounded font-semibold"
                        style={{ background: 'var(--accent)', color: '#0B0F14' }}>Add</button>
                      <button onClick={() => setQuickAddDate(null)}
                        className="flex-1 text-[9px] py-0.5 rounded"
                        style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>✕</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => { setQuickAddDate(dateStr); setQuickAddTitle(''); }}
                    className="w-full text-[10px] py-1 rounded transition-colors flex items-center justify-center gap-1"
                    style={{ color: 'var(--text-disabled)', border: '1px dashed var(--border-subtle)' }}>
                    <Plus size={10} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly milestones — click card opens edit modal */}
      <div>
        <h3 className="font-semibold text-[13px] mb-2" style={{ color: 'var(--text-primary)' }}>
          Month Milestones — {currentActiveMonth.monthYear}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {currentActiveMonth.weeklyMilestones.map((wm, idx) => (
            <div key={idx}
              onClick={() => setEditingMilestone({ monthId: currentActiveMonth.id, weekIndex: idx, milestone: wm })}
              className="rounded-lg p-3 cursor-pointer transition-all hover:border-opacity-80"
              style={{
                background: wm.completed ? 'var(--accent-dim)' : 'var(--bg-card)',
                border: `1px solid ${wm.completed ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
              }}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-bold" style={{ color: 'var(--text-muted)' }}>Week {wm.week}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold" style={{ color: wm.completed ? 'var(--accent)' : 'var(--text-disabled)' }}>
                    {wm.completed ? '✓ Done' : 'Pending'}
                  </span>
                  <button
                    onClick={e => { e.stopPropagation(); toggleMonthMilestone(currentActiveMonth.id, idx, 0); }}
                    className="p-0.5 rounded"
                    style={{ color: 'var(--text-disabled)' }}
                    title="Toggle completion">
                    <CheckCircle2 size={12} />
                  </button>
                  <span className="p-0.5 rounded" style={{ color: 'var(--text-muted)' }} title="Edit milestone">
                    <Edit3 size={11} />
                  </span>
                </div>
              </div>
              <h4 className="font-medium leading-snug mb-2" style={{ fontSize: 12, color: 'var(--text-primary)' }}>{wm.title}</h4>
              <ul className="space-y-1">
                {wm.tasks.map((t, ti) => (
                  <li key={ti} className="flex items-start gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--accent)', marginTop: 2 }}>•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Plan My Week modal */}
      {planModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}>
          <div className="rounded-xl p-5 w-full max-w-md space-y-3" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[14px]" style={{ color: 'var(--text-primary)' }}>Plan My Week</h3>
              <button onClick={() => setPlanModalOpen(false)} className="btn btn-ghost p-1">✕</button>
            </div>
            <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>Write your weekly focus, goals, and intentions.</p>
            <textarea value={weeklyGoals} onChange={e => setWeeklyGoals(e.target.value)} rows={6}
              placeholder="This week I want to…"
              className="input resize-none" style={{ lineHeight: 1.6 }} />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setPlanModalOpen(false)} className="btn btn-ghost">Cancel</button>
              <button onClick={() => { localStorage.setItem('levelup_weekly_goals_v1', weeklyGoals); setPlanModalOpen(false); }}
                className="btn btn-primary">Save Goals</button>
            </div>
          </div>
        </div>
      )}

      {/* Task editor for manual daily tasks */}
      <TaskEditorModal
        task={editingTask}
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        onSave={updated => setDailyTasks(prev => prev.map(t => t.id === updated.id ? updated : t))}
        onDelete={id => { deleteDailyTask(id); setEditorOpen(false); }}
      />

      {/* Milestone edit modal */}
      {editingMilestone && (
        <MilestoneEditModal
          monthId={editingMilestone.monthId}
          weekIndex={editingMilestone.weekIndex}
          milestone={editingMilestone.milestone}
          onClose={() => setEditingMilestone(null)}
          onSave={updateMonthMilestone}
        />
      )}
    </div>
  );
};

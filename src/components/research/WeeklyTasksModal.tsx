import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  Edit3,
  Plus,
  Trash2,
  X,
  Check,
} from 'lucide-react';
import { getTodayDDMMYYYY, isValidDDMMYYYY } from './researchDateUtils';
import {
  TrackKey,
  WeeklyPlanItem,
  WeeklyTask,
  WeeklyTaskStatus,
} from './researchTypes';

interface WeeklyTasksModalProps {
  week: WeeklyPlanItem;
  allWeeks: WeeklyPlanItem[];
  onClose: () => void;
  onUpdateTask: (weekNumber: number, taskId: string, updates: Partial<WeeklyTask>) => void;
  onAddTask: (weekNumber: number, task: Omit<WeeklyTask, 'id'>) => void;
  onDeleteTask: (weekNumber: number, taskId: string) => void;
  onCarryTask: (fromWeek: number, toWeek: number, taskId: string) => void;
}

const TRACK_LABELS: Record<TrackKey, { label: string; color: string; bg: string }> = {
  papers: { label: 'Research', color: 'var(--violet)', bg: 'var(--violet-dim)' },
  learning: { label: 'Learning', color: 'var(--cyan)', bg: 'var(--cyan-dim)' },
  building: { label: 'Building', color: 'var(--teal)', bg: 'var(--teal-dim)' },
};

export const WeeklyTasksModal: React.FC<WeeklyTasksModalProps> = ({
  week,
  allWeeks,
  onClose,
  onUpdateTask,
  onAddTask,
  onDeleteTask,
  onCarryTask,
}) => {
  const todayStr = getTodayDDMMYYYY();

  const [newTitle, setNewTitle] = useState('');
  const [newTrack, setNewTrack] = useState<TrackKey>('papers');
  const [scheduleForToday, setScheduleForToday] = useState(true);

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTrack, setEditTrack] = useState<TrackKey>('papers');
  const [editSchedDate, setEditSchedDate] = useState('');

  const [carryTargetByTask, setCarryTargetByTask] = useState<Record<string, number>>({});

  const doneCount = week.tasks.filter(t => t.status === 'completed').length;
  const pct = week.tasks.length > 0 ? Math.round((doneCount / week.tasks.length) * 100) : 0;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(week.weekNumber, {
      track: newTrack,
      title: newTitle.trim(),
      status: 'pending',
      scheduledDate: scheduleForToday ? todayStr : undefined,
    });
    setNewTitle('');
  };

  const startEdit = (t: WeeklyTask) => {
    setEditingTaskId(t.id);
    setEditTitle(t.title);
    setEditTrack(t.track);
    setEditSchedDate(t.scheduledDate || '');
  };

  const saveEdit = (taskId: string) => {
    if (!editTitle.trim()) return;
    const cleanDate = editSchedDate.trim();
    onUpdateTask(week.weekNumber, taskId, {
      title: editTitle.trim(),
      track: editTrack,
      scheduledDate: cleanDate && isValidDDMMYYYY(cleanDate) ? cleanDate : undefined,
    });
    setEditingTaskId(null);
  };

  return (
    <div className="jarvis-modal-backdrop" onClick={onClose}>
      <div className="jarvis-modal p-5 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--cyan)' }}>
                Week {week.weekNumber} · Month {week.monthNumber}
              </span>
              <span className="font-mono text-[10px]" style={{ color: 'var(--ice)' }}>
                {week.startDate} – {week.endDate}
              </span>
            </div>
            <h3
              className="font-bold text-[16px] mt-0.5"
              style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Weekly Track Targets &amp; Tasks ({doneCount}/{week.tasks.length} · {pct}%)
            </h3>
          </div>
          <button onClick={onClose} className="btn btn-ghost p-1.5">
            <X size={16} />
          </button>
        </div>

        {/* 3 Track Targets Compact Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(167,139,250,0.28)' }}>
            <div className="font-mono text-[9px] uppercase mb-0.5" style={{ color: 'var(--violet)' }}>Track A · Research</div>
            <div className="text-[11px]" style={{ color: 'var(--text-primary)' }}>{week.researchTarget}</div>
          </div>
          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-accent)' }}>
            <div className="font-mono text-[9px] uppercase mb-0.5" style={{ color: 'var(--cyan)' }}>Track B · Learning</div>
            <div className="text-[11px]" style={{ color: 'var(--text-primary)' }}>{week.learningTarget}</div>
          </div>
          <div className="p-2.5 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-teal)' }}>
            <div className="font-mono text-[9px] uppercase mb-0.5" style={{ color: 'var(--teal)' }}>Track C · Building</div>
            <div className="text-[11px]" style={{ color: 'var(--text-primary)' }}>{week.buildingTarget}</div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1 mb-4">
          {week.tasks.length === 0 && (
            <div className="text-center py-6 text-[12px]" style={{ color: 'var(--text-muted)' }}>
              No tasks in Week {week.weekNumber} yet. Add one below.
            </div>
          )}

          {week.tasks.map(t => {
            const tr = TRACK_LABELS[t.track];
            const isEditing = editingTaskId === t.id;
            const defaultTargetWeek =
              carryTargetByTask[t.id] ?? Math.min(allWeeks.length, week.weekNumber + 1);

            return (
              <div
                key={t.id}
                className="p-2.5 rounded-lg space-y-2"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              >
                {isEditing ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <select
                        className="input w-28 py-1 text-[11px]"
                        value={editTrack}
                        onChange={e => setEditTrack(e.target.value as TrackKey)}
                      >
                        <option value="papers">Research</option>
                        <option value="learning">Learning</option>
                        <option value="building">Building</option>
                      </select>
                      <input
                        className="input flex-1 py-1 text-[12px]"
                        value={editTitle}
                        onChange={e => setEditTitle(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={11} style={{ color: 'var(--text-muted)' }} />
                        <input
                          className="input w-32 py-1 text-[11px] font-mono"
                          value={editSchedDate}
                          onChange={e => setEditSchedDate(e.target.value)}
                          placeholder="DD-MM-YYYY"
                        />
                        <button
                          type="button"
                          onClick={() => setEditSchedDate(todayStr)}
                          className="btn btn-secondary"
                          style={{ fontSize: 10, padding: '3px 8px' }}
                        >
                          Schedule Today ({todayStr})
                        </button>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => saveEdit(t.id)} className="btn btn-primary" style={{ fontSize: 11, padding: '4px 10px' }}>
                          <Check size={11} /> Save
                        </button>
                        <button type="button" onClick={() => setEditingTaskId(null)} className="btn btn-ghost" style={{ fontSize: 11, padding: '4px 8px' }}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateTask(week.weekNumber, t.id, {
                            status: t.status === 'completed' ? 'pending' : 'completed',
                          })
                        }
                        className="mt-0.5 shrink-0"
                        style={{ color: t.status === 'completed' ? 'var(--teal)' : 'var(--text-disabled)' }}
                      >
                        {t.status === 'completed' ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <span className="badge text-[9px]" style={{ background: tr.bg, color: tr.color }}>
                            {tr.label}
                          </span>
                          {t.scheduledDate && (
                            <span
                              className="font-mono text-[9px] px-1.5 py-0.5 rounded"
                              style={{
                                background: t.scheduledDate === todayStr ? 'var(--cyan-dim)' : 'var(--bg-card)',
                                color: t.scheduledDate === todayStr ? 'var(--cyan)' : 'var(--text-muted)',
                              }}
                            >
                              {t.scheduledDate === todayStr ? `Today (${t.scheduledDate})` : t.scheduledDate}
                            </span>
                          )}
                        </div>
                        <p
                          className="text-[12px] font-medium leading-snug"
                          style={{
                            color: t.status === 'completed' ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: t.status === 'completed' ? 'line-through' : 'none',
                          }}
                        >
                          {t.title}
                        </p>
                      </div>
                    </div>

                    {/* Inline Controls */}
                    <div className="flex items-center gap-1 shrink-0">
                      <select
                        className="input py-0.5 px-1.5 text-[10px] w-auto font-mono"
                        value={t.status}
                        onChange={e =>
                          onUpdateTask(week.weekNumber, t.id, { status: e.target.value as WeeklyTaskStatus })
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="carried-forward">Carried Forward</option>
                      </select>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateTask(week.weekNumber, t.id, {
                            scheduledDate: t.scheduledDate === todayStr ? undefined : todayStr,
                          })
                        }
                        className="btn btn-ghost p-1"
                        style={{ color: t.scheduledDate === todayStr ? 'var(--cyan)' : 'var(--text-muted)' }}
                        title={t.scheduledDate === todayStr ? 'Unpin from Daily Tracker Today' : 'Send to Daily Tracker Today'}
                      >
                        <Calendar size={12} />
                      </button>

                      <button type="button" onClick={() => startEdit(t)} className="btn btn-ghost p-1" title="Edit task">
                        <Edit3 size={12} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteTask(week.weekNumber, t.id)}
                        className="btn btn-ghost p-1"
                        style={{ color: 'var(--red)' }}
                        title="Delete task"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Carry unfinished task option */}
                {!isEditing && t.status !== 'completed' && allWeeks.length > 1 && (
                  <div className="flex items-center justify-end gap-1.5 pt-1" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>Carry unfinished to:</span>
                    <select
                      className="input py-0.5 text-[10px] w-24 font-mono"
                      value={defaultTargetWeek}
                      onChange={e =>
                        setCarryTargetByTask(prev => ({ ...prev, [t.id]: Number(e.target.value) }))
                      }
                    >
                      {allWeeks
                        .filter(w => w.weekNumber !== week.weekNumber)
                        .map(w => (
                          <option key={w.weekNumber} value={w.weekNumber}>
                            Week {w.weekNumber}
                          </option>
                        ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => onCarryTask(week.weekNumber, defaultTargetWeek, t.id)}
                      className="btn btn-secondary"
                      style={{ fontSize: 10, padding: '2px 8px' }}
                    >
                      Move <ArrowRight size={10} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Add New Task Form */}
        <form
          onSubmit={handleAdd}
          className="p-3 rounded-lg space-y-2"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-accent)' }}
        >
          <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--cyan)' }}>
            + Add Task to Week {week.weekNumber}
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              className="input w-28"
              value={newTrack}
              onChange={e => setNewTrack(e.target.value as TrackKey)}
            >
              <option value="papers">Research</option>
              <option value="learning">Learning</option>
              <option value="building">Building</option>
            </select>
            <input
              className="input flex-1"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder="Enter task title..."
            />
            <button type="submit" className="btn btn-primary" style={{ fontSize: 11 }}>
              <Plus size={12} /> Add
            </button>
          </div>
          <label className="flex items-center gap-2 text-[11px] cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={scheduleForToday}
              onChange={e => setScheduleForToday(e.target.checked)}
            />
            <span>Schedule for today ({todayStr}) — also appears in Daily Tracker &quot;Today&apos;s Tasks&quot;</span>
          </label>
        </form>
      </div>
    </div>
  );
};

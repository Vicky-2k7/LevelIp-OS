import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { DailyTask, SkillCategory } from '../../types/roadmap';
import { Badge } from '../common/Badge';
import { TaskEditorModal } from '../common/TaskEditorModal';
import {
  CheckSquare, Play, Pause, RotateCcw, Plus, Trash2,
  Flame, CheckCircle2, Clock, Edit3, Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

const S = {
  card: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12 } as React.CSSProperties,
  elevated: { background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 9 } as React.CSSProperties,
};

export const DailyTrackerView: React.FC = () => {
  const { dailyTasks, toggleDailyTask, addDailyTask, deleteDailyTask, setDailyTasks, streakDays, profile } = useRoadmap();

  const todayStr = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).toISOString().split('T')[0];
  const todayTasks = dailyTasks.filter(t => t.date === todayStr || t.date === profile.currentDate);

  // Pomodoro
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerActive, setTimerActive] = useState(false);
  const [timerMode, setTimerMode] = useState<'work' | 'break'>('work');

  // Task form
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<SkillCategory>('must-have');
  const [newMinutes, setNewMinutes] = useState(30);

  // Editor modal
  const [editingTask, setEditingTask] = useState<DailyTask | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  // Reflection
  const [reflection, setReflection] = useState(() => localStorage.getItem('levelup_daily_reflection') || '');
  const [reflectionSaved, setReflectionSaved] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds(s => s - 1), 1000);
    } else if (timerSeconds === 0) {
      setTimerActive(false);
      try { confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } }); } catch {}
    }
    return () => { if (interval) clearInterval(interval); };
  }, [timerActive, timerSeconds]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const timerPct = timerMode === 'work' ? ((25 * 60 - timerSeconds) / (25 * 60)) * 100 : ((5 * 60 - timerSeconds) / (5 * 60)) * 100;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addDailyTask({ date: todayStr, title: newTitle.trim(), category: newCategory, estimatedMinutes: newMinutes, completed: false, isExamTask: newCategory === 'academic' });
    setNewTitle(''); setShowForm(false);
  };

  const completedCount = todayTasks.filter(t => t.completed).length;
  const totalMins = todayTasks.reduce((a, t) => a + t.estimatedMinutes, 0);

  return (
    <div className="space-y-4 pb-8">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold" style={{ fontSize: 20, color: 'var(--text-primary)' }}>Daily Tracker</h2>
          <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {todayStr} · {completedCount}/{todayTasks.length} done · {totalMins}m planned
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-semibold"
            style={{ background: 'var(--warn-dim)', color: 'var(--warn)', border: '1px solid #F4B74030' }}>
            <Flame size={12} />
            <span className="tabnum">{streakDays}d</span>
          </div>
          <button onClick={() => setShowForm(s => !s)} className="btn btn-primary" style={{ fontSize: 12 }}>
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
              <div className="flex gap-2">
                <select value={newCategory} onChange={e => setNewCategory(e.target.value as SkillCategory)} className="select flex-1">
                  <option value="academic">Academic</option>
                  <option value="must-have">Must-Have Career</option>
                  <option value="useful">Useful</option>
                  <option value="optional">Optional</option>
                </select>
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

          {/* Tasks */}
          <div style={S.card} className="overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center gap-2">
                <CheckSquare size={14} style={{ color: 'var(--accent)' }} />
                <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Today's Tasks</span>
              </div>
              {/* Progress bar */}
              <div className="flex items-center gap-2">
                <div style={{ width: 80, height: 4, background: 'var(--bg-elevated)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${todayTasks.length ? (completedCount / todayTasks.length) * 100 : 0}%`, height: '100%', background: 'var(--accent)', borderRadius: 99, transition: 'width 0.3s' }} />
                </div>
                <span className="text-[10px] font-mono tabnum" style={{ color: 'var(--text-muted)' }}>{completedCount}/{todayTasks.length}</span>
              </div>
            </div>

            {todayTasks.length === 0 && (
              <div className="empty-state py-8">
                <Target size={28} />
                <p>No tasks for today yet</p>
                <button onClick={() => setShowForm(true)} className="btn btn-primary mt-2" style={{ fontSize: 12 }}>
                  <Plus size={12} /> Add first task
                </button>
              </div>
            )}

            <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {todayTasks.map(task => (
                <div key={task.id} className="flex items-start gap-3 px-4 py-3 group transition-colors hover:bg-[#141D2A]">
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleDailyTask(task.id)}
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
                    {task.notes && (
                      <p className="text-[11px] mt-0.5 line-clamp-1" style={{ color: 'var(--text-muted)' }}>{task.notes}</p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <Badge category={task.category}>{task.category}</Badge>
                      <span className="flex items-center gap-1 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        <Clock size={9} />{task.estimatedMinutes}m
                      </span>
                      {task.isExamTask && (
                        <span className="text-[9px] px-1 py-0.5 rounded font-bold uppercase" style={{ background: 'var(--warn-dim)', color: 'var(--warn)' }}>exam</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => { setEditingTask(task); setEditorOpen(true); }}
                      className="p-1 rounded transition-colors" style={{ color: 'var(--text-muted)' }}
                      title="Edit task">
                      <Edit3 size={13} />
                    </button>
                    <button onClick={() => deleteDailyTask(task.id)}
                      className="p-1 rounded transition-colors" style={{ color: 'var(--text-muted)' }}
                      title="Delete task">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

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

        {/* Right: Pomodoro timer */}
        <div className="space-y-4">
          <div style={S.card} className="p-4 space-y-4">
            <div className="flex items-center gap-2">
              <Clock size={14} style={{ color: 'var(--accent)' }} />
              <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Pomodoro Timer</span>
            </div>

            {/* Timer display */}
            <div className="text-center py-4">
              {/* Circular progress */}
              <div className="relative inline-flex items-center justify-center mb-3">
                <svg width="100" height="100" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="50" cy="50" r="44" fill="none" stroke="var(--bg-elevated)" strokeWidth="6" />
                  <circle cx="50" cy="50" r="44" fill="none"
                    stroke={timerMode === 'work' ? 'var(--accent)' : 'var(--warn)'}
                    strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 44}`}
                    strokeDashoffset={`${2 * Math.PI * 44 * (1 - timerPct / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="font-bold font-mono tabnum" style={{ fontSize: 22, color: 'var(--text-primary)' }}>{fmt(timerSeconds)}</div>
                  <div className="text-[10px] font-semibold uppercase" style={{ color: timerMode === 'work' ? 'var(--accent)' : 'var(--warn)' }}>
                    {timerMode}
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-2">
                <button onClick={() => setTimerActive(a => !a)}
                  className="btn btn-primary px-4"
                  style={{ fontSize: 12 }}>
                  {timerActive ? <><Pause size={13} />Pause</> : <><Play size={13} />Start</>}
                </button>
                <button onClick={() => { setTimerActive(false); setTimerMode('work'); setTimerSeconds(25 * 60); }}
                  className="btn btn-ghost p-2">
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            {/* Mode presets */}
            <div className="space-y-1">
              <div className="text-[10px] uppercase font-semibold tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>Presets</div>
              {[
                { label: 'Focus (25m)', mins: 25, mode: 'work' as const },
                { label: 'Short break (5m)', mins: 5, mode: 'break' as const },
                { label: 'Long break (15m)', mins: 15, mode: 'break' as const },
              ].map(p => (
                <button key={p.label} onClick={() => { setTimerActive(false); setTimerMode(p.mode); setTimerSeconds(p.mins * 60); }}
                  className="w-full text-left px-3 py-2 rounded text-[11px] font-medium transition-colors"
                  style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick stats */}
          <div style={S.card} className="p-4 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Today's Stats</div>
            {[
              { label: 'Completed', value: `${completedCount} tasks`, color: 'var(--accent)' },
              { label: 'Remaining', value: `${todayTasks.length - completedCount} tasks`, color: 'var(--warn)' },
              { label: 'Total planned', value: `${totalMins} mins`, color: 'var(--text-secondary)' },
              { label: 'Study streak', value: `${streakDays} days`, color: 'var(--warn)' },
            ].map(s => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
                <span className="text-[12px] font-semibold tabnum" style={{ color: s.color }}>{s.value}</span>
              </div>
            ))}
          </div>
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

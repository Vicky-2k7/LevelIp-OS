import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Habit } from '../../types/roadmap';
import { Flame, Target, CheckCircle2, Plus, Trash2, X, Calendar, Activity, TrendingUp } from 'lucide-react';

// ── Timezone helpers ────────────────────────────────────────────────────────────

const getTodayIST = (): string =>
  new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).toISOString().split('T')[0];

const getTodayLog = (habit: Habit) => habit.logs.find(l => l.date === getTodayIST());

const getLast14Days = (): string[] => {
  const dates: string[] = [];
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

const isTodayScheduled = (habit: Habit): boolean => {
  if (habit.frequency === 'daily') return true;
  const dayOfWeek = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay();
  return habit.targetDays?.includes(dayOfWeek) ?? true;
};

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CATEGORY_COLOR: Record<Habit['category'], { color: string; bg: string }> = {
  health:      { color: 'var(--red)',    bg: 'var(--red-dim)' },
  study:       { color: 'var(--blue)',   bg: 'var(--blue-dim)' },
  coding:      { color: 'var(--violet)', bg: 'var(--violet-dim)' },
  fitness:     { color: 'var(--amber)',  bg: 'var(--amber-dim)' },
  mindfulness: { color: 'var(--teal)',   bg: 'var(--teal-dim)' },
};

// ── Add Habit Form ──────────────────────────────────────────────────────────────

interface AddHabitFormProps {
  onClose: () => void;
  onAdd: (habit: Omit<Habit, 'id' | 'streak' | 'longestStreak' | 'totalCompletedDays' | 'logs'>) => void;
}

const AddHabitForm: React.FC<AddHabitFormProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('✅');
  const [category, setCategory] = useState<Habit['category']>('study');
  const [frequency, setFrequency] = useState<Habit['frequency']>('daily');
  const [targetDays, setTargetDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [targetValue, setTargetValue] = useState('');
  const [unit, setUnit] = useState('');

  const toggleDay = (day: number) =>
    setTargetDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      name: name.trim(),
      icon: icon || '✅',
      category,
      frequency,
      targetDays: frequency === 'custom' ? targetDays : undefined,
      targetValue: targetValue ? parseFloat(targetValue) : undefined,
      unit: unit.trim() || undefined,
      createdDate: getTodayIST(),
      isActive: true,
    });
    onClose();
  };

  const inputStyle: React.CSSProperties = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 6,
    padding: '7px 10px',
    fontSize: 13,
    width: '100%',
    outline: 'none',
  };

  return (
    <div className="rounded-lg p-5 mb-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold" style={{ color: 'var(--text-primary)', fontSize: 15 }}>Add New Habit</h3>
        <button onClick={onClose} className="p-1 rounded transition-opacity hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
          <X size={16} />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="flex gap-3">
          <div className="w-20">
            <label className="block text-[11px] font-semibold uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Icon</label>
            <input type="text" value={icon} onChange={e => setIcon(e.target.value)} maxLength={4} style={{ ...inputStyle, textAlign: 'center', fontSize: 20, padding: '5px' }} />
          </div>
          <div className="flex-1">
            <label className="block text-[11px] font-semibold uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Habit Name *</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Morning Workout" required style={inputStyle} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Category</label>
            <select value={category} onChange={e => setCategory(e.target.value as Habit['category'])} style={inputStyle}>
              <option value="health">Health</option>
              <option value="study">Study</option>
              <option value="coding">Coding</option>
              <option value="fitness">Fitness</option>
              <option value="mindfulness">Mindfulness</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Frequency</label>
            <select value={frequency} onChange={e => setFrequency(e.target.value as Habit['frequency'])} style={inputStyle}>
              <option value="daily">Daily</option>
              <option value="custom">Custom Days</option>
            </select>
          </div>
        </div>

        {frequency === 'custom' && (
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Scheduled Days</label>
            <div className="flex gap-1.5 flex-wrap">
              {DAY_LABELS.map((label, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleDay(idx)}
                  className="px-2.5 py-1 rounded text-xs font-semibold transition-all"
                  style={{
                    background: targetDays.includes(idx) ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                    color: targetDays.includes(idx) ? 'var(--accent)' : 'var(--text-muted)',
                    border: `1px solid ${targetDays.includes(idx) ? 'var(--border-accent)' : 'var(--border)'}`,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Target Value <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
            <input type="number" value={targetValue} onChange={e => setTargetValue(e.target.value)} placeholder="e.g. 100" min={0} style={inputStyle} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1" style={{ color: 'var(--text-muted)' }}>Unit <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span></label>
            <input type="text" value={unit} onChange={e => setUnit(e.target.value)} placeholder="grams, mins..." style={inputStyle} />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--text-muted)' }}>Cancel</button>
          <button type="submit" className="px-4 py-2 text-sm font-semibold rounded-lg transition-opacity hover:opacity-85" style={{ background: 'var(--accent)', color: '#fff' }}>
            Add Habit
          </button>
        </div>
      </form>
    </div>
  );
};

// ── HabitEditModal ───────────────────────────────────────────────────────────────

interface HabitEditModalProps {
  habit: Habit;
  onClose: () => void;
  onSave: (updates: Partial<Omit<Habit, 'id' | 'logs'>>) => void;
  onDelete: (id: string) => void;
}

const HabitEditModal: React.FC<HabitEditModalProps> = ({ habit, onClose, onSave, onDelete }) => {
  const [name, setName] = useState(habit.name);
  const [icon, setIcon] = useState(habit.icon);
  const [category, setCategory] = useState(habit.category);
  const [frequency, setFrequency] = useState(habit.frequency);
  const [targetDays, setTargetDays] = useState<number[]>(habit.targetDays ?? [1, 2, 3, 4, 5]);
  const [targetValue, setTargetValue] = useState(habit.targetValue ? String(habit.targetValue) : '');
  const [unit, setUnit] = useState(habit.unit ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const toggleDay = (d: number) =>
    setTargetDays(p => p.includes(d) ? p.filter(x => x !== d) : [...p, d]);

  const handleSave = () => {
    onSave({
      name: name.trim() || habit.name,
      icon: icon || habit.icon,
      category,
      frequency,
      targetDays: frequency === 'custom' ? targetDays : undefined,
      targetValue: targetValue ? parseFloat(targetValue) : undefined,
      unit: unit.trim() || undefined,
    });
    onClose();
  };

  const cat = CATEGORY_COLOR[habit.category];

  return (
    <div className="jarvis-modal-backdrop" onClick={onClose}>
      <div className="jarvis-modal w-full max-w-md p-5 space-y-4" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span style={{ fontSize: 28 }}>{habit.icon}</span>
            <div>
              <div className="font-bold text-[14px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                Edit Habit
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-semibold tabnum" style={{ color: 'var(--amber)' }}>🔥 {habit.streak}d streak</span>
                <span className="text-[10px]" style={{ color: 'var(--text-disabled)' }}>·</span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>🏆 {habit.longestStreak}d best</span>
                <span className="text-[10px]" style={{ color: 'var(--text-disabled)' }}>·</span>
                <span className="text-[10px]" style={{ color: 'var(--teal)' }}>✅ {habit.totalCompletedDays} total</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-ghost p-1"><X size={16} /></button>
        </div>

        {/* Category badge */}
        <div className="inline-flex px-2 py-0.5 rounded text-[10px] font-semibold capitalize" style={{ color: cat.color, background: cat.bg }}>
          {habit.category}
        </div>

        {/* Name + Icon */}
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-1">
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Icon</label>
            <input className="input text-center text-[20px] p-1" value={icon} onChange={e => setIcon(e.target.value)} maxLength={4} />
          </div>
          <div className="col-span-4">
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Habit Name</label>
            <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Habit name" />
          </div>
        </div>

        {/* Category + Frequency */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Category</label>
            <select className="input" value={category} onChange={e => setCategory(e.target.value as Habit['category'])}>
              <option value="health">Health</option>
              <option value="study">Study</option>
              <option value="coding">Coding</option>
              <option value="fitness">Fitness</option>
              <option value="mindfulness">Mindfulness</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Frequency</label>
            <select className="input" value={frequency} onChange={e => setFrequency(e.target.value as Habit['frequency'])}>
              <option value="daily">Daily</option>
              <option value="custom">Custom Days</option>
            </select>
          </div>
        </div>

        {/* Custom day selector */}
        {frequency === 'custom' && (
          <div>
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Scheduled Days</label>
            <div className="flex gap-1.5">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                <button key={i} type="button" onClick={() => toggleDay(i)}
                  className="flex-1 py-1 rounded text-[10px] font-semibold transition-all"
                  style={targetDays.includes(i)
                    ? { background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid var(--border-accent)' }
                    : { background: 'var(--bg-elevated)', color: 'var(--text-disabled)', border: '1px solid var(--border-subtle)' }
                  }>
                  {day}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Target + Unit */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Daily Target</label>
            <input className="input" type="number" min="0" value={targetValue} onChange={e => setTargetValue(e.target.value)} placeholder="e.g. 30" />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wide font-semibold mb-1" style={{ color: 'var(--text-muted)' }}>Unit</label>
            <input className="input" value={unit} onChange={e => setUnit(e.target.value)} placeholder="mins, problems…" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div>
            {!confirmDelete
              ? <button onClick={() => setConfirmDelete(true)} className="btn btn-danger" style={{ fontSize: 11 }}>
                  <Trash2 size={12} /> Delete
                </button>
              : <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--red)' }}>Delete permanently?</span>
                  <button onClick={() => { onDelete(habit.id); onClose(); }} className="btn btn-danger" style={{ fontSize: 11 }}>Yes</button>
                  <button onClick={() => setConfirmDelete(false)} className="btn btn-ghost" style={{ fontSize: 11 }}>No</button>
                </div>
            }
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="btn btn-secondary" style={{ fontSize: 11 }}>Cancel</button>
            <button onClick={handleSave} className="btn btn-primary" style={{ fontSize: 11 }}>Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};



const HeatmapRow: React.FC<{ habit: Habit }> = ({ habit }) => {
  const days = getLast14Days();
  return (
    <div className="flex gap-1">
      {days.map(date => {
        const done = habit.logs.find(l => l.date === date)?.completed;
        return (
          <div
            key={date}
            title={date}
            className="w-4 h-4 rounded-sm flex-shrink-0"
            style={{ background: done ? 'var(--accent)' : 'var(--bg-elevated)' }}
          />
        );
      })}
    </div>
  );
};

// ── Habit Card ──────────────────────────────────────────────────────────────────

const HabitCard: React.FC<{ habit: Habit; onDelete: (id: string) => void; onEdit: (h: Habit) => void }> = ({ habit, onDelete, onEdit }) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const cat = CATEGORY_COLOR[habit.category];

  return (
    <div
      className="rounded-lg p-4 flex flex-col gap-3 transition-all cursor-pointer"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      onClick={() => onEdit(habit)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-2xl leading-none">{habit.icon}</span>
          <div className="min-w-0">
            <p className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{habit.name}</p>
            <span
              className="inline-flex mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize"
              style={{ color: cat.color, background: cat.bg }}
            >
              {habit.category}
            </span>
          </div>
        </div>

        {confirmDelete ? (
          <div className="flex items-center gap-1 shrink-0" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => onDelete(habit.id)}
              className="px-2 py-1 rounded text-[11px] font-semibold transition-opacity hover:opacity-80"
              style={{ background: 'rgba(239,68,68,0.15)', color: 'var(--error)', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              Delete
            </button>
            <button onClick={() => setConfirmDelete(false)} className="p-1 rounded transition-opacity hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
              <X size={13} />
            </button>
          </div>
        ) : (
          <button onClick={e => { e.stopPropagation(); setConfirmDelete(true); }} className="p-1.5 rounded transition-opacity hover:opacity-70 shrink-0" style={{ color: 'var(--text-muted)' }}>
            <Trash2 size={13} />
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { value: habit.streak, label: 'Streak', icon: <Flame size={12} style={{ color: 'var(--warn)' }} />, color: 'var(--warn)' },
          { value: habit.longestStreak, label: 'Best', color: 'var(--accent)' },
          { value: habit.totalCompletedDays, label: 'Total', color: 'var(--text-primary)' },
        ].map((s, i) => (
          <div key={i} className="rounded p-2" style={{ background: 'var(--bg-elevated)' }}>
            <div className="flex items-center justify-center gap-1 font-bold" style={{ color: s.color, fontSize: 16 }}>
              {s.icon}{s.value}
            </div>
            <p className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Target info */}
      {(habit.targetValue || habit.frequency === 'custom') && (
        <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
          <Target size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          {habit.targetValue ? (
            <span>{habit.targetValue} {habit.unit ?? ''} / day</span>
          ) : (
            <span>{habit.targetDays?.map(d => DAY_LABELS[d]).join(', ') ?? 'Custom schedule'}</span>
          )}
        </div>
      )}

      {/* Heatmap */}
      <div>
        <p className="text-[10px] font-medium mb-1.5" style={{ color: 'var(--text-muted)' }}>Last 14 days</p>
        <HeatmapRow habit={habit} />
      </div>
    </div>
  );
};

// ── Check-In Row ────────────────────────────────────────────────────────────────

interface CheckInRowProps {
  habit: Habit;
  today: string;
  onLog: (habitId: string, date: string, completed: boolean, value?: number) => void;
}

const CheckInRow: React.FC<CheckInRowProps> = ({ habit, today, onLog }) => {
  const todayLog = getTodayLog(habit);
  const scheduled = isTodayScheduled(habit);
  const [inputValue, setInputValue] = useState<string>(todayLog?.value != null ? String(todayLog.value) : '');
  const isChecked = todayLog?.completed ?? false;

  const handleToggle = () => {
    if (!scheduled) return;
    onLog(habit.id, today, !isChecked, inputValue ? parseFloat(inputValue) : undefined);
  };

  const handleValueBlur = () => {
    if (inputValue && isChecked) onLog(habit.id, today, true, parseFloat(inputValue));
  };

  return (
    <div
      className="flex items-center gap-3 py-2.5 px-3.5 rounded-lg transition-all"
      style={{
        background: isChecked ? 'var(--accent-dim)' : 'var(--bg-elevated)',
        border: `1px solid ${isChecked ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
      }}
    >
      <button
        onClick={handleToggle}
        disabled={!scheduled}
        className="w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        style={{
          background: isChecked ? 'var(--accent)' : 'transparent',
          borderColor: isChecked ? 'var(--accent)' : scheduled ? 'var(--border)' : 'var(--border-subtle)',
          color: isChecked ? '#fff' : 'transparent',
        }}
      >
        <CheckCircle2 size={14} />
      </button>

      <span className="text-lg leading-none">{habit.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: isChecked ? 'var(--accent)' : 'var(--text-primary)' }}>
          {habit.name}
        </p>
        {!scheduled && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)' }}>
            Rest Day
          </span>
        )}
      </div>

      {habit.targetValue && scheduled && (
        <div className="flex items-center gap-1.5 shrink-0">
          <input
            type="number"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onBlur={handleValueBlur}
            placeholder="0"
            min={0}
            className="w-16 text-center text-sm rounded-lg"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              padding: '3px 6px',
              outline: 'none',
            }}
          />
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{habit.unit}</span>
        </div>
      )}

      <div className="flex items-center gap-1 shrink-0">
        <Flame size={12} style={{ color: 'var(--warn)' }} />
        <span className="text-xs font-bold" style={{ color: 'var(--warn)' }}>{habit.streak}d</span>
      </div>

      {habit.frequency === 'custom' && scheduled && !isChecked && (
        <button
          onClick={() => onLog(habit.id, today, false)}
          className="text-[10px] px-2 py-1 rounded transition-opacity hover:opacity-70 shrink-0"
          style={{ color: 'var(--text-muted)', border: '1px solid var(--border)' }}
        >
          Not today
        </button>
      )}
    </div>
  );
};

// ── Main View ───────────────────────────────────────────────────────────────────

export const HabitsView: React.FC = () => {
  const { habits, logHabit, addHabit, deleteHabit, updateHabit } = useRoadmap();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const today = getTodayIST();
  const todayFormatted = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }))
    .toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const activeHabits = habits.filter(h => h.isActive);
  const totalActiveDays = activeHabits.reduce((sum, h) => sum + h.totalCompletedDays, 0);
  const completedToday = activeHabits.filter(h => getTodayLog(h)?.completed).length;

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-1.5 rounded-lg" style={{ background: 'var(--accent-dim)', border: '1px solid var(--border-accent)' }}>
              <Activity size={15} style={{ color: 'var(--accent)' }} />
            </div>
            <h1 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 22 }}>Habits &amp; Streaks</h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 36 }}>
            Build discipline through consistent daily habits and streaks.
          </p>
        </div>

        <div className="flex items-center gap-2 ml-9 sm:ml-0">
          {[
            { value: activeHabits.length, label: 'Active', color: 'var(--accent)' },
            { value: totalActiveDays, label: 'Total Days', color: 'var(--warn)' },
            { value: `${completedToday}/${activeHabits.length}`, label: 'Done Today', color: 'var(--text-primary)' },
          ].map((s, i) => (
            <div key={i} className="rounded-lg px-3.5 py-2.5 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
              <p className="font-bold tabnum" style={{ color: s.color, fontSize: 18 }}>{s.value}</p>
              <p className="text-[10px] font-medium uppercase" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Add Habit Form */}
      {showAddForm && (
        <AddHabitForm
          onClose={() => setShowAddForm(false)}
          onAdd={habit => { addHabit(habit); setShowAddForm(false); }}
        />
      )}

      {/* Today's Check-in */}
      <div className="rounded-lg p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <Calendar size={14} style={{ color: 'var(--accent)' }} />
              <h2 className="font-semibold" style={{ color: 'var(--text-primary)', fontSize: 14 }}>Today's Check-in</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 11 }}>{todayFormatted}</p>
          </div>
          {activeHabits.length > 0 && (
            <div className="text-right">
              <p className="font-bold" style={{ color: 'var(--accent)', fontSize: 14 }}>{completedToday} / {activeHabits.length}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: 10 }}>completed</p>
            </div>
          )}
        </div>

        {activeHabits.length === 0 ? (
          <div className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
            <CheckCircle2 size={32} className="mx-auto mb-2 opacity-20" />
            <p className="font-medium">No habits yet.</p>
            <p className="text-sm mt-1">Add your first habit below to start tracking.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {activeHabits.map(habit => (
              <CheckInRow key={habit.id} habit={habit} today={today} onLog={logHabit} />
            ))}
          </div>
        )}

        {activeHabits.length > 0 && (
          <div className="mt-4 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(completedToday / activeHabits.length) * 100}%`, background: 'var(--accent)' }}
            />
          </div>
        )}
      </div>

      {/* All Habits Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp size={14} style={{ color: 'var(--text-muted)' }} />
            <h2 className="font-semibold" style={{ color: 'var(--text-secondary)', fontSize: 14 }}>All Habits</h2>
          </div>
          <button
            onClick={() => setShowAddForm(p => !p)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
          >
            <Plus size={14} />
            Add Habit
          </button>
        </div>

        {activeHabits.length === 0 ? (
          <div className="text-center py-14 rounded-lg" style={{ border: '2px dashed var(--border)', color: 'var(--text-muted)' }}>
            <Activity size={32} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>No habits tracked yet</p>
            <p className="text-sm mt-1">Click "Add Habit" to create your first one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {activeHabits.map(habit => (
              <HabitCard key={habit.id} habit={habit} onDelete={deleteHabit} onEdit={setEditingHabit} />
            ))}
          </div>
        )}
      </div>

      {/* Habit Edit Modal */}
      {editingHabit && (
        <HabitEditModal
          habit={editingHabit}
          onClose={() => setEditingHabit(null)}
          onSave={(updates) => updateHabit(editingHabit.id, updates)}
          onDelete={deleteHabit}
        />
      )}
    </div>
  );
};

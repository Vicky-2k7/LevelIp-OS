import React, { useState, useEffect } from 'react';
import { DailyTask, TaskStatus, SkillCategory } from '../../types/roadmap';
import { X, Trash2, Save, Plus, Check } from 'lucide-react';

interface TaskEditorModalProps {
  task: DailyTask | null;
  open: boolean;
  onClose: () => void;
  onSave: (task: DailyTask) => void;
  onDelete?: (id: string) => void;
}

const STATUS_OPTIONS: { value: TaskStatus; label: string; color: string }[] = [
  { value: 'upcoming',    label: 'Upcoming',    color: 'var(--text-muted)' },
  { value: 'pending',     label: 'Pending',     color: '#f59e0b' },
  { value: 'ongoing',     label: 'Ongoing',     color: 'var(--info)' },
  { value: 'completed',   label: 'Completed',   color: 'var(--accent)' },
  { value: 'postponed',   label: 'Postponed',   color: '#f97316' },
  { value: 'interrupted', label: 'Interrupted', color: 'var(--error)' },
  { value: 'blocked',     label: 'Blocked',     color: '#dc2626' },
  { value: 'cancelled',   label: 'Cancelled',   color: '#475569' },
  { value: 'skipped',     label: 'Skipped',     color: '#64748b' },
];

const CATEGORY_OPTIONS: { value: SkillCategory; label: string }[] = [
  { value: 'academic',   label: 'Academic' },
  { value: 'must-have',  label: 'Must-Have Career' },
  { value: 'useful',     label: 'Useful' },
  { value: 'optional',   label: 'Optional' },
];

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '8px 12px',
  fontSize: 13,
  color: 'var(--text-primary)',
  outline: 'none',
};

export const TaskEditorModal: React.FC<TaskEditorModalProps> = ({
  task,
  open,
  onClose,
  onSave,
  onDelete,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'subtasks' | 'recovery'>('overview');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SkillCategory>('must-have');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState('');
  const [estimatedMinutes, setEstimatedMinutes] = useState(30);
  const [actualMinutes, setActualMinutes] = useState<number | undefined>(undefined);
  const [subtasks, setSubtasks] = useState<{ id: string; title: string; completed: boolean }[]>([]);
  const [newSubtask, setNewSubtask] = useState('');
  const [postponeReason, setPostponeReason] = useState('');
  const [interruptionNote, setInterruptionNote] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setCategory(task.category);
      setStatus(task.status || (task.completed ? 'completed' : 'pending'));
      setPriority(task.priority || 'medium');
      setNotes(task.notes || '');
      setDate(task.date);
      setEstimatedMinutes(task.estimatedMinutes);
      setActualMinutes(task.actualMinutes);
      setSubtasks(task.subtasks || []);
      setPostponeReason(task.postponeReason || '');
      setInterruptionNote(task.interruptionNote || '');
      setActiveTab('overview');
      setShowDeleteConfirm(false);
    }
  }, [task]);

  if (!open || !task) return null;

  const handleSave = () => {
    const saved: DailyTask = {
      ...task,
      title: title.trim() || task.title,
      category,
      status,
      priority,
      notes: notes.trim() || undefined,
      date,
      estimatedMinutes,
      actualMinutes,
      subtasks,
      postponeReason: postponeReason.trim() || undefined,
      interruptionNote: interruptionNote.trim() || undefined,
      completed: status === 'completed',
      isExamTask: category === 'academic',
    };
    onSave(saved);
    onClose();
  };

  const handleAddSubtask = () => {
    if (!newSubtask.trim()) return;
    setSubtasks(prev => [...prev, { id: `st-${Date.now()}`, title: newSubtask.trim(), completed: false }]);
    setNewSubtask('');
  };

  const statusColor = STATUS_OPTIONS.find(s => s.value === status)?.color || 'var(--text-muted)';

  const TABS: { key: typeof activeTab; label: string }[] = [
    { key: 'overview',  label: 'Overview' },
    { key: 'schedule',  label: 'Schedule' },
    { key: 'subtasks',  label: 'Subtasks' },
    { key: 'recovery',  label: 'Recovery' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-end"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 backdrop-blur-sm" style={{ background: 'rgba(0,0,0,0.6)' }} onClick={onClose} />

      {/* Drawer */}
      <div
        className="relative z-10 w-full max-w-lg flex flex-col h-full shadow-2xl overflow-hidden"
        style={{ background: 'var(--bg-card)', borderLeft: '1px solid var(--border)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg-elevated)' }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-mono font-bold uppercase px-2 py-1 rounded"
              style={{ color: statusColor, background: 'var(--bg-app)' }}
            >
              {status}
            </span>
            <span
              className="text-xs font-mono"
              style={{
                color: priority === 'high' ? 'var(--error)' : priority === 'medium' ? 'var(--warn)' : 'var(--text-muted)',
              }}
            >
              {priority} priority
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onDelete && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: 'var(--error)' }}
                title="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors"
              style={{ background: 'var(--accent)', color: '#fff', fontSize: 13, fontWeight: 600 }}
            >
              <Save className="w-3.5 h-3.5" /> Save
            </button>
            <button onClick={onClose} className="p-1.5 rounded-lg transition-colors" style={{ color: 'var(--text-muted)' }}>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Delete confirm */}
        {showDeleteConfirm && onDelete && (
          <div
            className="mx-6 mt-4 p-4 rounded-xl"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}
          >
            <p style={{ color: '#fca5a5', fontSize: 13 }} className="mb-3">
              Delete this task permanently? This cannot be undone.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => { onDelete(task.id); onClose(); }}
                className="px-3 py-1.5 rounded-lg transition-colors"
                style={{ background: 'var(--error)', color: '#fff', fontSize: 12, fontWeight: 600 }}
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-3 py-1.5 rounded-lg transition-colors"
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Title */}
        <div className="px-6 pt-5 pb-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <textarea
            value={title}
            onChange={e => setTitle(e.target.value)}
            rows={2}
            placeholder="Task title…"
            className="w-full outline-none resize-none leading-snug"
            style={{
              color: 'var(--text-primary)',
              fontSize: 17,
              fontWeight: 600,
              background: 'transparent',
              border: 'none',
            }}
          />
        </div>

        {/* Tabs */}
        <div
          className="flex px-6"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="px-3 py-2.5 text-xs font-semibold border-b-2 transition-colors -mb-px"
              style={
                activeTab === tab.key
                  ? { borderColor: 'var(--accent)', color: 'var(--accent)' }
                  : { borderColor: 'transparent', color: 'var(--text-muted)' }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">

          {/* Overview tab */}
          {activeTab === 'overview' && (
            <>
              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Status
                </label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as TaskStatus)}
                  style={inputStyle}
                  className="rounded-lg"
                >
                  {STATUS_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Priority
                </label>
                <div className="flex gap-2">
                  {(['high', 'medium', 'low'] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className="flex-1 py-2 rounded-lg capitalize transition-colors"
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        background:
                          priority === p
                            ? p === 'high' ? 'var(--error)' : p === 'medium' ? 'var(--warn)' : 'var(--bg-elevated)'
                            : 'var(--bg-elevated)',
                        color:
                          priority === p
                            ? p === 'low' ? 'var(--text-secondary)' : '#fff'
                            : 'var(--text-muted)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Category
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as SkillCategory)}
                  style={inputStyle}
                  className="rounded-lg"
                >
                  {CATEGORY_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Notes
                </label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={4}
                  placeholder="Add notes about this task…"
                  style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                  className="rounded-lg"
                />
              </div>
            </>
          )}

          {/* Schedule tab */}
          {activeTab === 'schedule' && (
            <>
              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  style={inputStyle}
                  className="rounded-lg"
                />
              </div>
              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Estimated Time (minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={480}
                  value={estimatedMinutes}
                  onChange={e => setEstimatedMinutes(Number(e.target.value))}
                  style={inputStyle}
                  className="rounded-lg"
                />
              </div>
              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Actual Time Spent (minutes)
                </label>
                <input
                  type="number"
                  min={0}
                  max={600}
                  value={actualMinutes ?? ''}
                  onChange={e => setActualMinutes(e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="Leave blank if not done yet"
                  style={inputStyle}
                  className="rounded-lg"
                />
              </div>
            </>
          )}

          {/* Subtasks tab */}
          {activeTab === 'subtasks' && (
            <>
              <div className="space-y-2">
                {subtasks.map(st => (
                  <div
                    key={st.id}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                  >
                    <button
                      onClick={() => setSubtasks(prev => prev.map(s => s.id === st.id ? { ...s, completed: !s.completed } : s))}
                      className="rounded flex items-center justify-center shrink-0 transition-colors"
                      style={{
                        width: 20,
                        height: 20,
                        border: st.completed ? '1px solid var(--accent)' : '1px solid var(--border)',
                        background: st.completed ? 'var(--accent)' : 'transparent',
                      }}
                    >
                      {st.completed && <Check className="w-3 h-3" style={{ color: '#fff' }} />}
                    </button>
                    <span
                      className="flex-1"
                      style={{
                        fontSize: 13,
                        color: st.completed ? 'var(--text-muted)' : 'var(--text-secondary)',
                        textDecoration: st.completed ? 'line-through' : 'none',
                      }}
                    >
                      {st.title}
                    </span>
                    <button
                      onClick={() => setSubtasks(prev => prev.filter(s => s.id !== st.id))}
                      className="p-1 transition-colors"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newSubtask}
                  onChange={e => setNewSubtask(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddSubtask()}
                  placeholder="Add a subtask…"
                  style={{ ...inputStyle, flex: 1 }}
                  className="rounded-lg"
                />
                <button
                  onClick={handleAddSubtask}
                  className="px-3 py-2 rounded-lg transition-colors"
                  style={{ background: 'var(--accent)', color: '#fff' }}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </>
          )}

          {/* Recovery tab */}
          {activeTab === 'recovery' && (
            <>
              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Postpone Reason
                </label>
                <p style={{ color: 'var(--text-muted)', fontSize: 12 }} className="mb-2">
                  Why was this task postponed?
                </p>
                <textarea
                  value={postponeReason}
                  onChange={e => setPostponeReason(e.target.value)}
                  rows={4}
                  placeholder="e.g., College assignment had higher priority…"
                  style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                  className="rounded-lg"
                />
              </div>
              <div>
                <label className="block uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                  Interruption Note
                </label>
                <p style={{ color: 'var(--text-muted)', fontSize: 12 }} className="mb-2">
                  Where did you stop? How to resume?
                </p>
                <textarea
                  value={interruptionNote}
                  onChange={e => setInterruptionNote(e.target.value)}
                  rows={4}
                  placeholder="e.g., Stopped at the binary tree section, need to review LCA…"
                  style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                  className="rounded-lg"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Plus, Trash2, X, CheckCheck } from 'lucide-react';

export interface MilestoneEditModalProps {
  monthId: string;
  weekIndex: number;
  milestone: { week: number; title: string; completed: boolean; tasks: string[] };
  onClose: () => void;
  onSave: (
    monthId: string,
    weekIndex: number,
    updates: Partial<{ title: string; completed: boolean; tasks: string[] }>
  ) => void;
}

export const MilestoneEditModal: React.FC<MilestoneEditModalProps> = ({
  monthId,
  weekIndex,
  milestone,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(milestone.title);
  const [completed, setCompleted] = useState(milestone.completed);
  const [taskItems, setTaskItems] = useState<string[]>([...milestone.tasks]);
  const [newTaskText, setNewTaskText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSave = () => {
    onSave(monthId, weekIndex, {
      title: title.trim() || milestone.title,
      completed,
      tasks: taskItems,
    });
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
    setTaskItems(prev => prev.map((t, i) => (i === idx ? val : t)));
  };

  return (
    <div className="jarvis-modal-backdrop" onClick={onClose}>
      <div
        className="jarvis-modal p-5"
        style={{ maxWidth: 520, width: '95vw' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div
              className="text-[10px] font-mono uppercase tracking-widest mb-0.5"
              style={{ color: 'var(--amber)' }}
            >
              Week {milestone.week} Milestone
            </div>
            <h3
              className="font-bold text-[16px]"
              style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Edit Milestone
            </h3>
          </div>
          <button
            onClick={onClose}
            className="btn btn-ghost p-1.5"
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label
              className="text-[11px] font-semibold uppercase tracking-wide block mb-1.5"
              style={{ color: 'var(--text-muted)' }}
            >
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
              <span className="text-[12px] font-semibold">
                {completed ? 'Completed' : 'Mark Complete'}
              </span>
            </button>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {completed ? 'This milestone is marked done.' : 'Click to mark this milestone done.'}
            </span>
          </div>

          {/* Sub-tasks */}
          <div>
            <label
              className="text-[11px] font-semibold uppercase tracking-wide block mb-2"
              style={{ color: 'var(--text-muted)' }}
            >
              Sub-tasks ({taskItems.length})
            </label>
            <div className="space-y-1.5 mb-2 max-h-48 overflow-y-auto pr-1">
              {taskItems.map((t, i) => (
                <div key={i} className="flex items-center gap-2 group">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: 'var(--amber)' }}
                  />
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
                <div
                  className="text-[11px] py-2 text-center"
                  style={{ color: 'var(--text-disabled)' }}
                >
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
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAddTask();
                }}
                placeholder="Add sub-task… (Enter)"
              />
              <button
                onClick={handleAddTask}
                className="btn btn-secondary"
                style={{ padding: '5px 10px', fontSize: 11 }}
              >
                <Plus size={12} /> Add
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div
            className="flex items-center justify-between pt-2"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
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
                <span className="text-[11px]" style={{ color: 'var(--red)' }}>
                  Clear all sub-tasks?
                </span>
                <button
                  onClick={() => {
                    setTaskItems([]);
                    setConfirmDelete(false);
                  }}
                  className="btn btn-danger text-[11px]"
                >
                  Yes
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="btn btn-ghost text-[11px]"
                >
                  No
                </button>
              </div>
            )}
            <div className="flex gap-2">
              <button onClick={onClose} className="btn btn-ghost">
                Cancel
              </button>
              <button onClick={handleSave} className="btn btn-primary">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

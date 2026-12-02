import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { CalendarEvent } from '../../types/roadmap';
import { Clock, X, Trash2 } from 'lucide-react';
import { Badge } from '../common/Badge';

// ─── Inline Event Edit Modal ──────────────────────────────────────────────────
interface EventEditModalProps {
  event: CalendarEvent;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Omit<CalendarEvent, 'id'>>) => void;
  onDelete: (id: string) => void;
}

const categoryForType = (type: CalendarEvent['type']): CalendarEvent['category'] => {
  if (type === 'exam') return 'academic';
  if (type === 'career-milestone') return 'must-have';
  if (type === 'project-deadline') return 'useful';
  return 'optional';
};

const EventEditModal: React.FC<EventEditModalProps> = ({ event, onClose, onSave, onDelete }) => {
  const [title, setTitle] = useState(event.title);
  const [date, setDate] = useState(event.date);
  const [type, setType] = useState<CalendarEvent['type']>(event.type);
  const [description, setDescription] = useState(event.description ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    onSave(event.id, {
      title: title.trim(),
      date,
      type,
      category: categoryForType(type),
      description: description.trim() || undefined,
    });
    onClose();
  };

  return (
    <div className="jarvis-modal-backdrop" onClick={onClose}>
      <div className="jarvis-modal w-full max-w-md p-5 space-y-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: 'var(--warn)' }}>
              Edit Event
            </div>
            <h3 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 16, fontFamily: "'Space Grotesk', sans-serif" }}>
              {event.title}
            </h3>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={16} /></button>
        </div>

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Event Title
            </label>
            <input className="input" type="text" required value={title} onChange={e => setTitle(e.target.value)} autoFocus />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Date</label>
              <input className="input" type="date" required value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Type</label>
              <select className="input" value={type} onChange={e => setType(e.target.value as CalendarEvent['type'])}>
                <option value="exam">Exam</option>
                <option value="career-milestone">Career Milestone</option>
                <option value="project-deadline">Project Target</option>
                <option value="research">Research</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Description</label>
            <textarea
              className="input" rows={3}
              placeholder="Optional details..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="pt-1 flex items-center justify-between gap-2">
            {confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold" style={{ color: 'var(--red)' }}>Delete this event?</span>
                <button type="button" onClick={() => { onDelete(event.id); onClose(); }}
                  className="btn btn-danger text-[11px]">Yes</button>
                <button type="button" onClick={() => setConfirmDelete(false)} className="btn btn-ghost text-[11px]">No</button>
              </div>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)}
                className="btn btn-ghost text-[12px]" style={{ color: 'var(--red)' }}>
                <Trash2 size={13} /> Delete
              </button>
            )}
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
              <button type="submit" className="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const UpcomingDeadlines: React.FC = () => {
  const { calendarEvents, profile, setCurrentView, updateCalendarEvent, deleteCalendarEvent } = useRoadmap();
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  today.setHours(0, 0, 0, 0);

  const upcoming = [...calendarEvents]
    .filter(e => {
      if (e.type === 'research') return false;
      return new Date(e.date + 'T00:00:00') >= today;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const placementDateMs = new Date(profile.placementSeasonStart).getTime();
  const daysToPlacement = Math.max(0, Math.ceil((placementDateMs - today.getTime()) / 86400000));

  return (
    <div className="jarvis-card p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={15} style={{ color: 'var(--warn)' }} />
          <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>
            Upcoming Deadlines
          </span>
        </div>
        <button
          onClick={() => setCurrentView('calendar')}
          className="text-[11px] font-medium"
          style={{ color: 'var(--accent)' }}
        >
          Calendar →
        </button>
      </div>

      {/* Placement countdown */}
      <div
        className="flex items-center justify-between rounded p-2.5"
        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
      >
        <div>
          <div className="text-[11px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            3rd-Year Placement Season
          </div>
          <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            Target: {profile.placementSeasonStart}
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold font-mono tabnum text-[22px] leading-tight" style={{ color: 'var(--accent)' }}>
            {daysToPlacement}
          </div>
          <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>days left</div>
        </div>
      </div>

      {/* Events */}
      <div className="space-y-1.5">
        {upcoming.length === 0 && (
          <p className="text-[12px] text-center py-4" style={{ color: 'var(--text-muted)' }}>
            No upcoming events
          </p>
        )}
        {upcoming.map(evt => {
          const evtDate = new Date(evt.date + 'T00:00:00');
          const daysAway = Math.ceil((evtDate.getTime() - today.getTime()) / 86400000);
          const isExam = evt.type === 'exam';
          const isOverdue = daysAway < 0;
          const isUrgent = daysAway <= 7;

          const itemBg = isOverdue ? 'var(--red-dim)' : isExam ? 'var(--warn-dim)' : 'var(--bg-elevated)';
          const itemBorder = isOverdue ? 'var(--red)' : isExam ? 'var(--warn)' : 'var(--border-subtle)';
          const dateColor = isOverdue ? 'var(--red)' : isExam ? 'var(--warn)' : 'var(--text-primary)';
          const labelColor = isOverdue ? 'var(--red)' : isExam ? 'var(--warn)' : 'var(--text-muted)';

          return (
            <div
              key={evt.id}
              onClick={() => setEditingEvent(evt)}
              className="jarvis-card flex items-center gap-3 p-2 cursor-pointer transition-opacity hover:opacity-80"
              style={{
                background: itemBg,
                border: `1px solid ${itemBorder}30`,
              }}
              title="Click to edit"
            >
              {/* Date block */}
              <div
                className="text-center rounded px-1.5 py-1 flex-shrink-0"
                style={{
                  background: isOverdue ? 'var(--red-dim)' : isExam ? '#F4B74020' : 'var(--bg-card)',
                  border: `1px solid ${itemBorder}30`,
                  minWidth: 40,
                }}
              >
                <div className="text-[9px] uppercase font-bold tracking-wide" style={{ color: labelColor }}>
                  {evtDate.toLocaleString('default', { month: 'short' })}
                </div>
                <div className="font-bold text-[14px] leading-tight tabnum" style={{ color: dateColor }}>
                  {evtDate.getDate()}
                </div>
              </div>

              {/* Title + desc */}
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-semibold truncate" style={{ color: isOverdue ? 'var(--red)' : 'var(--text-primary)' }}>
                  {evt.title}
                </div>
                <div className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {isOverdue ? (
                    <span style={{ color: 'var(--red)' }}>Overdue</span>
                  ) : isUrgent ? (
                    <span style={{ color: isExam ? 'var(--warn)' : 'var(--accent)' }}>
                      {daysAway === 0 ? 'Today' : daysAway === 1 ? 'Tomorrow' : `In ${daysAway} days`}
                    </span>
                  ) : (
                    evt.description?.slice(0, 50) || `In ${daysAway} days`
                  )}
                </div>
              </div>

              <Badge category={evt.type === 'exam' ? 'academic' : evt.category}>
                {evt.type.replace('-', ' ')}
              </Badge>
            </div>
          );
        })}
      </div>

      {/* Inline event edit modal */}
      {editingEvent && (
        <EventEditModal
          event={editingEvent}
          onClose={() => setEditingEvent(null)}
          onSave={(id, updates) => updateCalendarEvent(id, updates)}
          onDelete={id => { deleteCalendarEvent(id); setEditingEvent(null); }}
        />
      )}
    </div>
  );
};

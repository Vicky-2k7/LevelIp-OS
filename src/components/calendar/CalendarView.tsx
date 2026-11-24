import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { CalendarEvent } from '../../types/roadmap';
import { Badge } from '../common/Badge';
import { downloadIcsCalendar, createGoogleCalendarUrl } from '../../utils/calendarExport';
import {
  Calendar as CalendarIcon,
  Download,
  Plus,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  Trash2,
  Save,
} from 'lucide-react';

// ── Helpers ───────────────────────────────────────────────────────────────────

function evtStyle(type: CalendarEvent['type']): React.CSSProperties {
  switch (type) {
    case 'exam':
      return { background: 'rgba(245,158,11,0.15)', color: 'var(--warn)', border: '1px solid rgba(245,158,11,0.3)' };
    case 'research':
      return { background: 'rgba(139,92,246,0.15)', color: 'var(--violet)', border: '1px solid rgba(139,92,246,0.3)' };
    case 'career-milestone':
      return { background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' };
    case 'project-deadline':
      return { background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)' };
    default:
      return { background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' };
  }
}

function categoryForType(type: CalendarEvent['type']): CalendarEvent['category'] {
  if (type === 'exam') return 'academic';
  if (type === 'research') return 'optional';
  return 'must-have';
}

const EVENT_TYPES: CalendarEvent['type'][] = ['exam', 'career-milestone', 'project-deadline', 'research'];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

// ── Create Event Modal ────────────────────────────────────────────────────────

interface CreateModalProps {
  initialDate: string;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id'>) => void;
}

const CreateEventModal: React.FC<CreateModalProps> = ({ initialDate, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(initialDate);
  const [type, setType] = useState<CalendarEvent['type']>('exam');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    onSave({
      title: title.trim(),
      date,
      type,
      category: categoryForType(type),
      description: description.trim() || undefined,
    });
  };

  return (
    <div className="jarvis-modal-backdrop">
      <div className="jarvis-modal w-full max-w-md p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 16 }}>
            Add Calendar Event
          </h3>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Event Title
            </label>
            <input
              className="input"
              type="text"
              required
              placeholder="e.g. Mid-Sem Discrete Math Exam"
              value={title}
              onChange={e => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Date
              </label>
              <input className="input" type="date" required value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Type
              </label>
              <select className="input" value={type} onChange={e => setType(e.target.value as CalendarEvent['type'])}>
                <option value="exam">Exam</option>
                <option value="career-milestone">Career Milestone</option>
                <option value="project-deadline">Project Target</option>
                <option value="research">Research</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Description
            </label>
            <textarea
              className="input"
              rows={2}
              placeholder="Optional details..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{ resize: 'none' }}
            />
          </div>

          <div className="pt-1 flex justify-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Event Detail Modal ────────────────────────────────────────────────────────

interface DetailModalProps {
  event: CalendarEvent;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Omit<CalendarEvent, 'id'>>) => void;
  onDelete: (id: string) => void;
}

const EventDetailModal: React.FC<DetailModalProps> = ({ event, onClose, onSave, onDelete }) => {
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

  const gcalUrl = createGoogleCalendarUrl({ ...event, title, date, type, description: description || undefined });

  return (
    <div className="jarvis-modal-backdrop">
      <div className="jarvis-modal w-full max-w-md p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 16 }}>
            Event Details
          </h3>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Event Title
            </label>
            <input
              className="input"
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Date
              </label>
              <input className="input" type="date" required value={date} onChange={e => setDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Type
              </label>
              <select className="input" value={type} onChange={e => setType(e.target.value as CalendarEvent['type'])}>
                <option value="exam">Exam</option>
                <option value="career-milestone">Career Milestone</option>
                <option value="project-deadline">Project Target</option>
                <option value="research">Research</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>
              Description
            </label>
            <textarea
              className="input"
              rows={3}
              placeholder="Optional details..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          {/* Google Calendar Link */}
          <a
            href={gcalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg font-semibold text-sm transition-opacity hover:opacity-75"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
          >
            <ExternalLink size={13} />
            Open in Google Calendar
          </a>

          <div className="pt-1 flex items-center justify-between gap-2">
            {/* Delete */}
            {confirmDelete ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--danger, #ef4444)' }}>Confirm?</span>
                <button
                  type="button"
                  className="btn btn-danger text-xs"
                  onClick={() => { onDelete(event.id); onClose(); }}
                >
                  Yes, Delete
                </button>
                <button type="button" className="btn btn-secondary text-xs" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-danger flex items-center gap-1.5"
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 size={13} /> Delete
              </button>
            )}

            <div className="flex gap-2 ml-auto">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
              <button type="submit" className="btn btn-primary flex items-center gap-1.5">
                <Save size={13} /> Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── Main CalendarView ─────────────────────────────────────────────────────────

export const CalendarView: React.FC = () => {
  const { calendarEvents, addCalendarEvent, updateCalendarEvent, deleteCalendarEvent } = useRoadmap();

  const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const [currentYear, setCurrentYear] = useState<number>(nowIST.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(nowIST.getMonth());

  // Modal state
  const [createModalDate, setCreateModalDate] = useState<string | null>(null); // null = closed
  const [detailEvent, setDetailEvent] = useState<CalendarEvent | null>(null);

  const handlePrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const paddingArray = Array.from({ length: firstDayOfWeek });

  const todayIST = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

  // ── Monthly Stats ──────────────────────────────────────────────────────────
  const padMonth = currentMonth + 1 < 10 ? `0${currentMonth + 1}` : `${currentMonth + 1}`;
  const monthPrefix = `${currentYear}-${padMonth}-`;
  const monthEvents = calendarEvents.filter(e => e.date.startsWith(monthPrefix));
  const examCount = monthEvents.filter(e => e.type === 'exam').length;
  const careerCount = monthEvents.filter(e => e.type === 'career-milestone').length;
  const researchCount = monthEvents.filter(e => e.type === 'research').length;
  const projectCount = monthEvents.filter(e => e.type === 'project-deadline').length;

  const openCreate = (dateStr: string) => {
    setDetailEvent(null);
    setCreateModalDate(dateStr);
  };

  const handleCreateSave = (event: Omit<CalendarEvent, 'id'>) => {
    addCalendarEvent(event);
    setCreateModalDate(null);
  };

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header */}
      <div className="rounded-lg p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <CalendarIcon size={18} style={{ color: 'var(--accent)' }} />
              <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 22 }}>
                Academic &amp; Career Calendar
              </h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              Click any day to add an event · Click an event chip to edit or delete it · Fully exportable as .ics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => downloadIcsCalendar(calendarEvents)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-sm transition-opacity hover:opacity-75"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
            >
              <Download size={14} style={{ color: 'var(--accent)' }} />
              Export .ics
            </button>
            <button
              onClick={() => openCreate(todayIST)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg font-bold text-sm transition-opacity hover:opacity-85"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              <Plus size={14} />
              Add Event
            </button>
          </div>
        </div>

        {/* Month Navigation + Legend */}
        <div className="mt-4 pt-4 flex items-center justify-between flex-wrap gap-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded transition-opacity hover:opacity-70"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
            >
              <ChevronLeft size={15} />
            </button>
            <h3 className="font-bold font-mono" style={{ color: 'var(--text-primary)', fontSize: 16 }}>
              {MONTH_NAMES[currentMonth]} {currentYear}
            </h3>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded transition-opacity hover:opacity-70"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--warn)' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--warn)' }} /> Exams
            </span>
            <span className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--accent)' }} /> Career
            </span>
            <span className="flex items-center gap-1.5 font-semibold" style={{ color: '#10b981' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: '#10b981' }} /> Project
            </span>
            <span className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--violet)' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--violet)' }} /> Research
            </span>
          </div>
        </div>
      </div>

      {/* ── Monthly Stats Bar ── */}
      <div
        className="rounded-lg px-5 py-3 flex flex-wrap items-center gap-6"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        <div className="flex items-baseline gap-1.5">
          <span className="font-mono font-bold text-xl" style={{ color: 'var(--text-primary)' }}>{monthEvents.length}</span>
          <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            Total Events
          </span>
        </div>
        <div className="w-px h-6 self-stretch" style={{ background: 'var(--border-subtle)' }} />
        <StatPill label="Exams" count={examCount} color="var(--warn)" />
        <StatPill label="Career" count={careerCount} color="var(--accent)" />
        <StatPill label="Projects" count={projectCount} color="#10b981" />
        <StatPill label="Research" count={researchCount} color="var(--violet)" />
      </div>

      {/* Calendar Grid */}
      <div className="rounded-lg p-4 overflow-x-auto" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="min-w-[700px]">
          {/* Day labels */}
          <div
            className="grid grid-cols-7 gap-2 pb-2 mb-2 text-center font-mono font-semibold text-[11px] uppercase tracking-wide"
            style={{ color: 'var(--text-muted)', borderBottom: '1px solid var(--border-subtle)' }}
          >
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <span key={d}>{d}</span>)}
          </div>

          {/* Days grid */}
          <div className="grid grid-cols-7 gap-2">
            {paddingArray.map((_, i) => (
              <div key={`pad-${i}`} className="min-h-[90px] rounded-lg" style={{ background: 'var(--bg-elevated)', opacity: 0.3 }} />
            ))}

            {daysArray.map((dayNum) => {
              const padDay = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
              const dateStr = `${currentYear}-${padMonth}-${padDay}`;
              const isToday = dateStr === todayIST;
              const dayEvents = calendarEvents.filter(evt => evt.date === dateStr);

              return (
                <DayCell
                  key={dayNum}
                  dayNum={dayNum}
                  isToday={isToday}
                  dayEvents={dayEvents}
                  onClick={() => openCreate(dateStr)}
                  onEventClick={(evt) => { setCreateModalDate(null); setDetailEvent(evt); }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="rounded-lg p-5 space-y-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <h3 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 15 }}>
          All Events — One-Click Google Calendar Sync
        </h3>
        {calendarEvents.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No events yet. Click a day on the calendar to add one.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {calendarEvents
              .slice()
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((evt) => (
                <div
                  key={evt.id}
                  className="p-3.5 rounded-lg flex items-center justify-between gap-3"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
                >
                  <button
                    className="text-left flex-1 min-w-0"
                    onClick={() => setDetailEvent(evt)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge category={evt.category} size="sm">{evt.type}</Badge>
                      <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>{evt.date}</span>
                    </div>
                    <h4 className="font-semibold truncate" style={{ color: 'var(--text-primary)', fontSize: 13 }}>{evt.title}</h4>
                    {evt.description && (
                      <p className="mt-0.5 line-clamp-1 leading-relaxed" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                        {evt.description}
                      </p>
                    )}
                  </button>
                  <a
                    href={createGoogleCalendarUrl(evt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-medium shrink-0 transition-opacity hover:opacity-70"
                    style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                  >
                    GCal <ExternalLink size={11} />
                  </a>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {createModalDate !== null && (
        <CreateEventModal
          initialDate={createModalDate}
          onClose={() => setCreateModalDate(null)}
          onSave={handleCreateSave}
        />
      )}

      {detailEvent !== null && (
        <EventDetailModal
          event={detailEvent}
          onClose={() => setDetailEvent(null)}
          onSave={updateCalendarEvent}
          onDelete={deleteCalendarEvent}
        />
      )}
    </div>
  );
};

// ── Sub-components ────────────────────────────────────────────────────────────

interface StatPillProps {
  label: string;
  count: number;
  color: string;
}
const StatPill: React.FC<StatPillProps> = ({ label, count, color }) => (
  <div className="flex items-baseline gap-1.5">
    <span className="font-mono font-bold text-lg" style={{ color }}>{count}</span>
    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>{label}</span>
  </div>
);

interface DayCellProps {
  dayNum: number;
  isToday: boolean;
  dayEvents: CalendarEvent[];
  onClick: () => void;
  onEventClick: (evt: CalendarEvent) => void;
}
const DayCell: React.FC<DayCellProps> = ({ dayNum, isToday, dayEvents, onClick, onEventClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="min-h-[90px] p-2 rounded-lg flex flex-col"
      style={{
        background: hovered
          ? 'var(--bg-elevated)'
          : isToday
            ? 'var(--bg-elevated)'
            : 'var(--bg-card)',
        border: `1px solid ${isToday ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
        boxShadow: isToday ? '0 0 0 1px var(--border-accent)' : 'none',
        cursor: 'pointer',
        transition: 'background 0.12s ease',
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex items-center justify-between mb-1">
        <span
          className="font-mono font-bold text-xs"
          style={{ color: isToday ? 'var(--accent)' : 'var(--text-muted)' }}
        >
          {dayNum}
        </span>
        {isToday && (
          <span
            className="font-mono font-bold text-[9px] px-1 rounded"
            style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
          >
            TODAY
          </span>
        )}
      </div>

      <div className="space-y-0.5 flex-1 overflow-hidden">
        {dayEvents.map((evt) => (
          <div
            key={evt.id}
            className="px-1.5 py-0.5 rounded text-[10px] font-medium leading-tight truncate"
            style={{ ...evtStyle(evt.type), cursor: 'pointer' }}
            title={evt.title}
            onClick={(e) => {
              e.stopPropagation(); // Don't trigger day click
              onEventClick(evt);
            }}
          >
            {evt.title}
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { CalendarEvent } from '../../types/roadmap';
import { Badge } from '../common/Badge';
import { downloadIcsCalendar, createGoogleCalendarUrl } from '../../utils/calendarExport';
import { Calendar as CalendarIcon, Download, Plus, ExternalLink, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { calendarEvents, addCalendarEvent } = useRoadmap();

  const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const [currentYear, setCurrentYear] = useState<number>(nowIST.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(nowIST.getMonth());
  const [newEventModalOpen, setNewEventModalOpen] = useState<boolean>(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState(() => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }));
  const [newType, setNewType] = useState<CalendarEvent['type']>('exam');
  const [newDescription, setNewDescription] = useState('');

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;
    addCalendarEvent({
      title: newTitle.trim(),
      date: newDate,
      type: newType,
      category: newType === 'exam' ? 'academic' : newType === 'research' ? 'optional' : 'must-have',
      description: newDescription.trim() || undefined
    });
    setNewTitle(''); setNewDescription(''); setNewEventModalOpen(false);
  };

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const paddingArray = Array.from({ length: firstDayOfWeek }, (_, i) => i);

  const evtStyle = (type: CalendarEvent['type']): React.CSSProperties => {
    switch (type) {
      case 'exam':     return { background: 'rgba(245,158,11,0.15)', color: 'var(--warn)', border: '1px solid rgba(245,158,11,0.3)' };
      case 'research': return { background: 'rgba(139,92,246,0.15)', color: 'var(--violet)', border: '1px solid rgba(139,92,246,0.3)' };
      default:         return { background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' };
    }
  };

  const inputStyle: React.CSSProperties = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 6,
    padding: '8px 12px',
    fontSize: 13,
    width: '100%',
    outline: 'none',
  };

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header */}
      <div className="rounded-lg p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <CalendarIcon size={18} style={{ color: 'var(--accent)' }} />
              <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 22 }}>Academic &amp; Career Calendar</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
              Interactive examination blocks, milestones, and project targets. Fully exportable as .ics.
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
              onClick={() => setNewEventModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg font-bold text-sm transition-opacity hover:opacity-85"
              style={{ background: 'var(--accent)', color: '#fff' }}
            >
              <Plus size={14} />
              Add Event
            </button>
          </div>
        </div>

        {/* Month Navigation */}
        <div className="mt-4 pt-4 flex items-center justify-between" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded transition-opacity hover:opacity-70"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
            >
              <ChevronLeft size={15} />
            </button>
            <h3 className="font-bold font-mono" style={{ color: 'var(--text-primary)', fontSize: 16 }}>
              {monthNames[currentMonth]} {currentYear}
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
            <span className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--violet)' }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--violet)' }} /> Research
            </span>
          </div>
        </div>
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
              const padMonth = currentMonth + 1 < 10 ? `0${currentMonth + 1}` : `${currentMonth + 1}`;
              const dateStr = `${currentYear}-${padMonth}-${padDay}`;
              const todayIST = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const isToday = dateStr === todayIST;
              const dayEvents = calendarEvents.filter(evt => evt.date === dateStr);

              return (
                <div
                  key={dayNum}
                  className="min-h-[90px] p-2 rounded-lg flex flex-col"
                  style={{
                    background: isToday ? 'var(--bg-elevated)' : 'var(--bg-card)',
                    border: `1px solid ${isToday ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                    boxShadow: isToday ? '0 0 0 1px var(--border-accent)' : 'none',
                  }}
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
                        style={evtStyle(evt.type)}
                        title={evt.title}
                      >
                        {evt.title}
                      </div>
                    ))}
                  </div>
                </div>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {calendarEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-3.5 rounded-lg flex items-center justify-between gap-3"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <Badge category={evt.category} size="sm">{evt.type}</Badge>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>{evt.date}</span>
                </div>
                <h4 className="font-semibold" style={{ color: 'var(--text-primary)', fontSize: 13 }}>{evt.title}</h4>
                {evt.description && (
                  <p className="mt-0.5 line-clamp-1 leading-relaxed" style={{ color: 'var(--text-muted)', fontSize: 11 }}>{evt.description}</p>
                )}
              </div>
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
      </div>

      {/* Add Event Modal */}
      {newEventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-md rounded-xl p-5 shadow-2xl space-y-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 16 }}>Add Calendar Event</h3>
              <button onClick={() => setNewEventModalOpen(false)} style={{ color: 'var(--text-muted)' }}><X size={16} /></button>
            </div>
            <form onSubmit={handleCreateEvent} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Event Title</label>
                <input type="text" required placeholder="e.g. Mid-Sem Discrete Math Exam" value={newTitle} onChange={e => setNewTitle(e.target.value)} style={inputStyle} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Date</label>
                  <input type="date" required value={newDate} onChange={e => setNewDate(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Type</label>
                  <select value={newType} onChange={e => setNewType(e.target.value as any)} style={inputStyle}>
                    <option value="exam">Exam</option>
                    <option value="career-milestone">Career Milestone</option>
                    <option value="project-deadline">Project Target</option>
                    <option value="research">Research</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Description</label>
                <textarea rows={2} placeholder="Optional details..." value={newDescription} onChange={e => setNewDescription(e.target.value)} style={{ ...inputStyle, resize: 'none' }} />
              </div>

              <div className="pt-1 flex justify-end gap-2">
                <button type="button" onClick={() => setNewEventModalOpen(false)} className="px-4 py-2 text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg font-bold text-sm transition-opacity hover:opacity-85" style={{ background: 'var(--accent)', color: '#fff' }}>
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

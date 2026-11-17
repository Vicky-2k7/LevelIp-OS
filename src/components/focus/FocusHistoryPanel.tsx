import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Trash2, Check, X } from 'lucide-react';
import { useFocus } from '../../context/FocusContext';
import type { FocusSession, FocusSubject, FocusSessionStatus } from '../../types/focus';

const SUBJECT_LABELS: Record<string, string> = {
  python: 'Python', cpp: 'C++', dsa: 'DSA', academics: 'Academics',
  'sql-dbms': 'SQL & DBMS', os: 'Operating Systems', cn: 'Computer Networks',
  projects: 'Projects', research: 'Research', other: 'Other',
};
const SUBJECTS: FocusSubject[] = [
  'python', 'cpp', 'dsa', 'academics', 'sql-dbms', 'os', 'cn', 'projects', 'research', 'other',
];

type DateRange = 'today' | 'week' | 'all';

const fmtDuration = (secs: number): string => {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m ${secs % 60}s`;
};

const fmtTime = (ms: number) =>
  new Date(ms).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });

const fmtDate = (ms: number) =>
  new Date(ms).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short' });

const statusColors: Record<FocusSessionStatus, string> = {
  completed: 'var(--accent)',
  interrupted: 'var(--danger)',
  paused: 'var(--warn)',
  active: 'var(--blue)',
};
const statusBg: Record<FocusSessionStatus, string> = {
  completed: 'var(--accent-dim)',
  interrupted: 'var(--danger-dim)',
  paused: 'var(--warn-dim)',
  active: 'var(--blue-dim)',
};

const getISTDate = (ms: number): string => {
  const d = new Date(ms);
  return d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); // YYYY-MM-DD
};

const S: Record<string, React.CSSProperties> = {
  card: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: 16 },
  select: {
    background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)',
    borderRadius: 6, padding: '4px 8px', fontSize: 12, outline: 'none', cursor: 'pointer',
  },
  row: {
    borderBottom: '1px solid var(--border-subtle)', padding: '10px 0', cursor: 'pointer',
  },
  badge: {
    display: 'inline-block', padding: '2px 7px', borderRadius: 10,
    fontSize: 10, fontWeight: 600, letterSpacing: '0.03em',
  },
  input: {
    background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-primary)',
    borderRadius: 6, padding: '4px 8px', fontSize: 12, outline: 'none',
  },
};

interface EditState {
  notes: string;
  subject: FocusSubject;
  actualMins: string;
}

export const FocusHistoryPanel: React.FC = () => {
  const { sessions, editSession, deleteSession } = useFocus();
  const [dateRange, setDateRange] = useState<DateRange>('today');
  const [subjectFilter, setSubjectFilter] = useState<FocusSubject | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<FocusSessionStatus | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editState, setEditState] = useState<EditState | null>(null);

  const todayIST = getISTDate(Date.now());
  const weekAgoMs = Date.now() - 7 * 24 * 3600 * 1000;

  const filtered = useMemo(() => {
    return sessions
      .filter(s => {
        if (dateRange === 'today') return getISTDate(s.startTime) === todayIST;
        if (dateRange === 'week') return s.startTime >= weekAgoMs;
        return true;
      })
      .filter(s => subjectFilter === 'all' || s.subject === subjectFilter)
      .filter(s => statusFilter === 'all' || s.status === statusFilter)
      .sort((a, b) => b.startTime - a.startTime);
  }, [sessions, dateRange, subjectFilter, statusFilter, todayIST, weekAgoMs]);

  const handleExpand = (session: FocusSession) => {
    if (expandedId === session.id) {
      setExpandedId(null);
      setEditState(null);
    } else {
      setExpandedId(session.id);
      setEditState({
        notes: session.notes,
        subject: session.subject,
        actualMins: String(Math.round(session.actualDuration / 60)),
      });
    }
  };

  const handleSaveEdit = (session: FocusSession) => {
    if (!editState) return;
    editSession(session.id, {
      notes: editState.notes,
      subject: editState.subject,
      actualDuration: (parseInt(editState.actualMins) || 0) * 60,
    });
    setExpandedId(null);
    setEditState(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this session?')) {
      deleteSession(id);
      setExpandedId(null);
    }
  };

  return (
    <div style={S.card}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Session History</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{filtered.length} sessions</span>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-3">
        <select value={dateRange} onChange={e => setDateRange(e.target.value as DateRange)} style={S.select}>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="all">All Time</option>
        </select>
        <select value={subjectFilter} onChange={e => setSubjectFilter(e.target.value as FocusSubject | 'all')} style={S.select}>
          <option value="all">All Subjects</option>
          {SUBJECTS.map(s => <option key={s} value={s}>{SUBJECT_LABELS[s]}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as FocusSessionStatus | 'all')} style={S.select}>
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="interrupted">Interrupted</option>
          <option value="paused">Paused</option>
        </select>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px 0' }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>No focus sessions recorded yet.</div>
          <div style={{ fontSize: 11, color: 'var(--text-disabled)', marginTop: 4 }}>
            Start your first session!
          </div>
        </div>
      ) : (
        <div>
          {filtered.map(session => {
            const isExpanded = expandedId === session.id;
            return (
              <div key={session.id}>
                <div style={S.row} onClick={() => handleExpand(session)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', minWidth: 60 }}>
                        {fmtDate(session.startTime)} {fmtTime(session.startTime)}
                      </span>
                      <span
                        style={{
                          ...S.badge,
                          color: statusColors[session.status],
                          background: statusBg[session.status],
                        }}
                      >
                        {session.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {SUBJECT_LABELS[session.subject] || session.subject}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--accent)', minWidth: 40, textAlign: 'right' }}>
                        {fmtDuration(session.actualDuration)}
                      </span>
                      {isExpanded ? <ChevronUp size={12} color="var(--text-muted)" /> : <ChevronDown size={12} color="var(--text-muted)" />}
                    </div>
                  </div>
                  {session.notes && (
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3, paddingLeft: 2 }}>
                      {session.notes}
                    </div>
                  )}
                </div>

                {/* Expanded edit form */}
                {isExpanded && editState && (
                  <div
                    style={{
                      background: 'var(--bg-elevated)', borderRadius: 8,
                      padding: '12px', marginBottom: 8,
                      border: '1px solid var(--border-subtle)',
                    }}
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div>
                        <label style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Subject</label>
                        <select
                          value={editState.subject}
                          onChange={e => setEditState({ ...editState, subject: e.target.value as FocusSubject })}
                          style={{ ...S.input, width: '100%' }}
                        >
                          {SUBJECTS.map(s => <option key={s} value={s}>{SUBJECT_LABELS[s]}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Actual Duration (mins)</label>
                        <input
                          type="number"
                          value={editState.actualMins}
                          onChange={e => setEditState({ ...editState, actualMins: e.target.value })}
                          style={{ ...S.input, width: '100%' }}
                        />
                      </div>
                    </div>
                    <div className="mb-2">
                      <label style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 3 }}>Notes</label>
                      <input
                        type="text"
                        value={editState.notes}
                        onChange={e => setEditState({ ...editState, notes: e.target.value })}
                        style={{ ...S.input, width: '100%' }}
                        placeholder="Session notes..."
                      />
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleDelete(session.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          padding: '5px 10px', borderRadius: 6, fontSize: 11,
                          cursor: 'pointer', background: 'var(--danger-dim)',
                          color: 'var(--danger)', border: '1px solid var(--danger)',
                        }}
                      >
                        <Trash2 size={11} /> Delete
                      </button>
                      <button
                        onClick={() => { setExpandedId(null); setEditState(null); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          padding: '5px 10px', borderRadius: 6, fontSize: 11,
                          cursor: 'pointer', background: 'var(--bg-card)',
                          color: 'var(--text-secondary)', border: '1px solid var(--border)',
                        }}
                      >
                        <X size={11} /> Cancel
                      </button>
                      <button
                        onClick={() => handleSaveEdit(session)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 4,
                          padding: '5px 10px', borderRadius: 6, fontSize: 11,
                          cursor: 'pointer', background: 'var(--accent)',
                          color: '#000', border: 'none',
                        }}
                      >
                        <Check size={11} /> Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

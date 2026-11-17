import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import {
  FileText,
  Calendar,
  User,
  Plus,
  Edit3,
  Trash2,
  Check,
  X,
  Clock,
  BookOpen,
  ChevronRight,
  MessageSquare,
  Link,
} from 'lucide-react';
import { Badge } from '../common/Badge';

// ─── Literature Review Types ───────────────────────────────────────────────

const LIT_REVIEW_KEY = 'levelup_lit_review_v1';

type Relevance = 'High' | 'Medium' | 'Low';

interface LitPaper {
  id: string;
  title: string;
  authors: string;
  year: string;
  notes: string;
  relevance: Relevance;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

const today = () => new Date().toISOString().split('T')[0];

const cycleStatus = (
  current: 'pending' | 'in-progress' | 'completed'
): 'pending' | 'in-progress' | 'completed' => {
  if (current === 'pending') return 'in-progress';
  if (current === 'in-progress') return 'completed';
  return 'pending';
};

const statusCSSProps = (status: 'pending' | 'in-progress' | 'completed'): React.CSSProperties => {
  if (status === 'completed')
    return { background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.4)', color: 'rgba(196,181,253,1)' };
  if (status === 'in-progress')
    return { background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.35)', color: 'rgba(252,211,77,1)' };
  return { background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-muted)' };
};

const statusDotColor = (status: 'pending' | 'in-progress' | 'completed'): string => {
  if (status === 'completed') return 'var(--violet)';
  if (status === 'in-progress') return 'var(--warn)';
  return 'var(--border)';
};

const statusLabelColor = (status: 'pending' | 'in-progress' | 'completed'): string => {
  if (status === 'completed') return 'rgba(196,181,253,1)';
  if (status === 'in-progress') return 'rgba(252,211,77,1)';
  return 'var(--text-muted)';
};

const statusLabel = (status: 'pending' | 'in-progress' | 'completed') => {
  if (status === 'completed') return 'Done';
  if (status === 'in-progress') return 'In Progress';
  return 'Pending';
};

const relevanceCSSProps = (rel: Relevance): React.CSSProperties => {
  if (rel === 'High')
    return { color: 'rgba(196,181,253,1)', background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)' };
  if (rel === 'Medium')
    return { color: 'rgba(252,211,77,1)', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)' };
  return { color: 'var(--text-muted)', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' };
};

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

const textareaStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--bg-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '8px 12px',
  fontSize: 13,
  color: 'var(--text-primary)',
  outline: 'none',
  resize: 'none',
  lineHeight: 1.6,
};

// ═══════════════════════════════════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════════════════════════════════

export const ResearchTrackerView: React.FC = () => {
  const { research, setResearch, updateResearchStage, addResearchNote } = useRoadmap();

  // ── Paper Overview edit state ──────────────────────────────────────────
  const [editingOverview, setEditingOverview] = useState(false);
  const [overviewDraft, setOverviewDraft] = useState({
    title: research.title,
    abstract: research.abstract,
    advisor: research.advisor,
    targetVenue: research.targetVenue,
    submissionDeadline: research.submissionDeadline,
    field: research.field,
  });

  // ── Stage notes edit state ─────────────────────────────────────────────
  const [editingStageIdx, setEditingStageIdx] = useState<number | null>(null);
  const [stageDraft, setStageDraft] = useState<{ notes: string; dueDate: string }>({
    notes: '',
    dueDate: '',
  });

  // ── Literature Review state ────────────────────────────────────────────
  const [litPapers, setLitPapers] = useState<LitPaper[]>(() => {
    try {
      const saved = localStorage.getItem(LIT_REVIEW_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showAddLit, setShowAddLit] = useState(false);
  const [litDraft, setLitDraft] = useState<Omit<LitPaper, 'id'>>({
    title: '',
    authors: '',
    year: '',
    notes: '',
    relevance: 'Medium',
  });

  // ── Advisor Notes state ────────────────────────────────────────────────
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteDate, setNewNoteDate] = useState(today());
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  // ── Persist lit review ─────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem(LIT_REVIEW_KEY, JSON.stringify(litPapers));
    setResearch(prev => ({ ...prev, referencesCount: litPapers.length }));
  }, [litPapers]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Computed ───────────────────────────────────────────────────────────
  const completedStages = research.stages.filter(s => s.status === 'completed').length;
  const inProgressStages = research.stages.filter(s => s.status === 'in-progress').length;
  const progressPercent = Math.round((completedStages / research.stages.length) * 100);

  // ── Overview handlers ──────────────────────────────────────────────────
  const handleOpenOverviewEdit = () => {
    setOverviewDraft({
      title: research.title,
      abstract: research.abstract,
      advisor: research.advisor,
      targetVenue: research.targetVenue,
      submissionDeadline: research.submissionDeadline,
      field: research.field,
    });
    setEditingOverview(true);
  };

  const handleSaveOverview = () => {
    setResearch(prev => ({ ...prev, ...overviewDraft }));
    setEditingOverview(false);
  };

  // ── Stage handlers ─────────────────────────────────────────────────────
  const handleCycleStage = (idx: number) => {
    if (editingStageIdx === idx) return;
    updateResearchStage(idx, cycleStatus(research.stages[idx].status));
  };

  const handleOpenStageEdit = (idx: number) => {
    setStageDraft({
      notes: research.stages[idx].notes ?? '',
      dueDate: research.stages[idx].dueDate,
    });
    setEditingStageIdx(idx);
  };

  const handleSaveStageEdit = (idx: number) => {
    setResearch(prev => {
      const updatedStages = [...prev.stages];
      updatedStages[idx] = {
        ...updatedStages[idx],
        notes: stageDraft.notes,
        dueDate: stageDraft.dueDate,
      };
      return { ...prev, stages: updatedStages };
    });
    setEditingStageIdx(null);
  };

  // ── Literature Review handlers ─────────────────────────────────────────
  const handleAddLitPaper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!litDraft.title.trim()) return;
    const newPaper: LitPaper = { ...litDraft, id: `lit-${Date.now()}` };
    setLitPapers(prev => [newPaper, ...prev]);
    setLitDraft({ title: '', authors: '', year: '', notes: '', relevance: 'Medium' });
    setShowAddLit(false);
  };

  const handleDeleteLitPaper = (id: string) => {
    setLitPapers(prev => prev.filter(p => p.id !== id));
  };

  // ── Advisor Notes handlers ─────────────────────────────────────────────
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;
    setResearch(prev => ({
      ...prev,
      notes: [
        { id: `rn-${Date.now()}`, date: newNoteDate, content: newNoteContent.trim() },
        ...prev.notes,
      ],
    }));
    setNewNoteContent('');
    setNewNoteDate(today());
  };

  const handleOpenNoteEdit = (id: string, content: string) => {
    setEditingNoteId(id);
    setNoteDraft(content);
  };

  const handleSaveNoteEdit = (id: string) => {
    setResearch(prev => ({
      ...prev,
      notes: prev.notes.map(n => (n.id === id ? { ...n, content: noteDraft } : n)),
    }));
    setEditingNoteId(null);
  };

  const handleDeleteNote = (id: string) => {
    setResearch(prev => ({ ...prev, notes: prev.notes.filter(n => n.id !== id) }));
  };

  // ═══════════════════════════════════════════════════════════════════════
  // Render
  // ═══════════════════════════════════════════════════════════════════════
  return (
    <div className="space-y-6 w-full pb-16">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-6 sm:p-7"
        style={{ border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <FileText className="w-7 h-7" style={{ color: 'var(--violet)' }} />
              <h2 style={{ color: 'var(--text-primary)', fontSize: 26, fontWeight: 700 }}>
                Academic Research Tracker
              </h2>
            </div>
            <p
              className="mt-2 max-w-2xl leading-relaxed"
              style={{ color: 'var(--text-secondary)', fontSize: 13 }}
            >
              Dedicated tracker for your academic research obligation — strictly separate from personal software portfolio projects.
            </p>
          </div>

          {/* Overall progress */}
          <div className="shrink-0 flex flex-col items-end gap-2">
            <div
              className="flex items-center gap-2.5 font-mono text-xs sm:text-sm px-4 py-2.5 rounded-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--violet)' }}
            >
              <span>Overall Progress:</span>
              <span className="font-bold text-base">{progressPercent}%</span>
            </div>
            <div
              className="w-48 h-1.5 rounded-full overflow-hidden"
              style={{ background: 'var(--border)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%`, background: 'linear-gradient(to right, var(--violet), rgba(139,92,246,0.6))' }}
              />
            </div>
            <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
              {completedStages} completed · {inProgressStages} in progress · {research.stages.length - completedStages - inProgressStages} pending
            </p>
          </div>
        </div>
      </div>

      {/* ── Paper Overview Card ──────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-6 sm:p-7 space-y-4"
        style={{
          border: '1px solid rgba(139,92,246,0.3)',
          background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(139,92,246,0.04) 100%)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge category="optional">Academic Research Commitment</Badge>
          <button
            onClick={editingOverview ? handleSaveOverview : handleOpenOverviewEdit}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
            style={
              editingOverview
                ? { background: 'var(--violet)', border: '1px solid var(--violet)', color: '#fff' }
                : { background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }
            }
          >
            {editingOverview ? (
              <><Check className="w-3.5 h-3.5" /> Save Paper Info</>
            ) : (
              <><Edit3 className="w-3.5 h-3.5" /> Edit Paper Info</>
            )}
          </button>
        </div>

        {editingOverview ? (
          /* Edit mode */
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Title</label>
              <input
                type="text"
                value={overviewDraft.title}
                onChange={e => setOverviewDraft(d => ({ ...d, title: e.target.value }))}
                style={inputStyle}
                placeholder="Paper title…"
              />
            </div>
            <div>
              <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Field / Domain</label>
              <input
                type="text"
                value={overviewDraft.field}
                onChange={e => setOverviewDraft(d => ({ ...d, field: e.target.value }))}
                style={inputStyle}
                placeholder="e.g. Machine Learning, NLP…"
              />
            </div>
            <div>
              <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Abstract</label>
              <textarea
                rows={4}
                value={overviewDraft.abstract}
                onChange={e => setOverviewDraft(d => ({ ...d, abstract: e.target.value }))}
                style={textareaStyle}
                placeholder="Abstract summary…"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Advisor / Supervisor</label>
                <input
                  type="text"
                  value={overviewDraft.advisor}
                  onChange={e => setOverviewDraft(d => ({ ...d, advisor: e.target.value }))}
                  style={inputStyle}
                  placeholder="Dr. Name…"
                />
              </div>
              <div>
                <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Target Venue</label>
                <input
                  type="text"
                  value={overviewDraft.targetVenue}
                  onChange={e => setOverviewDraft(d => ({ ...d, targetVenue: e.target.value }))}
                  style={inputStyle}
                  placeholder="Conference / Journal…"
                />
              </div>
              <div>
                <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Submission Deadline</label>
                <input
                  type="date"
                  value={overviewDraft.submissionDeadline}
                  onChange={e => setOverviewDraft(d => ({ ...d, submissionDeadline: e.target.value }))}
                  style={inputStyle}
                />
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleSaveOverview}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                style={{ background: 'var(--violet)', color: '#fff' }}
              >
                <Check className="w-4 h-4" /> Save
              </button>
              <button
                onClick={() => setEditingOverview(false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
              >
                <X className="w-4 h-4" /> Cancel
              </button>
            </div>
          </div>
        ) : (
          /* View mode */
          <>
            <div>
              <h3 style={{ color: 'var(--text-primary)', fontSize: 22, fontWeight: 700, lineHeight: 1.3 }}>
                {research.title}
              </h3>
              <p className="font-mono mt-1 font-medium" style={{ color: 'rgba(196,181,253,1)', fontSize: 12 }}>
                {research.field}
              </p>
            </div>

            <div
              className="p-4 rounded-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', fontSize: 13 }}
            >
              <span className="font-mono uppercase block mb-1" style={{ color: 'var(--text-muted)', fontSize: 11, fontWeight: 600 }}>
                Abstract:
              </span>
              {research.abstract}
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-4 pt-3"
              style={{ borderTop: '1px solid var(--border-subtle)', fontSize: 12, color: 'var(--text-secondary)' }}
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                <span>
                  Supervisor:{' '}
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{research.advisor}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Link className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                <span>
                  Target Venue:{' '}
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{research.targetVenue}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" style={{ color: 'var(--violet)' }} />
                <span>
                  Deadline:{' '}
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{research.submissionDeadline}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: 'var(--violet)' }} />
                <span>
                  <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{research.referencesCount}</strong> References
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── Stages Pipeline ──────────────────────────────────────────────── */}
      <div
        className="rounded-2xl p-6 sm:p-7 space-y-5"
        style={{ border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}
      >
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2" style={{ color: 'var(--text-primary)', fontSize: 17, fontWeight: 700 }}>
            <ChevronRight className="w-5 h-5" style={{ color: 'var(--violet)' }} />
            Research Milestones Pipeline
          </h3>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Click stage to cycle status</span>
        </div>

        {/* Visual horizontal pipeline (md+) */}
        <div className="hidden md:flex items-center gap-0 overflow-x-auto pb-2">
          {research.stages.map((stage, idx) => (
            <React.Fragment key={idx}>
              <div
                onClick={() => handleCycleStage(idx)}
                className="shrink-0 cursor-pointer px-3 py-2 rounded-xl text-center transition-all select-none min-w-[100px]"
                style={statusCSSProps(stage.status)}
              >
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      display: 'inline-block',
                      background: statusDotColor(stage.status),
                    }}
                  />
                  <span style={{ color: statusLabelColor(stage.status), fontSize: 11, fontWeight: 700 }}>
                    {statusLabel(stage.status)}
                  </span>
                </div>
                <p style={{ color: 'var(--text-primary)', fontSize: 12, fontWeight: 600 }}>{stage.name}</p>
                <p className="font-mono mt-0.5" style={{ color: 'var(--text-muted)', fontSize: 11 }}>{stage.dueDate}</p>
              </div>
              {idx < research.stages.length - 1 && (
                <div className="w-6 shrink-0 flex items-center justify-center">
                  <div
                    style={{
                      height: 1,
                      width: '100%',
                      background: research.stages[idx].status === 'completed'
                        ? 'rgba(139,92,246,0.4)'
                        : 'var(--border-subtle)',
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Detailed stages list */}
        <div className="space-y-3">
          {research.stages.map((stage, idx) => (
            <div
              key={idx}
              className="rounded-xl transition-colors"
              style={
                stage.status === 'completed'
                  ? { border: '1px solid rgba(139,92,246,0.3)', background: 'rgba(139,92,246,0.04)' }
                  : stage.status === 'in-progress'
                  ? { border: '1px solid rgba(139,92,246,0.35)', background: 'rgba(139,92,246,0.08)' }
                  : { border: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)' }
              }
            >
              {/* Stage header row */}
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 cursor-pointer select-none"
                onClick={() => editingStageIdx !== idx && handleCycleStage(idx)}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-7 h-7 shrink-0 rounded-full font-mono flex items-center justify-center"
                    style={{ background: 'rgba(139,92,246,0.15)', color: 'rgba(196,181,253,1)', fontSize: 11, fontWeight: 700 }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <h4 style={{ color: 'var(--text-primary)', fontSize: 14, fontWeight: 600 }}>{stage.name}</h4>
                    {!editingStageIdx && stage.notes && (
                      <p className="leading-relaxed mt-0.5" style={{ color: 'var(--text-muted)', fontSize: 12 }}>{stage.notes}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0" onClick={e => e.stopPropagation()}>
                  <span className="font-mono flex items-center gap-1" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                    <Clock className="w-3.5 h-3.5" style={{ color: 'var(--violet)' }} />
                    {stage.dueDate}
                  </span>
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-md"
                    style={statusCSSProps(stage.status)}
                  >
                    {statusLabel(stage.status)}
                  </span>
                  <button
                    onClick={() =>
                      editingStageIdx === idx ? setEditingStageIdx(null) : handleOpenStageEdit(idx)
                    }
                    className="p-1.5 rounded-lg transition-colors"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                    title="Edit stage notes & due date"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Inline stage editor */}
              {editingStageIdx === idx && (
                <div className="px-4 pb-4 space-y-3 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Due Date</label>
                      <input
                        type="date"
                        value={stageDraft.dueDate}
                        onChange={e => setStageDraft(d => ({ ...d, dueDate: e.target.value }))}
                        style={inputStyle}
                        onClick={e => e.stopPropagation()}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Status</label>
                      <select
                        value={stage.status}
                        onChange={e => {
                          updateResearchStage(idx, e.target.value as 'pending' | 'in-progress' | 'completed');
                        }}
                        style={inputStyle}
                        onClick={e => e.stopPropagation()}
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>Stage Notes</label>
                    <textarea
                      rows={3}
                      value={stageDraft.notes}
                      onChange={e => setStageDraft(d => ({ ...d, notes: e.target.value }))}
                      placeholder="Add notes about this stage…"
                      style={textareaStyle}
                      onClick={e => e.stopPropagation()}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={e => { e.stopPropagation(); handleSaveStageEdit(idx); }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                      style={{ background: 'var(--violet)', color: '#fff' }}
                    >
                      <Check className="w-3.5 h-3.5" /> Save
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); setEditingStageIdx(null); }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                      style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                    >
                      <X className="w-3.5 h-3.5" /> Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Two-column grid: Lit Review + Advisor Notes ─────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

        {/* ── Literature Review (wider) ──────────────────────────────────── */}
        <div
          className="xl:col-span-3 rounded-2xl p-6 sm:p-7 space-y-4"
          style={{ border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2" style={{ color: 'var(--text-primary)', fontSize: 17, fontWeight: 700 }}>
              <BookOpen className="w-5 h-5" style={{ color: 'var(--violet)' }} />
              Literature Review
            </h3>
            <div className="flex items-center gap-2">
              <span
                className="font-mono"
                style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-elevated)', padding: '2px 8px', borderRadius: 6 }}
              >
                {litPapers.length} papers
              </span>
              <button
                onClick={() => setShowAddLit(v => !v)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                style={{ background: 'var(--violet)', color: '#fff' }}
              >
                {showAddLit ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                {showAddLit ? 'Cancel' : 'Add Paper'}
              </button>
            </div>
          </div>

          {/* Add paper form */}
          {showAddLit && (
            <form
              onSubmit={handleAddLitPaper}
              className="space-y-3"
              style={{ background: 'var(--bg-elevated)', border: '1px solid rgba(139,92,246,0.25)', borderRadius: 12, padding: 16 }}
            >
              <p className="font-mono uppercase tracking-wide" style={{ color: 'rgba(196,181,253,1)', fontSize: 11, fontWeight: 700 }}>
                Add Reference Paper
              </p>
              <input
                type="text"
                required
                value={litDraft.title}
                onChange={e => setLitDraft(d => ({ ...d, title: e.target.value }))}
                style={inputStyle}
                placeholder="Paper title *"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={litDraft.authors}
                  onChange={e => setLitDraft(d => ({ ...d, authors: e.target.value }))}
                  style={inputStyle}
                  placeholder="Author(s)"
                />
                <input
                  type="text"
                  value={litDraft.year}
                  onChange={e => setLitDraft(d => ({ ...d, year: e.target.value }))}
                  style={inputStyle}
                  placeholder="Year (e.g. 2024)"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={litDraft.relevance}
                  onChange={e => setLitDraft(d => ({ ...d, relevance: e.target.value as Relevance }))}
                  style={inputStyle}
                >
                  <option value="High">High Relevance</option>
                  <option value="Medium">Medium Relevance</option>
                  <option value="Low">Low Relevance</option>
                </select>
                <input
                  type="text"
                  value={litDraft.notes}
                  onChange={e => setLitDraft(d => ({ ...d, notes: e.target.value }))}
                  style={inputStyle}
                  placeholder="Notes / key takeaway"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-colors"
                style={{ background: 'var(--violet)', color: '#fff' }}
              >
                <Plus className="w-4 h-4" /> Add to List
              </button>
            </form>
          )}

          {/* Papers table */}
          {litPapers.length === 0 ? (
            <div className="text-center py-10" style={{ color: 'var(--text-muted)', fontSize: 13 }}>
              <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-30" />
              No reference papers added yet. Click "Add Paper" to start.
            </div>
          ) : (
            <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 12, overflow: 'hidden' }}>
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr style={{ background: 'var(--bg-elevated)' }}>
                    <th className="text-left px-3 py-2.5 font-semibold" style={{ color: 'var(--text-muted)', fontSize: 11 }}>Title</th>
                    <th className="text-left px-3 py-2.5 font-semibold hidden sm:table-cell" style={{ color: 'var(--text-muted)', fontSize: 11 }}>Authors</th>
                    <th className="text-left px-3 py-2.5 font-semibold hidden md:table-cell" style={{ color: 'var(--text-muted)', fontSize: 11 }}>Year</th>
                    <th className="text-left px-3 py-2.5 font-semibold hidden lg:table-cell" style={{ color: 'var(--text-muted)', fontSize: 11 }}>Notes</th>
                    <th className="text-left px-3 py-2.5 font-semibold" style={{ color: 'var(--text-muted)', fontSize: 11 }}>Relevance</th>
                    <th className="px-3 py-2.5" />
                  </tr>
                </thead>
                <tbody>
                  {litPapers.map(paper => (
                    <tr
                      key={paper.id}
                      className="transition-colors group"
                      style={{ borderTop: '1px solid var(--border-subtle)' }}
                    >
                      <td className="px-3 py-3 font-medium leading-snug max-w-[180px]" style={{ color: 'var(--text-primary)', fontSize: 13 }}>
                        <span className="line-clamp-2">{paper.title}</span>
                      </td>
                      <td className="px-3 py-3 hidden sm:table-cell" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                        {paper.authors || '—'}
                      </td>
                      <td className="px-3 py-3 hidden md:table-cell font-mono" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                        {paper.year || '—'}
                      </td>
                      <td className="px-3 py-3 hidden lg:table-cell max-w-[160px]" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                        <span className="line-clamp-2">{paper.notes || '—'}</span>
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className="inline-block px-2 py-0.5 rounded-md text-xs font-bold"
                          style={relevanceCSSProps(paper.relevance)}
                        >
                          {paper.relevance}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => handleDeleteLitPaper(paper.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded-md transition-all"
                          style={{ color: 'var(--text-muted)' }}
                          title="Delete paper"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── Advisor Meeting Notes ──────────────────────────────────────── */}
        <div
          className="xl:col-span-2 rounded-2xl p-6 sm:p-7 space-y-4"
          style={{ border: '1px solid var(--border-subtle)', background: 'var(--bg-card)' }}
        >
          <h3 className="flex items-center gap-2" style={{ color: 'var(--text-primary)', fontSize: 17, fontWeight: 700 }}>
            <MessageSquare className="w-5 h-5" style={{ color: 'var(--violet)' }} />
            Supervisor Meeting Notes
          </h3>

          {/* Add note form */}
          <form onSubmit={handleAddNote} className="space-y-2.5">
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block font-mono mb-1" style={{ color: 'var(--text-muted)', fontSize: 11 }}>Date</label>
                <input
                  type="date"
                  value={newNoteDate}
                  onChange={e => setNewNoteDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>
            <textarea
              rows={3}
              value={newNoteContent}
              onChange={e => setNewNoteContent(e.target.value)}
              placeholder="Log feedback from advisor meeting, literature findings, or action items…"
              style={textareaStyle}
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-xs sm:text-sm transition-colors"
              style={{ background: 'var(--violet)', color: '#fff', fontSize: 13 }}
            >
              <Plus className="w-4 h-4" /> Log Meeting Note
            </button>
          </form>

          {/* Notes timeline */}
          <div
            className="space-y-3 pt-3 max-h-[480px] overflow-y-auto pr-1"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            {research.notes.length === 0 && (
              <p className="text-center py-6" style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                No meeting notes yet. Add your first note above.
              </p>
            )}
            {research.notes.map(note => (
              <div
                key={note.id}
                className="relative pl-4 border-l-2 transition-colors group"
                style={{ borderColor: 'rgba(139,92,246,0.25)' }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: -6,
                    top: 6,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: 'rgba(139,92,246,0.3)',
                    border: '1px solid rgba(139,92,246,0.5)',
                  }}
                />

                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono font-semibold" style={{ color: 'rgba(196,181,253,1)', fontSize: 11 }}>{note.date}</span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenNoteEdit(note.id, note.content)}
                      className="p-1 rounded-md transition-colors"
                      style={{ color: 'var(--text-muted)' }}
                      title="Edit note"
                    >
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-1 rounded-md transition-colors"
                      style={{ color: 'var(--text-muted)' }}
                      title="Delete note"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {editingNoteId === note.id ? (
                  <div className="mt-1.5 space-y-2">
                    <textarea
                      rows={3}
                      value={noteDraft}
                      onChange={e => setNoteDraft(e.target.value)}
                      style={textareaStyle}
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSaveNoteEdit(note.id)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold transition-colors"
                        style={{ background: 'var(--violet)', color: '#fff' }}
                      >
                        <Check className="w-3 h-3" /> Save
                      </button>
                      <button
                        onClick={() => setEditingNoteId(null)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors"
                        style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}
                      >
                        <X className="w-3 h-3" /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.6 }}>
                    {note.content}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Edit3,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { GAP_STAGE_LIST, PAPER_STATUS_LIST } from './researchData';
import {
  GapStageStatus,
  PaperScreeningStatus,
  ResearchGapItem,
  SimplePaperRecord,
} from './researchTypes';

interface LiteratureGapTabProps {
  papers: SimplePaperRecord[];
  papersScreened: number;
  screeningPct: number;
  gaps: ResearchGapItem[];
  onUpdatePaper: (paperId: string, updates: Partial<SimplePaperRecord>) => void;
  onClearPaper: (paperId: string) => void;
  onUpsertGap: (gap: ResearchGapItem) => void;
  onDeleteGap: (gapId: string) => void;
}

const paperStatusStyle = (st: PaperScreeningStatus): React.CSSProperties => {
  if (st === 'Deep Reading Completed') return { background: 'var(--teal-dim)', color: 'var(--teal)', border: '1px solid var(--border-teal)' };
  if (st === 'Selected for Deep Reading') return { background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid var(--border-accent)' };
  if (st === 'Screened') return { background: 'var(--violet-dim)', color: 'var(--violet)', border: '1px solid rgba(167,139,250,0.35)' };
  if (st === 'In Progress') return { background: 'var(--amber-dim)', color: 'var(--amber)', border: '1px solid rgba(255,176,32,0.35)' };
  return { background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' };
};

const gapStatusStyle = (st: GapStageStatus): React.CSSProperties => {
  if (st === 'Final research gap selected') return { background: 'var(--teal-dim)', color: 'var(--teal)', border: '1px solid var(--border-teal)' };
  if (st === 'Verified through full-paper reading' || st === 'Checked against additional literature' || st === 'Discussed with mentor') {
    return { background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid var(--border-accent)' };
  }
  return { background: 'var(--amber-dim)', color: 'var(--amber)', border: '1px solid rgba(255,176,32,0.35)' };
};

export const LiteratureGapTab: React.FC<LiteratureGapTabProps> = ({
  papers,
  papersScreened,
  screeningPct,
  gaps,
  onUpdatePaper,
  onClearPaper,
  onUpsertGap,
  onDeleteGap,
}) => {
  const [filterStatus, setFilterStatus] = useState<'All' | PaperScreeningStatus>('All');
  const [editingPaper, setEditingPaper] = useState<SimplePaperRecord | null>(null);
  const [confirmClearPaper, setConfirmClearPaper] = useState(false);

  const [editingGap, setEditingGap] = useState<ResearchGapItem | null>(null);
  const [confirmDeleteGap, setConfirmDeleteGap] = useState(false);

  const filteredPapers =
    filterStatus === 'All'
      ? papers
      : papers.filter(p => p.status === filterStatus);

  const registeredPapers = papers.filter(p => p.title.trim() !== '');

  const openNextEmptySlot = () => {
    const empty = papers.find(p => !p.title.trim()) || papers[0];
    setConfirmClearPaper(false);
    setEditingPaper({ ...empty, checks: { ...empty.checks } });
  };

  const handleSavePaper = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPaper) return;
    onUpdatePaper(editingPaper.id, {
      ...editingPaper,
      title: editingPaper.title.trim(),
      authorsYear: editingPaper.authorsYear.trim(),
      pdfRef: editingPaper.pdfRef.trim(),
      shortNote: editingPaper.shortNote.trim(),
    });
    setEditingPaper(null);
  };

  const openNewGap = () => {
    setConfirmDeleteGap(false);
    setEditingGap({
      id: `rg-${Date.now()}`,
      title: '',
      description: '',
      supportingPaperIds: [],
      status: 'Candidate gap identified',
    });
  };

  const handleSaveGap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGap || !editingGap.title.trim()) return;
    onUpsertGap({
      ...editingGap,
      title: editingGap.title.trim(),
      description: editingGap.description.trim(),
    });
    setEditingGap(null);
  };

  return (
    <div className="space-y-4">
      {/* ── Section 7: Simple 15 IEEE Paper Screening Grid ─────────────── */}
      <div className="jarvis-card p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen size={15} style={{ color: 'var(--cyan)' }} />
              <h2
                className="font-bold text-[15px]"
                style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                15 IEEE Papers — Simple Registration &amp; Screening
              </h2>
            </div>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Track progress cleanly here; keep detailed paper summaries in your physical notebook.{' '}
              <strong style={{ color: 'var(--cyan)' }}>
                {papersScreened} / 15 papers screened = {screeningPct}%
              </strong>
            </p>
          </div>
          <button onClick={openNextEmptySlot} className="btn btn-primary shrink-0" style={{ fontSize: 11 }}>
            <Plus size={12} /> Register Paper
          </button>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar-track" style={{ height: 5 }}>
          <div
            className="progress-bar-fill"
            style={{ width: `${screeningPct}%`, background: screeningPct === 100 ? 'var(--teal)' : 'var(--cyan)' }}
          />
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...PAPER_STATUS_LIST] as const).map(st => {
            const active = filterStatus === st;
            return (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className="px-2.5 py-1 rounded text-[11px] font-medium"
                style={{
                  background: active ? 'var(--cyan-dim)' : 'var(--bg-elevated)',
                  border: `1px solid ${active ? 'var(--cyan)' : 'var(--border-subtle)'}`,
                  color: active ? 'var(--cyan)' : 'var(--text-secondary)',
                }}
              >
                {st}
              </button>
            );
          })}
        </div>

        {/* 15 Simple Paper Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {filteredPapers.map(paper => {
            const hasTitle = paper.title.trim().length > 0;
            const checksArr = [
              { label: 'Title', ok: paper.checks.titleUnderstood },
              { label: 'Abstract', ok: paper.checks.abstractUnderstood },
              { label: 'Keywords', ok: paper.checks.keywordsIdentified },
              { label: 'Initial', ok: paper.checks.initialAnalysisCompleted },
            ];
            const checksDone = checksArr.filter(c => c.ok).length;

            return (
              <div
                key={paper.id}
                onClick={() => {
                  setConfirmClearPaper(false);
                  setEditingPaper({ ...paper, checks: { ...paper.checks } });
                }}
                className="p-3 rounded-lg cursor-pointer transition-all hover:opacity-95 flex flex-col justify-between min-h-[106px]"
                style={{
                  background: 'var(--bg-elevated)',
                  border: hasTitle ? '1px solid var(--border-accent)' : '1px dashed var(--border)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-mono text-[10px] font-bold" style={{ color: hasTitle ? 'var(--cyan)' : 'var(--text-muted)' }}>
                      Paper #{String(paper.slotNumber).padStart(2, '0')}
                    </span>
                    <span className="badge text-[9px]" style={paperStatusStyle(paper.status)}>
                      {paper.status}
                    </span>
                  </div>
                  <div
                    className="text-[12px] font-semibold leading-snug line-clamp-2"
                    style={{ color: hasTitle ? 'var(--text-primary)' : 'var(--text-disabled)' }}
                  >
                    {hasTitle ? paper.title : 'Empty slot — click to add'}
                  </div>
                  {paper.authorsYear && (
                    <div className="text-[10px] truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {paper.authorsYear}
                    </div>
                  )}
                </div>

                {/* 4 Screening Checkpoints */}
                <div className="pt-2 space-y-1">
                  <div className="grid grid-cols-4 gap-1" title={`${checksDone}/4 screening checks completed`}>
                    {checksArr.map((c, idx) => (
                      <div
                        key={idx}
                        className="h-1.5 rounded-sm"
                        style={{ background: c.ok ? 'var(--teal)' : 'var(--border)' }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[9px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    <span>{checksDone}/4 checks</span>
                    {paper.pdfRef && <span className="truncate max-w-[75px]">PDF ref</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Section 8: Simple Research Gap Tracking ────────────────────── */}
      <div className="jarvis-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              className="font-bold text-[15px] flex items-center gap-2"
              style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <Sparkles size={15} style={{ color: 'var(--amber)' }} />
              Research Gap Candidates
            </h2>
            <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Gaps emerge strictly from reading your actual 15 IEEE papers and checking newer literature.
            </p>
          </div>
          <button onClick={openNewGap} className="btn btn-secondary" style={{ fontSize: 11 }}>
            <Plus size={12} /> Add Gap Candidate
          </button>
        </div>

        {gaps.length === 0 ? (
          <div
            className="text-center py-6 rounded-lg text-[12px]"
            style={{ background: 'var(--bg-elevated)', border: '1px dashed var(--border)', color: 'var(--text-muted)' }}
          >
            No gap candidates yet. Screen your 15 papers first, then log emerging gap candidates here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {gaps.map(gap => (
              <div
                key={gap.id}
                onClick={() => {
                  setConfirmDeleteGap(false);
                  setEditingGap({ ...gap, supportingPaperIds: [...gap.supportingPaperIds] });
                }}
                className="p-3.5 rounded-lg cursor-pointer transition-all hover:opacity-95 space-y-2"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="badge" style={gapStatusStyle(gap.status)}>{gap.status}</span>
                  <Edit3 size={12} style={{ color: 'var(--text-muted)' }} />
                </div>
                <div className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {gap.title}
                </div>
                {gap.description && (
                  <p className="text-[11px] line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {gap.description}
                  </p>
                )}
                {gap.supportingPaperIds.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {gap.supportingPaperIds.map(pid => {
                      const p = papers.find(x => x.id === pid);
                      return (
                        <span
                          key={pid}
                          className="font-mono text-[9px] px-1.5 py-0.5 rounded"
                          style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}
                        >
                          P#{String(p?.slotNumber || '?').padStart(2, '0')}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Lightweight Paper Popup ────────────────────────────────────── */}
      {editingPaper && (
        <div className="jarvis-modal-backdrop" onClick={() => setEditingPaper(null)}>
          <div className="jarvis-modal p-5 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--cyan)' }}>
                  IEEE Paper Slot #{String(editingPaper.slotNumber).padStart(2, '0')}
                </span>
                <h3
                  className="font-bold text-[15px]"
                  style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Register / Screen Paper
                </h3>
              </div>
              <button onClick={() => setEditingPaper(null)} className="btn btn-ghost p-1">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSavePaper} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  Paper Title *
                </label>
                <input
                  autoFocus
                  required
                  className="input"
                  value={editingPaper.title}
                  onChange={e => setEditingPaper(p => (p ? { ...p, title: e.target.value } : p))}
                  placeholder="Enter exact paper title from IEEE PDF..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                    Authors / Year (Optional)
                  </label>
                  <input
                    className="input"
                    value={editingPaper.authorsYear}
                    onChange={e => setEditingPaper(p => (p ? { ...p, authorsYear: e.target.value } : p))}
                    placeholder="e.g., Kumar et al., 2024"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                    Status
                  </label>
                  <select
                    className="input"
                    value={editingPaper.status}
                    onChange={e => setEditingPaper(p => (p ? { ...p, status: e.target.value as PaperScreeningStatus } : p))}
                  >
                    {PAPER_STATUS_LIST.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  PDF File Ref / URL (Optional)
                </label>
                <input
                  className="input font-mono"
                  value={editingPaper.pdfRef}
                  onChange={e => setEditingPaper(p => (p ? { ...p, pdfRef: e.target.value } : p))}
                  placeholder="e.g., paper_03.pdf or IEEE URL"
                />
              </div>

              {/* Exact 4 Screening Checkpoints */}
              <div
                className="p-3 rounded-lg space-y-2"
                style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
              >
                <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--cyan)' }}>
                  Screening Checkpoints
                </div>
                {(
                  [
                    { key: 'titleUnderstood', label: '1. Title understood' },
                    { key: 'abstractUnderstood', label: '2. Abstract understood' },
                    { key: 'keywordsIdentified', label: '3. Keywords identified' },
                    { key: 'initialAnalysisCompleted', label: '4. Initial analysis completed' },
                  ] as const
                ).map(item => (
                  <label key={item.key} className="flex items-center gap-2 text-[12px] cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                    <input
                      type="checkbox"
                      checked={editingPaper.checks[item.key]}
                      onChange={e =>
                        setEditingPaper(p =>
                          p ? { ...p, checks: { ...p.checks, [item.key]: e.target.checked } } : p
                        )
                      }
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  Physical Notebook Reference / 1-Line Pointer (Optional)
                </label>
                <input
                  className="input"
                  value={editingPaper.shortNote}
                  onChange={e => setEditingPaper(p => (p ? { ...p, shortNote: e.target.value } : p))}
                  placeholder="e.g., Detailed notes in Notebook p. 14"
                />
              </div>

              <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div>
                  {editingPaper.title.trim() && (
                    confirmClearPaper ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onClearPaper(editingPaper.id);
                            setEditingPaper(null);
                          }}
                          className="btn btn-danger text-[11px]"
                        >
                          Confirm Clear
                        </button>
                        <button type="button" onClick={() => setConfirmClearPaper(false)} className="btn btn-ghost text-[11px]">No</button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmClearPaper(true)}
                        className="btn btn-ghost text-[11px]"
                        style={{ color: 'var(--red)' }}
                      >
                        <Trash2 size={12} /> Clear Slot
                      </button>
                    )
                  )}
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setEditingPaper(null)} className="btn btn-ghost">Cancel</button>
                  <button type="submit" className="btn btn-primary"><Check size={12} /> Save</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Simple Research Gap Modal ──────────────────────────────────── */}
      {editingGap && (
        <div className="jarvis-modal-backdrop" onClick={() => setEditingGap(null)}>
          <div className="jarvis-modal p-5 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[15px]" style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}>
                Research Gap Candidate
              </h3>
              <button onClick={() => setEditingGap(null)} className="btn btn-ghost p-1"><X size={16} /></button>
            </div>

            <form onSubmit={handleSaveGap} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  Gap Statement *
                </label>
                <input
                  autoFocus
                  required
                  className="input"
                  value={editingGap.title}
                  onChange={e => setEditingGap(g => (g ? { ...g, title: e.target.value } : g))}
                  placeholder="Emerging candidate gap..."
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  Verification Stage
                </label>
                <select
                  className="input"
                  value={editingGap.status}
                  onChange={e => setEditingGap(g => (g ? { ...g, status: e.target.value as GapStageStatus } : g))}
                >
                  {GAP_STAGE_LIST.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  Short Description (Optional)
                </label>
                <textarea
                  className="input"
                  rows={2}
                  value={editingGap.description}
                  onChange={e => setEditingGap(g => (g ? { ...g, description: e.target.value } : g))}
                  placeholder="Optional quick context (details stay in physical notes)..."
                />
              </div>

              {registeredPapers.length > 0 && (
                <div className="p-2.5 rounded-lg space-y-1.5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                    Supporting Registered Papers
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {registeredPapers.map(p => {
                      const active = editingGap.supportingPaperIds.includes(p.id);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() =>
                            setEditingGap(g =>
                              g
                                ? {
                                    ...g,
                                    supportingPaperIds: active
                                      ? g.supportingPaperIds.filter(id => id !== p.id)
                                      : [...g.supportingPaperIds, p.id],
                                  }
                                : g
                            )
                          }
                          className="font-mono text-[10px] px-2 py-0.5 rounded"
                          style={{
                            background: active ? 'var(--cyan-dim)' : 'var(--bg-card)',
                            color: active ? 'var(--cyan)' : 'var(--text-muted)',
                            border: `1px solid ${active ? 'var(--cyan)' : 'var(--border)'}`,
                          }}
                        >
                          P#{String(p.slotNumber).padStart(2, '0')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div>
                  {gaps.some(g => g.id === editingGap.id) && (
                    confirmDeleteGap ? (
                      <div className="flex items-center gap-1.5">
                        <button type="button" onClick={() => { onDeleteGap(editingGap.id); setEditingGap(null); }} className="btn btn-danger text-[11px]">Delete</button>
                        <button type="button" onClick={() => setConfirmDeleteGap(false)} className="btn btn-ghost text-[11px]">No</button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => setConfirmDeleteGap(true)} className="btn btn-ghost text-[11px]" style={{ color: 'var(--red)' }}>
                        <Trash2 size={12} /> Delete
                      </button>
                    )
                  )}
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setEditingGap(null)} className="btn btn-ghost">Cancel</button>
                  <button type="submit" className="btn btn-primary"><CheckCircle2 size={12} /> Save Gap</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

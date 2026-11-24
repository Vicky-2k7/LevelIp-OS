import React, { useState, useMemo } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { DsaProblem, DsaTopic } from '../../types/roadmap';
import {
  Code, Database, Target, Plus, Edit3, Trash2,
  Filter, Search, X, ChevronDown, ChevronUp,
  CheckCircle2, AlertCircle, ExternalLink, Minus
} from 'lucide-react';

// ── Color helpers ──────────────────────────────────────────────────────────────

const difficultyStyle = (d: DsaProblem['difficulty']): { color: string; bg: string } => {
  if (d === 'Easy')   return { color: 'var(--accent)',  bg: 'var(--accent-dim)' };
  if (d === 'Medium') return { color: 'var(--warn)',    bg: 'rgba(245,158,11,0.12)' };
  return                     { color: 'var(--error)',   bg: 'rgba(239,68,68,0.12)' };
};

const statusStyle = (s: DsaProblem['status']): { color: string; bg: string } => {
  switch (s) {
    case 'solved':          return { color: 'var(--accent)',  bg: 'var(--accent-dim)' };
    case 'attempted':       return { color: 'var(--info)',    bg: 'rgba(59,130,246,0.12)' };
    case 'needs-revision':  return { color: 'var(--warn)',    bg: 'rgba(245,158,11,0.12)' };
    default:                return { color: 'var(--text-muted)', bg: 'var(--bg-elevated)' };
  }
};

const platformStyle = (p: DsaProblem['platform']): { color: string } => {
  switch (p) {
    case 'LeetCode':      return { color: 'var(--warn)' };
    case 'Codeforces':    return { color: 'var(--info)' };
    case 'HackerRank':    return { color: 'var(--accent)' };
    case 'GeeksForGeeks': return { color: 'var(--teal)' };
    default:              return { color: 'var(--text-muted)' };
  }
};

const TOPICS_SUGGESTIONS = [
  'Arrays', 'Strings', 'Trees', 'Graphs', 'DP', 'Greedy',
  'Backtracking', 'Binary Search', 'Heap', 'Stack', 'LinkedList', 'Two Pointers',
  'Sliding Window', 'Recursion', 'Sorting', 'Hashing', 'Math', 'Bit Manipulation'
];

// ── Empty problem template ─────────────────────────────────────────────────────

const emptyForm = (): Omit<DsaProblem, 'id'> => ({
  title: '',
  platform: 'LeetCode',
  difficulty: 'Medium',
  topic: '',
  url: '',
  status: 'to-do',
  language: 'C++',
  solvedDate: '',
  timeMinutes: undefined,
  mistakeNotes: '',
  keyInsight: '',
  nextRevisionDate: '',
  revisionIntervalDays: undefined,
});

// ── Problem Form (shared for add + edit) ───────────────────────────────────────

interface ProblemFormProps {
  initial: Omit<DsaProblem, 'id'>;
  onSave: (p: Omit<DsaProblem, 'id'>) => void;
  onCancel: () => void;
  title: string;
}

const ProblemForm: React.FC<ProblemFormProps> = ({ initial, onSave, onCancel, title }) => {
  const [form, setForm] = useState(initial);
  const [topicInput, setTopicInput] = useState(initial.topic);
  const [showTopicSugg, setShowTopicSugg] = useState(false);

  const set = (field: keyof typeof form, value: unknown) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const filteredSugg = TOPICS_SUGGESTIONS.filter(t =>
    t.toLowerCase().includes(topicInput.toLowerCase()) && t !== topicInput
  );

  const inputStyle: React.CSSProperties = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: 6,
    padding: '6px 10px',
    fontSize: 13,
    width: '100%',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-muted)',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  };

  return (
    <div
      className="rounded-lg p-5"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold" style={{ color: 'var(--text-primary)', fontSize: 15 }}>{title}</h3>
        <button onClick={onCancel} style={{ color: 'var(--text-muted)' }} className="p-1 rounded hover:opacity-70">
          <X size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Title */}
        <div className="md:col-span-2">
          <label style={labelStyle}>Problem Title *</label>
          <input
            style={inputStyle}
            value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="e.g. Two Sum"
          />
        </div>

        {/* Platform */}
        <div>
          <label style={labelStyle}>Platform</label>
          <select style={inputStyle} value={form.platform} onChange={e => set('platform', e.target.value)}>
            {(['LeetCode', 'Codeforces', 'HackerRank', 'GeeksForGeeks', 'Other'] as const).map(p =>
              <option key={p} value={p}>{p}</option>
            )}
          </select>
        </div>

        {/* Difficulty */}
        <div>
          <label style={labelStyle}>Difficulty</label>
          <select style={inputStyle} value={form.difficulty} onChange={e => set('difficulty', e.target.value)}>
            {(['Easy', 'Medium', 'Hard'] as const).map(d =>
              <option key={d} value={d}>{d}</option>
            )}
          </select>
        </div>

        {/* Topic */}
        <div className="relative">
          <label style={labelStyle}>Topic</label>
          <input
            style={inputStyle}
            value={topicInput}
            onChange={e => { setTopicInput(e.target.value); set('topic', e.target.value); setShowTopicSugg(true); }}
            onFocus={() => setShowTopicSugg(true)}
            onBlur={() => setTimeout(() => setShowTopicSugg(false), 150)}
            placeholder="e.g. Arrays"
          />
          {showTopicSugg && filteredSugg.length > 0 && (
            <div
              className="absolute z-20 mt-1 rounded-md shadow-lg overflow-auto"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', maxHeight: 160, top: '100%', width: '100%' }}
            >
              {filteredSugg.map(s => (
                <button
                  key={s}
                  className="w-full text-left px-3 py-1.5 text-sm hover:opacity-80"
                  style={{ color: 'var(--text-primary)', fontSize: 12 }}
                  onMouseDown={() => { setTopicInput(s); set('topic', s); setShowTopicSugg(false); }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status */}
        <div>
          <label style={labelStyle}>Status</label>
          <select style={inputStyle} value={form.status} onChange={e => set('status', e.target.value)}>
            {(['to-do', 'attempted', 'solved', 'needs-revision'] as const).map(s =>
              <option key={s} value={s}>{s}</option>
            )}
          </select>
        </div>

        {/* Language */}
        <div>
          <label style={labelStyle}>Language</label>
          <select style={inputStyle} value={form.language} onChange={e => set('language', e.target.value)}>
            {(['C++', 'Python', 'Both'] as const).map(l =>
              <option key={l} value={l}>{l}</option>
            )}
          </select>
        </div>

        {/* URL */}
        <div>
          <label style={labelStyle}>URL (optional)</label>
          <input
            style={inputStyle}
            value={form.url ?? ''}
            onChange={e => set('url', e.target.value)}
            placeholder="https://leetcode.com/problems/..."
          />
        </div>

        {/* Solved Date */}
        <div>
          <label style={labelStyle}>Solved Date</label>
          <input
            type="date"
            style={inputStyle}
            value={form.solvedDate ?? ''}
            onChange={e => set('solvedDate', e.target.value)}
          />
        </div>

        {/* Time */}
        <div>
          <label style={labelStyle}>Time Spent (mins)</label>
          <input
            type="number"
            style={inputStyle}
            value={form.timeMinutes ?? ''}
            onChange={e => set('timeMinutes', e.target.value ? Number(e.target.value) : undefined)}
            placeholder="e.g. 25"
            min={0}
          />
        </div>

        {/* Key Insight */}
        <div className="md:col-span-2">
          <label style={labelStyle}>Key Insight</label>
          <textarea
            style={{ ...inputStyle, resize: 'vertical' }}
            rows={2}
            value={form.keyInsight ?? ''}
            onChange={e => set('keyInsight', e.target.value)}
            placeholder="The core idea / algorithm pattern used..."
          />
        </div>

        {/* Mistake Notes */}
        <div className="md:col-span-2">
          <label style={labelStyle}>Mistake Notes</label>
          <textarea
            style={{ ...inputStyle, resize: 'vertical' }}
            rows={2}
            value={form.mistakeNotes ?? ''}
            onChange={e => set('mistakeNotes', e.target.value)}
            placeholder="What went wrong? What to avoid next time?"
          />
        </div>

        {/* Next revision */}
        <div>
          <label style={labelStyle}>Next Revision Date</label>
          <input
            type="date"
            style={inputStyle}
            value={form.nextRevisionDate ?? ''}
            onChange={e => set('nextRevisionDate', e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-5">
        <button
          onClick={onCancel}
          className="px-4 py-2 rounded-md text-sm font-medium transition-opacity hover:opacity-70"
          style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
        >
          Cancel
        </button>
        <button
          onClick={() => { if (form.title.trim()) onSave({ ...form, topic: topicInput }); }}
          className="px-4 py-2 rounded-md text-sm font-semibold transition-opacity hover:opacity-85"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          Save Problem
        </button>
      </div>
    </div>
  );
};

// ── Topic Card ─────────────────────────────────────────────────────────────────

const TopicCard: React.FC<{ topic: DsaTopic; onIncrement: (id: string, delta: number) => void }> = ({ topic, onIncrement }) => {
  const pct = topic.targetCount > 0 ? Math.min((topic.solvedCount / topic.targetCount) * 100, 100) : 0;
  const diffColor = topic.difficulty === 'Easy' ? 'var(--accent)' : topic.difficulty === 'Medium' ? 'var(--warn)' : 'var(--error)';
  return (
    <div
      className="rounded-lg p-3 flex flex-col gap-2"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
    >
      <div className="flex items-center justify-between">
        <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{topic.name}</span>
        <span className="text-xs font-semibold px-1.5 py-0.5 rounded" style={{ color: diffColor, background: `${diffColor}18`, fontSize: 10 }}>
          {topic.difficulty}
        </span>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
          <span>{topic.solvedCount} solved</span>
          <span>target: {topic.targetCount}</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: pct >= 100 ? 'var(--accent)' : 'var(--accent)' }}
          />
        </div>
      </div>

      {/* Patterns */}
      {topic.commonPatterns.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {topic.commonPatterns.slice(0, 3).map(p => (
            <span key={p} className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
              {p}
            </span>
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between mt-1">
        <button
          onClick={() => onIncrement(topic.id, -1)}
          disabled={topic.solvedCount === 0}
          className="w-6 h-6 rounded flex items-center justify-center transition-opacity hover:opacity-70 disabled:opacity-30"
          style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
        >
          <Minus size={12} />
        </button>
        <span className="font-bold tabnum" style={{ color: 'var(--accent)', fontSize: 14 }}>{topic.solvedCount}</span>
        <button
          onClick={() => onIncrement(topic.id, 1)}
          className="w-6 h-6 rounded flex items-center justify-center transition-opacity hover:opacity-70"
          style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
        >
          <Plus size={12} />
        </button>
      </div>
    </div>
  );
};

// ── Main View ──────────────────────────────────────────────────────────────────

export const DsaPracticeView: React.FC = () => {
  const { dsaProblems, addDsaProblem, updateDsaProblem, deleteDsaProblem, dsaTopics, incrementDsaSolved } = useRoadmap();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProblem, setEditingProblem] = useState<DsaProblem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showTopics, setShowTopics] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterTopic, setFilterTopic] = useState<string>('all');
  const [filterPlatform, setFilterPlatform] = useState<string>('all');

  // Stats
  const stats = useMemo(() => ({
    total: dsaProblems.length,
    solved: dsaProblems.filter(p => p.status === 'solved').length,
    needsRevision: dsaProblems.filter(p => p.status === 'needs-revision').length,
    easy: dsaProblems.filter(p => p.difficulty === 'Easy').length,
    medium: dsaProblems.filter(p => p.difficulty === 'Medium').length,
    hard: dsaProblems.filter(p => p.difficulty === 'Hard').length,
  }), [dsaProblems]);

  const uniqueTopics = useMemo(() =>
    [...new Set(dsaProblems.map(p => p.topic).filter(Boolean))].sort(),
    [dsaProblems]
  );

  const filtered = useMemo(() => {
    return dsaProblems.filter(p => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.topic.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterStatus !== 'all' && p.status !== filterStatus) return false;
      if (filterDifficulty !== 'all' && p.difficulty !== filterDifficulty) return false;
      if (filterTopic !== 'all' && p.topic !== filterTopic) return false;
      if (filterPlatform !== 'all' && p.platform !== filterPlatform) return false;
      return true;
    });
  }, [dsaProblems, search, filterStatus, filterDifficulty, filterTopic, filterPlatform]);

  const selectStyle: React.CSSProperties = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 6,
    padding: '5px 8px',
    fontSize: 12,
    outline: 'none',
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="p-1.5 rounded-lg" style={{ background: 'var(--accent-dim)', border: '1px solid var(--border-accent)' }}>
              <Code size={16} style={{ color: 'var(--accent)' }} />
            </div>
            <h1 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 22 }}>DSA Practice Tracker</h1>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Log and review every problem you solve. Track patterns and progress.</p>
        </div>
        <button
          onClick={() => { setShowAddForm(p => !p); setEditingProblem(null); }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-opacity hover:opacity-85 shrink-0"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          <Plus size={15} />
          Log Problem
        </button>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {[
          { label: 'Total', value: stats.total, color: 'var(--text-primary)' },
          { label: 'Solved', value: stats.solved, color: 'var(--accent)' },
          { label: 'Review', value: stats.needsRevision, color: 'var(--warn)' },
          { label: 'Easy', value: stats.easy, color: 'var(--accent)' },
          { label: 'Medium', value: stats.medium, color: 'var(--warn)' },
          { label: 'Hard', value: stats.hard, color: 'var(--error)' },
        ].map(s => (
          <div key={s.label} className="rounded-lg p-2.5 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
            <div className="font-bold tabnum" style={{ color: s.color, fontSize: 18 }}>{s.value}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Add Form */}
      {showAddForm && !editingProblem && (
        <ProblemForm
          title="Log New Problem"
          initial={emptyForm()}
          onSave={p => { addDsaProblem(p); setShowAddForm(false); }}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {/* Edit Form (modal overlay) */}
      {editingProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl" style={{ background: 'var(--bg-app)' }}>
            <div className="p-4">
              <ProblemForm
                title="Edit Problem"
                initial={editingProblem}
                onSave={p => { updateDsaProblem({ ...editingProblem, ...p }); setEditingProblem(null); }}
                onCancel={() => setEditingProblem(null)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Topic Progress */}
      <div>
        <button
          className="flex items-center gap-2 mb-3 hover:opacity-70 transition-opacity"
          onClick={() => setShowTopics(p => !p)}
        >
          <Database size={14} style={{ color: 'var(--text-muted)' }} />
          <h2 className="font-semibold text-sm" style={{ color: 'var(--text-secondary)' }}>Topic Progress</h2>
          {showTopics ? <ChevronUp size={13} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={13} style={{ color: 'var(--text-muted)' }} />}
        </button>
        {showTopics && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {dsaTopics.map(topic => (
              <TopicCard key={topic.id} topic={topic} onIncrement={incrementDsaSolved} />
            ))}
          </div>
        )}
      </div>

      {/* Problem Log */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target size={14} style={{ color: 'var(--text-muted)' }} />
            <h2 className="font-semibold text-sm" style={{ color: 'var(--text-secondary)' }}>
              Problem Log
              <span className="ml-2 tabnum" style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: 12 }}>
                {filtered.length} / {dsaProblems.length}
              </span>
            </h2>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4 p-3 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
          <div className="flex items-center gap-1.5 flex-1 min-w-[160px]">
            <Search size={13} style={{ color: 'var(--text-muted)' }} />
            <input
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: 13,
                width: '100%',
              }}
              placeholder="Search title or topic..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} style={{ color: 'var(--text-muted)' }}>
                <X size={12} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <select style={selectStyle} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="all">All Status</option>
              <option value="to-do">To-do</option>
              <option value="attempted">Attempted</option>
              <option value="solved">Solved</option>
              <option value="needs-revision">Needs Revision</option>
            </select>
            <select style={selectStyle} value={filterDifficulty} onChange={e => setFilterDifficulty(e.target.value)}>
              <option value="all">All Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <select style={selectStyle} value={filterTopic} onChange={e => setFilterTopic(e.target.value)}>
              <option value="all">All Topics</option>
              {uniqueTopics.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select style={selectStyle} value={filterPlatform} onChange={e => setFilterPlatform(e.target.value)}>
              <option value="all">All Platforms</option>
              {(['LeetCode', 'Codeforces', 'HackerRank', 'GeeksForGeeks', 'Other'] as const).map(p =>
                <option key={p} value={p}>{p}</option>
              )}
            </select>
          </div>
        </div>

        {/* Problem list */}
        {filtered.length === 0 ? (
          <div className="text-center py-12 rounded-lg" style={{ border: '2px dashed var(--border)', color: 'var(--text-muted)' }}>
            <Code size={32} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>
              {dsaProblems.length === 0 ? 'No problems logged yet' : 'No problems match your filters'}
            </p>
            <p style={{ fontSize: 13 }}>
              {dsaProblems.length === 0 ? 'Click "Log Problem" to add your first DSA problem.' : 'Try adjusting the filters above.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(prob => {
              const diff = difficultyStyle(prob.difficulty);
              const stat = statusStyle(prob.status);
              const plat = platformStyle(prob.platform);
              const isDeleting = deletingId === prob.id;

              return (
                <div
                  key={prob.id}
                  className="rounded-lg p-3 flex flex-wrap sm:flex-nowrap items-start sm:items-center gap-3 transition-all"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                >
                  {/* Status icon */}
                  <div className="shrink-0 mt-0.5">
                    {prob.status === 'solved'
                      ? <CheckCircle2 size={15} style={{ color: 'var(--accent)' }} />
                      : <AlertCircle size={15} style={{ color: prob.status === 'needs-revision' ? 'var(--warn)' : 'var(--text-muted)' }} />
                    }
                  </div>

                  {/* Title + platform + topic */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="font-medium text-sm truncate max-w-[280px]"
                        style={{ color: 'var(--text-primary)' }}
                        title={prob.title}
                      >
                        {prob.title}
                      </span>
                      {prob.url && (
                        <a href={prob.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span style={{ color: plat.color, fontSize: 11, fontWeight: 600 }}>{prob.platform}</span>
                      {prob.topic && (
                        <span
                          className="px-1.5 py-0.5 rounded text-[10px]"
                          style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                        >
                          {prob.topic}
                        </span>
                      )}
                      {prob.language && (
                        <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{prob.language}</span>
                      )}
                    </div>
                    {prob.keyInsight && (
                      <p className="mt-1 truncate max-w-[400px]" style={{ color: 'var(--text-muted)', fontSize: 11 }}>
                        💡 {prob.keyInsight}
                      </p>
                    )}
                  </div>

                  {/* Badges */}
                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <span
                      className="px-2 py-0.5 rounded text-[11px] font-semibold"
                      style={{ color: diff.color, background: diff.bg }}
                    >
                      {prob.difficulty}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-[11px] font-semibold"
                      style={{ color: stat.color, background: stat.bg }}
                    >
                      {prob.status}
                    </span>
                    {prob.solvedDate && (
                      <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>{prob.solvedDate}</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    {isDeleting ? (
                      <>
                        <button
                          onClick={() => { deleteDsaProblem(prob.id); setDeletingId(null); }}
                          className="px-2 py-1 rounded text-xs font-semibold hover:opacity-80"
                          style={{ background: 'rgba(239,68,68,0.15)', color: 'var(--error)', border: '1px solid rgba(239,68,68,0.3)' }}
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setDeletingId(null)}
                          className="p-1 rounded hover:opacity-70"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <X size={13} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => { setEditingProblem(prob); setShowAddForm(false); }}
                          className="p-1.5 rounded hover:opacity-70 transition-opacity"
                          style={{ color: 'var(--text-muted)' }}
                          title="Edit"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => setDeletingId(prob.id)}
                          className="p-1.5 rounded hover:opacity-70 transition-opacity"
                          style={{ color: 'var(--text-muted)' }}
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

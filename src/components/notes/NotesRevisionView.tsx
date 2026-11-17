import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { RevisionNote } from '../../types/roadmap';
import { RotateCcw, Plus, Trash2, Star, Search, Clock, X } from 'lucide-react';

export const NotesRevisionView: React.FC = () => {
  const { revisionNotes, addRevisionNote, updateRevisionNote, deleteRevisionNote } = useRoadmap();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [newNoteModalOpen, setNewNoteModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('Python, Syntax');
  const [newInterval, setNewInterval] = useState(7);

  const allTags = Array.from(new Set(revisionNotes.flatMap(n => n.tags)));

  const filteredNotes = revisionNotes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'all' || note.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    const tagsArray = newTags.split(',').map(t => t.trim()).filter(Boolean);
    const today = new Date().toISOString().split('T')[0];
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + newInterval);
    addRevisionNote({
      title: newTitle.trim(),
      skillId: 'custom',
      content: newContent.trim(),
      tags: tagsArray,
      lastRevised: today,
      nextRevision: nextDate.toISOString().split('T')[0],
      intervalDays: newInterval,
      masteryLevel: 3
    });
    setNewTitle(''); setNewContent(''); setNewNoteModalOpen(false);
  };

  const handleUpdateMastery = (note: RevisionNote, level: 1 | 2 | 3 | 4 | 5) => {
    const nextInterval = level >= 4 ? note.intervalDays * 2 : Math.max(3, Math.floor(note.intervalDays / 2));
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + nextInterval);
    updateRevisionNote({
      ...note,
      masteryLevel: level,
      intervalDays: nextInterval,
      lastRevised: new Date().toISOString().split('T')[0],
      nextRevision: nextDate.toISOString().split('T')[0]
    });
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

  const tagBtn = (active: boolean): React.CSSProperties => ({
    background: active ? 'var(--accent-dim)' : 'var(--bg-elevated)',
    border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border)'}`,
    color: active ? 'var(--accent)' : 'var(--text-muted)',
    borderRadius: 5,
    padding: '3px 10px',
    fontSize: 11,
    fontFamily: 'monospace',
    fontWeight: active ? 600 : 400,
    cursor: 'pointer',
    transition: 'all 0.1s',
  });

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header */}
      <div className="rounded-lg p-5" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <RotateCcw size={18} style={{ color: 'var(--accent)' }} />
              <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 22 }}>Notes &amp; Spaced Revision</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.6, maxWidth: 500 }}>
              Retain critical syntax, DSA invariants, and CS core facts using spaced repetition intervals.
            </p>
          </div>
          <button
            onClick={() => setNewNoteModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-opacity hover:opacity-85 shrink-0"
            style={{ background: 'var(--accent)', color: '#fff' }}
          >
            <Plus size={14} />
            Create Revision Card
          </button>
        </div>

        {/* Search & Filter */}
        <div className="mt-4 pt-4 flex flex-wrap items-center justify-between gap-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div
            className="relative flex-1 min-w-[240px] max-w-md flex items-center gap-2 px-3 rounded-lg"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
          >
            <Search size={13} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search concepts, code, or notes..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: 13, width: '100%', padding: '7px 0' }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} style={{ color: 'var(--text-muted)' }}><X size={12} /></button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>Tag:</span>
            <button style={tagBtn(selectedTag === 'all')} onClick={() => setSelectedTag('all')}>All</button>
            {allTags.map(tag => (
              <button key={tag} style={tagBtn(selectedTag === tag)} onClick={() => setSelectedTag(tag)}>#{tag}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-16 rounded-lg" style={{ border: '2px dashed var(--border)', color: 'var(--text-muted)' }}>
          <RotateCcw size={32} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>No revision cards yet</p>
          <p style={{ fontSize: 13 }}>Click "Create Revision Card" to add your first note.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="rounded-lg p-4 flex flex-col justify-between space-y-3 transition-all"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="font-mono font-semibold text-[10px] px-2 py-0.5 rounded"
                    style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--warn)', border: '1px solid rgba(245,158,11,0.3)' }}
                  >
                    {note.intervalDays}d Interval
                  </span>
                  <span className="font-mono text-[10px] flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Clock size={11} style={{ color: 'var(--accent)' }} />
                    Due: {note.nextRevision}
                  </span>
                </div>

                <h3 className="font-bold leading-snug" style={{ color: 'var(--text-primary)', fontSize: 14 }}>{note.title}</h3>

                {/* Content */}
                <div
                  className="mt-2.5 p-3 rounded-lg font-mono whitespace-pre-wrap leading-relaxed overflow-y-auto"
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    fontSize: 12,
                    maxHeight: 180,
                  }}
                >
                  {note.content}
                </div>

                {/* Tags */}
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {note.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                      style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Spaced repetition controls */}
              <div className="pt-3 flex items-center justify-between" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div>
                  <span className="font-mono text-[10px] block mb-1" style={{ color: 'var(--text-muted)' }}>Recall Mastery:</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleUpdateMastery(note, star as any)}
                        className="p-0.5 rounded transition-opacity hover:opacity-70"
                        title={`Rate ${star} / 5`}
                      >
                        <Star
                          size={15}
                          style={{ color: star <= note.masteryLevel ? 'var(--warn)' : 'var(--border)' }}
                          fill={star <= note.masteryLevel ? 'var(--warn)' : 'none'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => deleteRevisionNote(note.id)}
                  className="p-1.5 rounded transition-opacity hover:opacity-70"
                  style={{ color: 'var(--text-muted)' }}
                  title="Delete note"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Note Modal */}
      {newNoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-lg rounded-xl p-5 shadow-2xl space-y-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 16 }}>Create Revision Flashcard</h3>
              <button onClick={() => setNewNoteModalOpen(false)} style={{ color: 'var(--text-muted)' }}><X size={16} /></button>
            </div>
            <form onSubmit={handleCreateNote} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Concept Title</label>
                <input type="text" required placeholder="e.g. Kadane's Algorithm Invariant" value={newTitle} onChange={e => setNewTitle(e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Summary / Code Note</label>
                <textarea rows={4} required placeholder="Enter core notes, code snippets, or interview pitfalls..." value={newContent} onChange={e => setNewContent(e.target.value)} style={{ ...inputStyle, resize: 'none', fontFamily: 'monospace', lineHeight: 1.6 }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Tags (comma-separated)</label>
                  <input type="text" placeholder="Python, OOP, FastIO" value={newTags} onChange={e => setNewTags(e.target.value)} style={{ ...inputStyle, fontFamily: 'monospace' }} />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase mb-1.5" style={{ color: 'var(--text-muted)' }}>Initial Interval (Days)</label>
                  <select value={newInterval} onChange={e => setNewInterval(Number(e.target.value))} style={inputStyle}>
                    <option value={1}>1 Day</option>
                    <option value={3}>3 Days</option>
                    <option value={7}>7 Days (Weekly)</option>
                    <option value={14}>14 Days (Biweekly)</option>
                    <option value={30}>30 Days (Monthly)</option>
                  </select>
                </div>
              </div>
              <div className="pt-1 flex justify-end gap-2">
                <button type="button" onClick={() => setNewNoteModalOpen(false)} className="px-4 py-2 text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--text-muted)' }}>
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg font-bold text-sm transition-opacity hover:opacity-85" style={{ background: 'var(--accent)', color: '#fff' }}>
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

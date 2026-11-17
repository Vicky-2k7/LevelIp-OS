import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { MilestoneStatus } from '../../types/roadmap';
import {
  Briefcase, Code2, BookOpen, Wrench, CheckCircle2, Circle,
  Zap, Pause, Ban, ExternalLink,
  BarChart2, Target, Award, GitBranch, Cpu, Database,
  Globe, Box, Server, Terminal, Check,
} from 'lucide-react';
import { ProgressBar } from '../common/ProgressBar';

// ─── Shared helpers ──────────────────────────────────────────────────────────

const statusIcon = (s: MilestoneStatus) => {
  if (s === 'completed') return <CheckCircle2 size={13} style={{ color: 'var(--accent)' }} />;
  if (s === 'ongoing')   return <Zap size={13} style={{ color: 'var(--warn)' }} />;
  if (s === 'postponed') return <Pause size={13} style={{ color: 'var(--text-muted)' }} />;
  if (s === 'blocked')   return <Ban size={13} style={{ color: 'var(--error)' }} />;
  return <Circle size={13} style={{ color: 'var(--border)' }} />;
};

const statusColor = (s: MilestoneStatus) => {
  if (s === 'completed') return 'var(--accent)';
  if (s === 'ongoing')   return 'var(--warn)';
  if (s === 'blocked')   return 'var(--error)';
  return 'var(--text-muted)';
};

const cardBase: React.CSSProperties = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 10,
  padding: 16,
};

const sectionHeader = (icon: React.ReactNode, title: string, subtitle?: string) => (
  <div className="flex items-start gap-2.5 mb-4">
    <div style={{ marginTop: 2, flexShrink: 0 }}>{icon}</div>
    <div>
      <div className="font-bold" style={{ fontSize: 15, color: 'var(--text-primary)' }}>{title}</div>
      {subtitle && <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{subtitle}</div>}
    </div>
  </div>
);

// ─── Section A: DSA Interview Preparation ────────────────────────────────────

const DSASection: React.FC = () => {
  const { dsaProblems, dsaTopics, setCurrentView } = useRoadmap();

  const solved    = dsaProblems.filter(p => p.status === 'solved').length;
  const attempted = dsaProblems.filter(p => p.status === 'attempted').length;
  const needsRev  = dsaProblems.filter(p => p.status === 'needs-revision').length;
  const total     = dsaProblems.length;

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const revisionDue = dsaProblems.filter(
    p => p.nextRevisionDate && p.nextRevisionDate <= today && p.status === 'needs-revision'
  ).length;

  // Topic-wise breakdown from dsaTopics
  const topicData = dsaTopics.map(t => ({
    name: t.name,
    solved: t.solvedCount,
    target: t.targetCount,
    pct: Math.round((t.solvedCount / (t.targetCount || 1)) * 100),
    difficulty: t.difficulty,
  }));

  return (
    <div style={cardBase}>
      {sectionHeader(
        <Code2 size={15} style={{ color: '#f59e0b' }} />,
        'DSA Interview Preparation',
        'Linked from your DSA Practice tracker'
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {[
          { label: 'Solved',      value: solved,    color: 'var(--accent)' },
          { label: 'Attempted',   value: attempted, color: 'var(--info)' },
          { label: 'Needs Rev.',  value: needsRev,  color: 'var(--warn)' },
          { label: 'Due Today',   value: revisionDue, color: revisionDue > 0 ? '#ef4444' : 'var(--text-muted)' },
        ].map(s => (
          <div key={s.label} className="rounded p-2.5 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="font-bold font-mono tabnum" style={{ fontSize: 18, color: s.color }}>{s.value}</div>
            <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Topic-wise compact list */}
      <div className="space-y-2 mb-3">
        <div className="text-[11px] font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>
          Topic-wise progress ({total} problems tracked)
        </div>
        {topicData.length > 0 ? topicData.map(t => (
          <div key={t.name}>
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{t.name}</span>
              <span className="text-[10px] font-mono tabnum" style={{ color: 'var(--text-muted)' }}>{t.solved}/{t.target}</span>
            </div>
            <ProgressBar value={t.pct} height={3} variant={t.pct >= 70 ? 'accent' : t.pct >= 40 ? 'warn' : 'danger'} />
          </div>
        )) : (
          <div className="text-[12px] py-4 text-center" style={{ color: 'var(--text-muted)' }}>
            No topics configured yet. Add problems in DSA Practice.
          </div>
        )}
      </div>

      <button
        onClick={() => setCurrentView('dsa')}
        className="btn btn-secondary w-full"
        style={{ fontSize: 12, justifyContent: 'center' }}
      >
        <BarChart2 size={13} /> Open DSA Practice Tracker
      </button>
    </div>
  );
};

// ─── Section B: Core CS Interview Preparation ────────────────────────────────

const CS_MILESTONES = [
  { label: 'OOP & SOLID',       trackId: 'track3-core-cs', milestoneId: 'oop-jun-2027',      icon: <Cpu size={12} /> },
  { label: 'SQL Mastery',        trackId: 'track3-core-cs', milestoneId: 'sql-jul-2027',      icon: <Database size={12} /> },
  { label: 'DBMS',               trackId: 'track3-core-cs', milestoneId: 'dbms-aug-2027',     icon: <Database size={12} /> },
  { label: 'Operating Systems',  trackId: 'track3-core-cs', milestoneId: 'os-sep-2027',       icon: <Terminal size={12} /> },
  { label: 'Computer Networks',  trackId: 'track3-core-cs', milestoneId: 'cn-oct-2027',       icon: <Globe size={12} /> },
  { label: 'CS Interview Prep',  trackId: 'track3-core-cs', milestoneId: 'cs-revise-nov-2027',icon: <Target size={12} /> },
];

const CoreCSSection: React.FC = () => {
  const { careerTracks, setCurrentView } = useRoadmap();
  const track = careerTracks.find(t => t.id === 'track3-core-cs');

  return (
    <div style={cardBase}>
      {sectionHeader(
        <BookOpen size={15} style={{ color: 'var(--accent)' }} />,
        'Core CS Interview Preparation',
        'Linked from Track B — CS Fundamentals & Placement'
      )}

      <div className="space-y-2.5">
        {CS_MILESTONES.map(cs => {
          const milestone = track?.milestones.find(m => m.id === cs.milestoneId);
          const status = milestone?.status ?? 'upcoming';
          const progress = milestone?.progress ?? 0;
          const targetMonth = milestone?.targetMonth ?? '—';
          const topicsTotal = milestone?.topics.length ?? 0;
          const topicsDone = milestone?.topics.filter(t => t.completed).length ?? 0;

          return (
            <div
              key={cs.label}
              className="rounded-lg p-3 cursor-pointer transition-all hover:border-opacity-80"
              onClick={() => setCurrentView('skills')}
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div style={{ color: 'var(--text-muted)' }}>{cs.icon}</div>
                  <span className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>{cs.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {statusIcon(status)}
                  <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{targetMonth}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ProgressBar value={progress} height={3} variant={progress === 100 ? 'accent' : 'warn'} />
                <span className="text-[10px] font-mono tabnum flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                  {topicsDone}/{topicsTotal}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 text-[10px]" style={{ color: 'var(--text-muted)' }}>
        Click any subject to open Skill Tree for detailed subtopic editing.
      </div>
    </div>
  );
};

// ─── Section C: Engineering Tools & Portfolio ─────────────────────────────────

const ENG_TOOLS = [
  { label: 'Git & GitHub Foundations', trackId: 'track4-eng-tools', mId: 'git-jan-2027',     icon: <GitBranch size={12} /> },
  { label: 'Linux & Command Line',      trackId: 'track4-eng-tools', mId: 'linux-mar-2027',   icon: <Terminal size={12} /> },
  { label: 'HTTP & REST APIs',          trackId: 'track4-eng-tools', mId: 'api-may-2027',     icon: <Globe size={12} /> },
  { label: 'FastAPI Backend',           trackId: 'track4-eng-tools', mId: 'fastapi-jul-2027', icon: <Server size={12} /> },
  { label: 'PostgreSQL & ORM',          trackId: 'track4-eng-tools', mId: 'postgres-aug-2027',icon: <Database size={12} /> },
  { label: 'Docker & Deployment',       trackId: 'track4-eng-tools', mId: 'docker-sep-2027',  icon: <Box size={12} /> },
];

const EngineeringToolsSection: React.FC = () => {
  const { careerTracks, setCurrentView } = useRoadmap();
  const track = careerTracks.find(t => t.id === 'track4-eng-tools');

  return (
    <div style={cardBase}>
      {sectionHeader(
        <Wrench size={15} style={{ color: '#8b5cf6' }} />,
        'Engineering Tools & Professional Development',
        'Linked from Track C — Engineering Tools'
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        {ENG_TOOLS.map(tool => {
          const milestone = track?.milestones.find(m => m.id === tool.mId);
          const status = milestone?.status ?? 'upcoming';
          const progress = milestone?.progress ?? 0;
          const targetMonth = milestone?.targetMonth ?? '—';

          return (
            <div
              key={tool.label}
              className="rounded p-2.5 flex items-center gap-2.5 cursor-pointer"
              onClick={() => setCurrentView('skills')}
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <div className="flex-shrink-0" style={{ color: '#8b5cf6' }}>{tool.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[11px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>{tool.label}</span>
                  <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                    {statusIcon(status)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ProgressBar value={progress} height={2} variant={progress === 100 ? 'accent' : 'warn'} />
                  <span className="text-[9px] font-mono flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{targetMonth}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Portfolio checklist */}
      <PortfolioChecklist />
    </div>
  );
};

const PORTFOLIO_ITEMS = [
  'Professional GitHub profile',
  'Profile README (intro + skills + projects)',
  'Clean repositories with consistent structure',
  'Meaningful commit history (not all in one day)',
  'Project README files with screenshots/demos',
  'Setup instructions in every project',
  'Tech stack & architecture explanation',
  'Problem statement & key features documented',
  'Testing evidence (screenshots or CI badges)',
  'Deployment link where applicable',
  'Resume-ready project descriptions',
  'LinkedIn profile synced with GitHub',
];

const PortfolioChecklist: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('levelup_portfolio_checklist_v1') || '{}');
    } catch { return {}; }
  });

  const toggle = (item: string) => {
    setChecked(prev => {
      const next = { ...prev, [item]: !prev[item] };
      localStorage.setItem('levelup_portfolio_checklist_v1', JSON.stringify(next));
      return next;
    });
  };

  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div className="rounded-lg p-3 mt-2" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold" style={{ color: 'var(--text-secondary)' }}>Portfolio Checklist</span>
        <span className="text-[10px] font-mono" style={{ color: 'var(--accent)' }}>{done}/{PORTFOLIO_ITEMS.length}</span>
      </div>
      <ProgressBar value={Math.round((done / PORTFOLIO_ITEMS.length) * 100)} height={3} />
      <div className="mt-2 space-y-1">
        {PORTFOLIO_ITEMS.map(item => (
          <label key={item} className="flex items-center gap-2 cursor-pointer">
            <button
              onClick={() => toggle(item)}
              className="flex-shrink-0 w-4 h-4 rounded flex items-center justify-center transition-colors"
              style={{
                background: checked[item] ? 'var(--accent)' : 'transparent',
                border: `1px solid ${checked[item] ? 'var(--accent)' : 'var(--border)'}`,
              }}
            >
              {checked[item] && <Check size={9} style={{ color: '#0B0F14' }} />}
            </button>
            <span
              className="text-[11px]"
              style={{
                color: checked[item] ? 'var(--text-muted)' : 'var(--text-secondary)',
                textDecoration: checked[item] ? 'line-through' : 'none',
              }}
            >
              {item}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};

// ─── Section D: Placement Readiness Checklist ────────────────────────────────

interface ReadinessItem {
  id: string;
  label: string;
  category: string;
  note?: string;
  evidenceUrl?: string;
}

const READINESS_ITEMS: ReadinessItem[] = [
  { id: 'resume',         label: 'Professional Resume',          category: 'Documents' },
  { id: 'github',         label: 'GitHub Profile (complete)',     category: 'Portfolio' },
  { id: 'portfolio',      label: 'Portfolio website or page',     category: 'Portfolio' },
  { id: 'proj1',          label: 'Project 1 — Python App (verified)',   category: 'Projects' },
  { id: 'proj2',          label: 'Project 2 — Backend App (verified)',  category: 'Projects' },
  { id: 'proj3',          label: 'Project 3 — Final Portfolio Project', category: 'Projects' },
  { id: 'dsa-ready',      label: 'DSA Interview Ready (150+ problems)', category: 'Technical' },
  { id: 'cs-core',        label: 'Core CS — OOP, DBMS, OS, CN covered', category: 'Technical' },
  { id: 'sql',            label: 'SQL — JOINs, CTEs, window functions', category: 'Technical' },
  { id: 'aptitude',       label: 'Quantitative Aptitude prepared', category: 'Aptitude' },
  { id: 'mock-tech',      label: '3+ technical mock interviews done',   category: 'Interview Prep' },
  { id: 'mock-hr',        label: 'Behavioral interview prep complete',  category: 'Interview Prep' },
];

const ReadinessChecklistSection: React.FC = () => {
  const [items, setItems] = useState<Record<string, { done: boolean; url?: string }>>(() => {
    try {
      return JSON.parse(localStorage.getItem('levelup_readiness_checklist_v1') || '{}');
    } catch { return {}; }
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState('');

  const toggle = (id: string) => {
    setItems(prev => {
      const next = { ...prev, [id]: { ...prev[id], done: !prev[id]?.done } };
      localStorage.setItem('levelup_readiness_checklist_v1', JSON.stringify(next));
      return next;
    });
  };

  const saveUrl = (id: string) => {
    setItems(prev => {
      const next = { ...prev, [id]: { ...prev[id], url: urlInput } };
      localStorage.setItem('levelup_readiness_checklist_v1', JSON.stringify(next));
      return next;
    });
    setEditingId(null);
    setUrlInput('');
  };

  const categories = [...new Set(READINESS_ITEMS.map(i => i.category))];
  const done = READINESS_ITEMS.filter(i => items[i.id]?.done).length;

  return (
    <div style={cardBase}>
      {sectionHeader(
        <Award size={15} style={{ color: 'var(--accent)' }} />,
        'Placement Readiness Checklist',
        'Complete each item before placement season. Mark verified with evidence.'
      )}

      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Overall readiness</span>
          <span className="text-[11px] font-semibold font-mono" style={{ color: 'var(--accent)' }}>
            {done}/{READINESS_ITEMS.length}
          </span>
        </div>
        <ProgressBar value={Math.round((done / READINESS_ITEMS.length) * 100)} height={5} />
      </div>

      <div className="space-y-4">
        {categories.map(cat => {
          const catItems = READINESS_ITEMS.filter(i => i.category === cat);
          const catDone = catItems.filter(i => items[i.id]?.done).length;
          return (
            <div key={cat}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                  {cat}
                </span>
                <span className="text-[10px] font-mono" style={{ color: catDone === catItems.length ? 'var(--accent)' : 'var(--text-disabled)' }}>
                  {catDone}/{catItems.length}
                </span>
              </div>
              <div className="space-y-1.5">
                {catItems.map(item => {
                  const state = items[item.id];
                  return (
                    <div
                      key={item.id}
                      className="rounded p-2 flex items-start gap-2.5"
                      style={{
                        background: state?.done ? 'rgba(16,185,129,0.06)' : 'var(--bg-elevated)',
                        border: `1px solid ${state?.done ? 'rgba(16,185,129,0.2)' : 'var(--border-subtle)'}`,
                      }}
                    >
                      <button
                        onClick={() => toggle(item.id)}
                        className="mt-0.5 flex-shrink-0 w-4 h-4 rounded flex items-center justify-center transition-colors"
                        style={{
                          background: state?.done ? 'var(--accent)' : 'transparent',
                          border: `1px solid ${state?.done ? 'var(--accent)' : 'var(--border)'}`,
                        }}
                      >
                        {state?.done && <Check size={9} style={{ color: '#0B0F14' }} />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div
                          className="text-[12px]"
                          style={{
                            color: state?.done ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: state?.done ? 'line-through' : 'none',
                          }}
                        >
                          {item.label}
                        </div>
                        {state?.url && (
                          <a
                            href={state.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] flex items-center gap-1 mt-0.5"
                            style={{ color: 'var(--accent)' }}
                            onClick={e => e.stopPropagation()}
                          >
                            <ExternalLink size={9} />
                            {state.url.slice(0, 40)}…
                          </a>
                        )}
                        {editingId === item.id && (
                          <div className="flex gap-1 mt-1">
                            <input
                              autoFocus
                              value={urlInput}
                              onChange={e => setUrlInput(e.target.value)}
                              placeholder="https://github.com/..."
                              className="flex-1 text-[10px] px-2 py-1 rounded outline-none"
                              style={{ background: 'var(--bg-card)', border: '1px solid var(--accent)', color: 'var(--text-primary)' }}
                              onKeyDown={e => { if (e.key === 'Enter') saveUrl(item.id); if (e.key === 'Escape') setEditingId(null); }}
                            />
                            <button onClick={() => saveUrl(item.id)} className="text-[10px] px-2 py-1 rounded font-semibold" style={{ background: 'var(--accent)', color: '#0B0F14' }}>Save</button>
                            <button onClick={() => setEditingId(null)} className="text-[10px] px-2 py-1 rounded" style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>✕</button>
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => { setEditingId(item.id); setUrlInput(state?.url || ''); }}
                        className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded"
                        style={{ color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
                        title="Add evidence URL"
                      >
                        Link
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Readiness Score Header ───────────────────────────────────────────────────

const ReadinessHeader: React.FC = () => {
  const { placementReadinessScore, dsaProblems, careerTracks, projects } = useRoadmap();

  const coreTracks = careerTracks.filter(t => !t.isOptional);
  const criticalMilestones = coreTracks.flatMap(t => t.milestones).filter(m => m.isCriticalPath);
  const placementPct = criticalMilestones.length > 0
    ? Math.round(criticalMilestones.reduce((acc, m) => acc + m.progress, 0) / criticalMilestones.length)
    : 0;

  const overallPct = coreTracks.flatMap(t => t.milestones).length > 0
    ? Math.round(coreTracks.flatMap(t => t.milestones).reduce((acc, m) => acc + m.progress, 0) / coreTracks.flatMap(t => t.milestones).length)
    : 0;

  const solved = dsaProblems.filter(p => p.status === 'solved').length;
  const projectsDone = projects.filter(p => p.status === 'completed').length;

  return (
    <div
      className="rounded-xl p-5"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Briefcase size={16} style={{ color: 'var(--accent)' }} />
            <h2 className="font-bold" style={{ fontSize: 20, color: 'var(--text-primary)' }}>
              Placement Preparation Center
            </h2>
          </div>
          <p className="text-[12px]" style={{ color: 'var(--text-muted)', maxWidth: 500 }}>
            Readiness workspace — linked to your master career roadmap. No duplicate curriculum.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-center px-4 py-2 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="font-bold font-mono tabnum" style={{ fontSize: 22, color: placementPct >= 60 ? 'var(--accent)' : placementPct >= 30 ? 'var(--warn)' : '#ef4444' }}>
              {placementPct}%
            </div>
            <div className="text-[9px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Placement Ready</div>
          </div>
          <div className="text-center px-4 py-2 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="font-bold font-mono tabnum" style={{ fontSize: 22, color: 'var(--info)' }}>
              {overallPct}%
            </div>
            <div className="text-[9px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Roadmap Progress</div>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'DSA Problems',      value: `${solved} solved`,       color: '#f59e0b' },
          { label: 'Projects Done',     value: `${projectsDone}/3`,       color: 'var(--accent)' },
          { label: 'Critical Path',     value: `${criticalMilestones.filter(m => m.status === 'completed').length}/${criticalMilestones.length}`,  color: 'var(--info)' },
          { label: 'Placement Index',   value: `${placementReadinessScore}`,       color: 'var(--accent)' },
        ].map(s => (
          <div key={s.label} className="rounded p-2.5 text-center" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
            <div className="font-bold font-mono tabnum" style={{ fontSize: 15, color: s.color }}>{s.value}</div>
            <div className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-[10px] p-2 rounded" style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}>
        <strong style={{ color: 'var(--text-secondary)' }}>Note:</strong> "Placement Ready" = critical-path milestones only. "Roadmap Progress" = all core tracks (A–C). These are intentionally separate. AI/ML optional track excluded from both.
      </div>
    </div>
  );
};

// ─── Main View ────────────────────────────────────────────────────────────────

type ViewTab = 'dsa' | 'cs-core' | 'eng-tools' | 'readiness';

const TAB_CONFIG: { id: ViewTab; label: string; icon: React.ReactNode }[] = [
  { id: 'dsa',       label: 'DSA Practice',       icon: <Code2 size={13} /> },
  { id: 'cs-core',   label: 'Core CS',             icon: <BookOpen size={13} /> },
  { id: 'eng-tools', label: 'Engineering Tools',   icon: <Wrench size={13} /> },
  { id: 'readiness', label: 'Readiness Checklist', icon: <Award size={13} /> },
];

export const PlacementPrepView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ViewTab>('dsa');

  return (
    <div className="space-y-4 pb-10">
      {/* Header */}
      <ReadinessHeader />

      {/* Tab nav */}
      <div className="flex flex-wrap gap-1.5">
        {TAB_CONFIG.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="btn flex items-center gap-1.5"
            style={{
              fontSize: 12,
              fontWeight: activeTab === tab.id ? 600 : 400,
              background: activeTab === tab.id ? 'var(--accent)' : 'var(--bg-card)',
              color: activeTab === tab.id ? '#0B0F14' : 'var(--text-secondary)',
              border: activeTab === tab.id ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'dsa'       && <DSASection />}
      {activeTab === 'cs-core'   && <CoreCSSection />}
      {activeTab === 'eng-tools' && <EngineeringToolsSection />}
      {activeTab === 'readiness' && <ReadinessChecklistSection />}
    </div>
  );
};

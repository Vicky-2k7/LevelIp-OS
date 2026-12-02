import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { CareerTrack, TrackMilestone, MilestoneStatus } from '../../types/roadmap';
import { ProgressBar } from '../common/ProgressBar';
import {
  Network, ChevronDown, ChevronRight, CheckCircle2, Zap, Circle,
  Pause, Ban, Code2, BookOpen, Wrench, Sparkles, ArrowRight, Lock,
  Calendar, Target, AlertTriangle,
} from 'lucide-react';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const statusIcon = (s: MilestoneStatus, size = 13) => {
  if (s === 'completed') return <CheckCircle2 size={size} style={{ color: 'var(--accent)' }} />;
  if (s === 'ongoing')   return <Zap          size={size} style={{ color: 'var(--warn)' }} />;
  if (s === 'postponed') return <Pause        size={size} style={{ color: 'var(--text-muted)' }} />;
  if (s === 'blocked')   return <Ban          size={size} style={{ color: 'var(--error)' }} />;
  return <Circle size={size} style={{ color: 'var(--border)' }} />;
};

const statusLabel = (s: MilestoneStatus) => {
  if (s === 'completed') return { label: 'Done',      color: 'var(--accent)' };
  if (s === 'ongoing')   return { label: 'Active',    color: 'var(--warn)' };
  if (s === 'postponed') return { label: 'Paused',    color: 'var(--text-muted)' };
  if (s === 'blocked')   return { label: 'Blocked',   color: 'var(--error)' };
  return                        { label: 'Upcoming',  color: 'var(--text-disabled)' };
};

const TRACK_ICONS: Record<string, React.ReactNode> = {
  'track1-python':    <Code2    size={14} />,
  'track2-cpp-dsa':   <Target   size={14} />,
  'track3-core-cs':   <BookOpen size={14} />,
  'track4-eng-tools': <Wrench   size={14} />,
  'track5-aiml':      <Sparkles size={14} />,
};

// ─── Milestone Card ───────────────────────────────────────────────────────────

const MilestoneCard: React.FC<{
  milestone: TrackMilestone;
  trackColor: string;
  isFirst: boolean;
  updateStatus: (trackId: string, milestoneId: string, status: MilestoneStatus, prog: number) => void;
  updateTopic: (mId: string, tId: string, done: boolean) => void;
  trackId: string;
}> = ({ milestone: m, trackColor, isFirst, updateStatus, updateTopic, trackId }) => {
  const [expanded, setExpanded] = useState(false);
  const sl = statusLabel(m.status);
  const topicsDone = m.topics.filter(t => t.completed).length;
  const isActive = m.status === 'ongoing';
  const isBlocked = !isFirst && m.status === 'upcoming'; // has prerequisites not met

  const cycleStatus = () => {
    const cycle: MilestoneStatus[] = ['upcoming', 'ongoing', 'completed', 'postponed'];
    const idx = cycle.indexOf(m.status);
    const next = cycle[(idx + 1) % cycle.length];
    const prog = next === 'completed' ? 100 : m.progress;
    updateStatus(trackId, m.id, next, prog);
  };

  return (
    <div
      className="rounded-lg overflow-hidden transition-all"
      style={{
        border: `1px solid ${isActive ? trackColor + '50' : 'var(--border-subtle)'}`,
        background: isActive ? `${trackColor}08` : 'var(--bg-card)',
        boxShadow: isActive ? `0 0 0 1px ${trackColor}20` : 'none',
      }}
    >
      {/* Card header */}
      <div
        className="flex items-center gap-3 p-3 cursor-pointer select-none"
        onClick={() => setExpanded(e => !e)}
      >
        {/* Status icon */}
        <div className="flex-shrink-0">{statusIcon(m.status)}</div>

        {/* Title block */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="text-[13px] font-semibold leading-snug"
              style={{ color: m.status === 'completed' ? 'var(--text-muted)' : 'var(--text-primary)' }}
            >
              {m.title}
            </span>
            {m.isCriticalPath && (
              <span
                className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                style={{ background: `${trackColor}18`, color: trackColor, border: `1px solid ${trackColor}30` }}
              >
                Critical
              </span>
            )}
            {m.isOptional && (
              <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(139,92,246,0.12)', color: '#8b5cf6', border: '1px solid rgba(139,92,246,0.25)' }}>
                Optional
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-[10px] font-mono flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
              <Calendar size={9} /> {m.targetMonth}
            </span>
            <span className="text-[10px] font-mono" style={{ color: 'var(--text-disabled)' }}>
              {topicsDone}/{m.topics.length} topics
            </span>
          </div>
        </div>

        {/* Progress + status badge */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded cursor-pointer select-none"
            style={{ background: `${sl.color}15`, color: sl.color, border: `1px solid ${sl.color}30` }}
            onClick={e => { e.stopPropagation(); cycleStatus(); }}
            title="Click to cycle status"
          >
            {sl.label}
          </span>
          <span className="font-mono text-[11px] font-bold tabnum" style={{ color: trackColor, minWidth: 32, textAlign: 'right' }}>
            {m.progress}%
          </span>
          {expanded ? <ChevronDown size={13} style={{ color: 'var(--text-muted)' }} /> : <ChevronRight size={13} style={{ color: 'var(--text-muted)' }} />}
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-3 pb-2">
        <ProgressBar value={m.progress} height={3} />
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="px-3 pb-3 space-y-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <p className="text-[11px] leading-relaxed pt-3" style={{ color: 'var(--text-secondary)' }}>
            {m.description}
          </p>

          {/* Topic checklist */}
          {m.topics.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wide mb-1.5" style={{ color: 'var(--text-muted)' }}>
                Topics
              </div>
              <div className="space-y-1">
                {m.topics.map(topic => (
                  <label
                    key={topic.id}
                    className="flex items-start gap-2 cursor-pointer group"
                    onClick={e => e.stopPropagation()}
                  >
                    <button
                      onClick={() => updateTopic(m.id, topic.id, !topic.completed)}
                      className="mt-0.5 flex-shrink-0 w-3.5 h-3.5 rounded flex items-center justify-center transition-colors"
                      style={{
                        background: topic.completed ? 'var(--accent)' : 'transparent',
                        border: `1px solid ${topic.completed ? 'var(--accent)' : 'var(--border)'}`,
                      }}
                    >
                      {topic.completed && (
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                          <path d="M1 4L3 6L7 2" stroke="#0B0F14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>
                    <span
                      className="text-[11px] leading-relaxed"
                      style={{
                        color: topic.completed ? 'var(--text-muted)' : 'var(--text-secondary)',
                        textDecoration: topic.completed ? 'line-through' : 'none',
                      }}
                    >
                      {topic.title}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Deliverable */}
          {m.deliverable && (
            <div className="rounded p-2" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
              <div className="text-[9px] font-bold uppercase tracking-wide mb-0.5" style={{ color: 'var(--text-muted)' }}>Deliverable</div>
              <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>{m.deliverable}</div>
            </div>
          )}

          {/* Resources */}
          {m.resources.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wide mb-1" style={{ color: 'var(--text-muted)' }}>Resources</div>
              <div className="flex flex-wrap gap-1.5">
                {m.resources.map((r, i) => (
                  <a
                    key={i}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--accent)', border: '1px solid var(--border-subtle)' }}
                    onClick={e => e.stopPropagation()}
                  >
                    <ArrowRight size={9} /> {r.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ─── Track Section ────────────────────────────────────────────────────────────

const TrackSection: React.FC<{
  track: CareerTrack;
  updateStatus: (trackId: string, milestoneId: string, status: MilestoneStatus, prog: number) => void;
  updateTopic: (trackId: string, milestoneId: string, topicId: string, done: boolean) => void;
}> = ({ track, updateStatus, updateTopic }) => {
  const [collapsed, setCollapsed] = useState(track.isOptional);

  const milestones = track.milestones;
  const done = milestones.filter(m => m.status === 'completed').length;
  const overall = milestones.length > 0
    ? Math.round(milestones.reduce((acc, m) => acc + m.progress, 0) / milestones.length)
    : 0;

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{ border: `1px solid ${track.color}30`, background: 'var(--bg-card)' }}
    >
      {/* Track header */}
      <div
        className="flex items-center gap-3 p-4 cursor-pointer select-none"
        onClick={() => setCollapsed(c => !c)}
        style={{ borderBottom: collapsed ? 'none' : `1px solid ${track.color}20` }}
      >
        <div className="flex-shrink-0" style={{ color: track.color }}>
          {TRACK_ICONS[track.id] || <Code2 size={14} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold" style={{ fontSize: 14, color: 'var(--text-primary)' }}>
              {track.name}
            </span>
            {track.isOptional && (
              <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                style={{ background: 'rgba(139,92,246,0.12)', color: '#8b5cf6', border: '1px solid rgba(139,92,246,0.25)' }}>
                Optional
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 mt-1">
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              {done}/{milestones.length} milestones
            </span>
            <span className="text-[10px] font-mono font-semibold" style={{ color: track.color }}>
              {overall}%
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-20">
            <ProgressBar value={overall} height={4} />
          </div>
          {collapsed
            ? <ChevronRight size={15} style={{ color: 'var(--text-muted)' }} />
            : <ChevronDown  size={15} style={{ color: 'var(--text-muted)' }} />}
        </div>
      </div>

      {/* Milestones */}
      {!collapsed && (
        <div className="p-4 space-y-2.5">
          {milestones.map((m, idx) => (
            <MilestoneCard
              key={m.id}
              milestone={m}
              trackColor={track.color}
              isFirst={idx === 0}
              trackId={track.id}
              updateStatus={updateStatus}
              updateTopic={(mId, tId, done) => updateTopic(track.id, mId, tId, done)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ─── Main View ────────────────────────────────────────────────────────────────

export const SkillTreeView: React.FC = () => {
  const { careerTracks, updateTrackMilestoneStatus, updateTrackMilestoneTopic } = useRoadmap();

  const coreTracks = careerTracks.filter(t => !t.isOptional);
  const optionalTracks = careerTracks.filter(t => t.isOptional);

  const allMilestones = careerTracks.flatMap(t => t.milestones);
  const totalDone = allMilestones.filter(m => m.status === 'completed').length;
  const overallPct = allMilestones.length > 0
    ? Math.round(allMilestones.reduce((acc, m) => acc + m.progress, 0) / allMilestones.length)
    : 0;

  const activeMilestone = allMilestones.find(m => m.status === 'ongoing');

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header */}
      <div className="jarvis-card p-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="jarvis-active-dot" />
              <Network size={16} style={{ color: 'var(--accent)' }} />
              <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 20, fontFamily: "'Space Grotesk', sans-serif" }}>
                Interactive Skill Tree
              </h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 12, lineHeight: 1.6, maxWidth: 540 }}>
              Single source of truth for all career milestones. Click any milestone to expand topics,
              update progress, and view prerequisites. Status badge cycles on click.
            </p>
            {activeMilestone && (
              <div className="mt-2 flex items-center gap-2 text-[11px]" style={{ color: 'var(--warn)' }}>
                <Zap size={11} />
                Active now: <strong>{activeMilestone.title}</strong>
                <span className="font-mono" style={{ color: 'var(--text-muted)' }}>→ {activeMilestone.targetMonth}</span>
              </div>
            )}
          </div>

          {/* Summary stats */}
          <div className="flex items-center gap-3 flex-shrink-0 flex-wrap">
            {[
              { label: 'Overall', value: `${overallPct}%`,                             color: 'var(--accent)' },
              { label: 'Done',    value: `${totalDone}/${allMilestones.length}`,        color: 'var(--info)' },
              { label: 'Tracks',  value: `${coreTracks.length} core`,                  color: 'var(--text-muted)' },
            ].map(s => (
              <div key={s.label} className="text-center rounded-lg px-4 py-2" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                <div className="font-bold font-mono tabnum" style={{ fontSize: 15, color: s.color }}>{s.value}</div>
                <div className="text-[9px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mt-4 pt-3 font-mono text-[10px]" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          {[
            { icon: <CheckCircle2 size={11} />, label: 'Completed',   color: 'var(--accent)' },
            { icon: <Zap          size={11} />, label: 'Active',       color: 'var(--warn)' },
            { icon: <Circle       size={11} />, label: 'Upcoming',     color: 'var(--border)' },
            { icon: <Pause        size={11} />, label: 'Paused',       color: 'var(--text-muted)' },
            { icon: <Ban          size={11} />, label: 'Blocked',      color: 'var(--error)' },
          ].map(l => (
            <span key={l.label} className="flex items-center gap-1.5" style={{ color: l.color }}>
              {l.icon} {l.label}
            </span>
          ))}
          <span className="ml-auto text-[9px]" style={{ color: 'var(--text-disabled)' }}>
            Click status badge to cycle status · Click topic checkbox to update progress
          </span>
        </div>
      </div>

      {/* Core tracks */}
      {coreTracks.map(track => (
        <TrackSection
          key={track.id}
          track={track}
          updateStatus={updateTrackMilestoneStatus}
          updateTopic={updateTrackMilestoneTopic}
        />
      ))}

      {/* Optional tracks */}
      {optionalTracks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={13} style={{ color: '#8b5cf6' }} />
            <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#8b5cf6' }}>
              Optional Specialization (collapsed by default — not required for placement readiness)
            </span>
          </div>
          {optionalTracks.map(track => (
            <TrackSection
              key={track.id}
              track={track}
              updateStatus={updateTrackMilestoneStatus}
              updateTopic={updateTrackMilestoneTopic}
            />
          ))}
        </div>
      )}
    </div>
  );
};

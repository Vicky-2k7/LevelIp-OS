import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { RoadmapMonth, PhaseId, SkillCategory, SkillStatus } from '../../types/roadmap';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { MilestoneEditModal } from '../common/MilestoneEditModal';
import { ScheduleShiftModal } from './ScheduleShiftModal';
import {
  Compass,
  CheckCircle,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
  FolderGit2,
  HelpCircle,
  Edit3,
} from 'lucide-react';

const PHASES_INFO: Record<PhaseId, { title: string; timeline: string; objective: string }> = {
  0: {
    title: 'Phase 0 — Academic Protection and Python Continuity',
    timeline: 'Oct – Nov 2026',
    objective: 'Protect college CGPA during mid-sem and semester exams; maintain Python momentum lightly.'
  },
  1: {
    title: 'Phase 1 — Programming Foundation',
    timeline: 'Dec 2026 – Feb 2027',
    objective: 'Complete Python Pro Bootcamp, build first independent personal project, consolidate C++ & STL.'
  },
  2: {
    title: 'Phase 2 — DSA and Core Programming',
    timeline: 'Mar – Jun 2027',
    objective: 'Master linear and hierarchical DSA structures, algorithmic complexity, and solid OOP principles.'
  },
  3: {
    title: 'Phase 3 — Databases and Development Workflow',
    timeline: 'Jul – Oct 2027',
    objective: 'Learn SQL querying, DBMS internals, Git collaborative workflows, and Linux command line.'
  },
  4: {
    title: 'Phase 4 — Backend Development and Deployment',
    timeline: 'Nov 2027 – Mar 2028',
    objective: 'Learn HTTP/REST, FastAPI, PostgreSQL integration, Docker containerization, and Cloud CI/CD.'
  },
  5: {
    title: 'Phase 5 — Placement Core and Interview Preparation',
    timeline: 'Apr – Jul 2028',
    objective: 'Intensive aptitude, Operating Systems, Computer Networks, high-frequency interview DSA, and mock rounds.'
  },
  6: {
    title: 'Phase 6 — Optional Data and AI/ML Specialization',
    timeline: 'Aug – Nov 2028 (Concurrent with 3rd Year)',
    objective: 'Data science pipeline, Classical ML, PyTorch deep learning, without compromising general placement.'
  },
  7: {
    title: 'Phase 7 — Third-Year & Fourth-Year Industry Readiness',
    timeline: 'Dec 2028 – May 2029',
    objective: 'Job applications, on-campus and off-campus recruitment rounds, internships, portfolio polishing.'
  },
  8: {
    title: 'Phase 8 — Post-Placement Advanced AI Engineering',
    timeline: 'Post-Placement (June 2029+)',
    objective: 'Advanced LLM systems, Transformers, RAG evaluation, distributed training, AI engineering systems.'
  }
};

export const MasterRoadmapView: React.FC = () => {
  const { months, updateMonthStatus, toggleMonthMilestone, updateMonthMilestone } = useRoadmap();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPhase, setSelectedPhase] = useState<string>('all');
  const [expandedMonthId, setExpandedMonthId] = useState<string | null>('month-2026-10');
  const [shiftingMonth, setShiftingMonth] = useState<RoadmapMonth | null>(null);
  const [editingMilestone, setEditingMilestone] = useState<{
    monthId: string;
    weekIndex: number;
    milestone: { week: number; title: string; completed: boolean; tasks: string[] };
  } | null>(null);

  const filteredMonths = months.filter(m => {
    const matchCategory = selectedCategory === 'all' || m.skillCategory === selectedCategory;
    const matchPhase = selectedPhase === 'all' || m.phaseId.toString() === selectedPhase;
    return matchCategory && matchPhase;
  });

  const filterBtn = (active: boolean, accent?: string) => ({
    background: active ? (accent || 'var(--bg-elevated)') : 'var(--bg-card)',
    border: `1px solid ${active ? (accent ? accent : 'var(--border)') : 'var(--border-subtle)'}`,
    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: active ? 600 : 400,
    cursor: 'pointer',
    transition: 'all 0.15s',
  } as React.CSSProperties);

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header & Vision Statement */}
      <div className="jarvis-card p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="jarvis-active-dot" />
              <Compass size={18} style={{ color: 'var(--accent)' }} />
              <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 20, fontFamily: "'Space Grotesk', sans-serif" }}>Master Career Roadmap</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.6 }}>
              Strict Principle: <strong style={{ color: 'var(--accent)' }}>One Major Skill At A Time</strong>.
              Every month defines a primary skill, definition of done, weekly milestones, and unlocked projects.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>Total:</span>
            <span
              className="px-3 py-1 rounded font-mono font-bold text-sm"
              style={{ background: 'var(--accent-dim)', border: '1px solid var(--border-accent)', color: 'var(--accent)' }}
            >
              {months.length} Months Mapped
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-4 pt-4 flex flex-wrap items-center justify-between gap-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <div className="flex flex-wrap items-center gap-2">
            <span style={{ color: 'var(--text-muted)', fontSize: 11, fontFamily: 'monospace' }}>Category:</span>
            {[
              { value: 'all', label: 'All' },
              { value: 'must-have', label: 'Must-Have' },
              { value: 'useful', label: 'Useful' },
              { value: 'academic', label: 'Academic' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelectedCategory(opt.value)}
                style={filterBtn(selectedCategory === opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span style={{ color: 'var(--text-muted)', fontSize: 11, fontFamily: 'monospace' }}>Phase:</span>
            <select
              value={selectedPhase}
              onChange={(e) => setSelectedPhase(e.target.value)}
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                borderRadius: 6,
                padding: '5px 10px',
                fontSize: 12,
                outline: 'none',
              }}
            >
              <option value="all">All Phases (0–8)</option>
              {Object.entries(PHASES_INFO).map(([pid, info]) => (
                <option key={pid} value={pid}>Phase {pid}: {info.timeline}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Month-by-Month Sequence */}
      <div className="space-y-3">
        {filteredMonths.map((month) => {
          const isExpanded = expandedMonthId === month.id;
          const phaseData = PHASES_INFO[month.phaseId];
          const isCurrentMonth = month.id === 'month-2026-10';

          return (
            <div
              key={month.id}
              className="rounded-lg overflow-hidden transition-all"
              style={{
                background: 'var(--bg-card)',
                border: `1px solid ${isCurrentMonth ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                boxShadow: isCurrentMonth ? '0 0 0 1px var(--border-accent)' : 'none',
              }}
            >
              {/* Card Header Bar */}
              <div
                className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer select-none"
                onClick={() => setExpandedMonthId(isExpanded ? null : month.id)}
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div
                    className="rounded font-mono text-center min-w-[64px] p-2"
                    style={{
                      background: isCurrentMonth ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                      border: `1px solid ${isCurrentMonth ? 'var(--border-accent)' : 'var(--border)'}`,
                      color: isCurrentMonth ? 'var(--accent)' : 'var(--text-secondary)',
                    }}
                  >
                    <span className="text-[10px] uppercase font-bold tracking-wider block">
                      {month.monthYear.split(' ')[0].slice(0, 3)}
                    </span>
                    <span className="text-sm font-extrabold block">
                      {month.monthYear.split(' ')[1]}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
                        Phase {month.phaseId}
                      </span>
                      <Badge category={month.skillCategory}>
                        {month.skillCategory}
                      </Badge>
                      {month.isExamProtected && (
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-mono"
                          style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--warn)', border: '1px solid rgba(245,158,11,0.3)' }}
                        >
                          Exam Protected
                        </span>
                      )}
                      {isCurrentMonth && (
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-mono font-bold"
                          style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                        >
                          ACTIVE
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold leading-snug" style={{ color: 'var(--text-primary)', fontSize: 15 }}>
                      {month.primarySkill}
                    </h3>

                    <p className="mt-0.5 line-clamp-1" style={{ color: 'var(--text-muted)', fontSize: 12 }}>
                      <span style={{ color: 'var(--text-muted)' }}>Focus: </span>
                      <span style={{ color: 'var(--text-secondary)' }}>{month.mainFocus}</span>
                    </p>
                  </div>
                </div>

                {/* Right side */}
                <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                  <div className="w-28 hidden sm:block text-right">
                    <div className="text-xs font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                      {month.progress}%
                    </div>
                    <ProgressBar progress={month.progress} category={month.skillCategory} height="sm" />
                  </div>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={month.status}
                      onChange={(e) => updateMonthStatus(month.id, e.target.value as SkillStatus, e.target.value === 'completed' ? 100 : month.progress)}
                      style={{
                        background: 'var(--bg-elevated)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-secondary)',
                        borderRadius: 6,
                        padding: '4px 8px',
                        fontSize: 12,
                        outline: 'none',
                      }}
                    >
                      <option value="not-started">Not Started</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="paused">Paused</option>
                    </select>

                    <button
                      onClick={() => setShiftingMonth(month)}
                      className="p-1.5 rounded transition-opacity hover:opacity-70"
                      style={{ color: 'var(--text-muted)' }}
                      title="Shift schedule"
                    >
                      <Clock size={14} />
                    </button>

                    <button
                      onClick={() => setExpandedMonthId(isExpanded ? null : month.id)}
                      className="p-1.5 rounded transition-opacity hover:opacity-70"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Card Details */}
              {isExpanded && (
                <div className="px-4 pb-5 pt-3 space-y-4" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)' }}>
                  {/* Phase Context Banner */}
                  <div
                    className="p-3 rounded-lg text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                  >
                    <div>
                      <span className="font-mono font-semibold text-sm" style={{ color: 'var(--accent)' }}>{phaseData?.title}</span>
                      <p className="mt-1" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{phaseData?.objective}</p>
                    </div>
                    <span className="font-mono shrink-0" style={{ color: 'var(--text-muted)', fontSize: 11 }}>{phaseData?.timeline}</span>
                  </div>

                  {/* Output Goal / Why Learn */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <CheckCircle size={13} style={{ color: 'var(--accent)' }} />
                        <span className="font-mono font-semibold text-[10px] uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                          Definition of Done
                        </span>
                      </div>
                      <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {month.outputGoal}
                      </p>
                      <div className="mt-2 pt-2 text-xs" style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border-subtle)' }}>
                        <span style={{ fontWeight: 500 }}>Career Activity:</span> {month.careerActivity}
                      </div>
                    </div>

                    <div className="p-3 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
                      <div className="flex items-center gap-1.5 mb-2">
                        <HelpCircle size={13} style={{ color: 'var(--warn)' }} />
                        <span className="font-mono font-semibold text-[10px] uppercase tracking-wide" style={{ color: 'var(--warn)' }}>
                          Why Learn This?
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {month.whyLearn}
                      </p>
                      <div className="mt-2 pt-2 flex flex-wrap gap-1.5" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                        <span className="text-xs" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>For:</span>
                        {month.jobRoles.map((role, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-mono px-2 py-0.5 rounded"
                            style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Subtopics Checklist */}
                  <div className="space-y-2">
                    <span className="font-mono font-semibold text-[10px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      Subtopics / Curriculum
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {month.subtopics.map((topic, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-2.5 rounded-lg text-sm"
                          style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
                        >
                          <span className="font-mono font-bold" style={{ color: 'var(--accent)', fontSize: 11 }}>#{idx + 1}</span>
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Weekly Milestones */}
                  <div className="space-y-2">
                    <span className="font-mono font-semibold text-[10px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      Weekly Milestones
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {month.weeklyMilestones.map((wm, wIdx) => (
                        <div
                          key={wIdx}
                          onClick={() => setEditingMilestone({ monthId: month.id, weekIndex: wIdx, milestone: wm })}
                          className="p-3 rounded-lg cursor-pointer transition-all"
                          style={{
                            background: wm.completed ? 'var(--accent-dim)' : 'var(--bg-card)',
                            border: `1px solid ${wm.completed ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                            color: wm.completed ? 'var(--text-primary)' : 'var(--text-secondary)',
                          }}
                          title="Click to edit milestone"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="font-mono text-[10px] font-bold" style={{ color: 'var(--text-muted)' }}>
                              Week {wm.week}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={e => { e.stopPropagation(); toggleMonthMilestone(month.id, wIdx, 0); }}
                                className="p-0.5 rounded transition-opacity hover:opacity-80"
                                style={{ color: wm.completed ? 'var(--accent)' : 'var(--text-disabled)' }}
                                title={wm.completed ? 'Mark pending' : 'Mark complete'}
                              >
                                <CheckCircle2 size={12} />
                              </button>
                              <span className="p-0.5 rounded" style={{ color: 'var(--text-muted)' }} title="Edit milestone">
                                <Edit3 size={11} />
                              </span>
                            </div>
                          </div>
                          <p className="text-xs font-semibold leading-snug line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                            {wm.title}
                          </p>
                          <div className="mt-2 pt-2 space-y-1" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                            {wm.tasks.map((task, tIdx) => (
                              <div key={tIdx} className="text-[11px] flex items-start gap-1.5" style={{ color: 'var(--text-muted)' }}>
                                <span style={{ color: 'var(--accent)' }}>•</span>
                                <span className="line-clamp-2 leading-relaxed">{task}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Unlocked Projects */}
                  {month.unlockedProjects.length > 0 && (
                    <div
                      className="p-3 rounded-lg flex items-center justify-between text-sm"
                      style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.25)' }}
                    >
                      <div className="flex items-center gap-2" style={{ color: 'var(--violet)' }}>
                        <FolderGit2 size={14} />
                        <span>Enables Project: <strong>{month.unlockedProjects.join(', ')}</strong></span>
                      </div>
                      <span className="font-mono text-[10px]" style={{ color: 'var(--violet)', opacity: 0.7 }}>Unlocks on completion</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Schedule Shift Modal */}
      {shiftingMonth && (
        <ScheduleShiftModal
          month={shiftingMonth}
          onClose={() => setShiftingMonth(null)}
        />
      )}

      {/* Milestone Edit Modal */}
      {editingMilestone && (
        <MilestoneEditModal
          monthId={editingMilestone.monthId}
          weekIndex={editingMilestone.weekIndex}
          milestone={editingMilestone.milestone}
          onClose={() => setEditingMilestone(null)}
          onSave={updateMonthMilestone}
        />
      )}
    </div>
  );
};

import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { SkillNode } from '../../types/roadmap';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { X, CheckCircle2, ExternalLink, BookOpen } from 'lucide-react';

interface SkillDetailModalProps {
  skill: SkillNode;
  onClose: () => void;
}

export const SkillDetailModal: React.FC<SkillDetailModalProps> = ({ skill, onClose }) => {
  const { toggleSkillSubtopic, skills } = useRoadmap();

  const prerequisiteSkills = skills.filter(s => skill.prerequisites.includes(s.id));
  const unlockedSkills = skills.filter(s => skill.unlocks.includes(s.id));

  const inputStyle: React.CSSProperties = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 6,
    fontSize: 12,
  };

  const statusColor = skill.status === 'completed' ? 'var(--accent)' : skill.status === 'in-progress' ? 'var(--warn)' : 'var(--text-muted)';
  const statusBg = skill.status === 'completed' ? 'var(--accent-dim)' : skill.status === 'in-progress' ? 'rgba(245,158,11,0.12)' : 'var(--bg-elevated)';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}>
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl p-5 shadow-2xl space-y-4"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge category={skill.category}>{skill.category}</Badge>
              <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>Target: {skill.month}</span>
              <span
                className="text-[10px] font-mono px-2 py-0.5 rounded font-semibold"
                style={{ color: statusColor, background: statusBg }}
              >
                {skill.status.toUpperCase()}
              </span>
            </div>
            <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 20 }}>{skill.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded transition-opacity hover:opacity-70 shrink-0"
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between items-center font-mono mb-1.5" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
            <span>Curriculum Completion</span>
            <span className="font-bold" style={{ color: 'var(--accent)' }}>{skill.progress}%</span>
          </div>
          <ProgressBar progress={skill.progress} category={skill.category} height="md" />
        </div>

        {/* Description & Why Learn */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg" style={{ ...inputStyle, padding: 12 }}>
            <span className="font-mono font-semibold uppercase tracking-wider block mb-1.5 text-[10px]" style={{ color: 'var(--accent)' }}>
              Description &amp; Scope
            </span>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{skill.description}</p>
          </div>
          <div className="p-3 rounded-lg" style={{ ...inputStyle, padding: 12 }}>
            <span className="font-mono font-semibold uppercase tracking-wider block mb-1.5 text-[10px]" style={{ color: 'var(--warn)' }}>
              Why Learn This Skill?
            </span>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{skill.whyLearn}</p>
          </div>
        </div>

        {/* Prerequisites and Unlock Chains */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg" style={{ ...inputStyle, padding: 12 }}>
            <span className="font-mono font-semibold text-[10px] block mb-2" style={{ color: 'var(--text-muted)' }}>Prerequisites:</span>
            {prerequisiteSkills.length > 0 ? (
              <div className="space-y-1.5">
                {prerequisiteSkills.map(ps => (
                  <div key={ps.id} className="flex items-center justify-between text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span>{ps.name}</span>
                    <span className="font-mono text-[10px] font-semibold" style={{ color: ps.status === 'completed' ? 'var(--accent)' : 'var(--warn)' }}>
                      {ps.status === 'completed' ? '✓ Met' : 'In Progress'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>None (Foundational entry skill)</span>
            )}
          </div>

          <div className="p-3 rounded-lg" style={{ ...inputStyle, padding: 12 }}>
            <span className="font-mono font-semibold text-[10px] block mb-2" style={{ color: 'var(--text-muted)' }}>Directly Unlocks:</span>
            {unlockedSkills.length > 0 ? (
              <div className="space-y-1.5">
                {unlockedSkills.map(us => (
                  <div key={us.id} className="flex items-center justify-between text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <span>{us.name}</span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>→ Next Stage</span>
                  </div>
                ))}
              </div>
            ) : (
              <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Final placement sprint node</span>
            )}
          </div>
        </div>

        {/* Subtopics Checklist */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-mono font-semibold text-[10px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Subtopic Checklist
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>Toggle to update mastery</span>
          </div>

          <div className="space-y-1.5">
            {skill.subtopics.map((st) => (
              <div
                key={st.id}
                onClick={() => toggleSkillSubtopic(skill.id, st.id)}
                className="p-2.5 rounded-lg flex items-center justify-between cursor-pointer transition-all"
                style={{
                  background: st.completed ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                  border: `1px solid ${st.completed ? 'var(--border-accent)' : 'var(--border)'}`,
                }}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={14} className="shrink-0" style={{ color: st.completed ? 'var(--accent)' : 'var(--text-muted)' }} />
                  <span
                    className="text-sm"
                    style={{
                      color: st.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                      textDecoration: st.completed ? 'line-through' : 'none',
                    }}
                  >
                    {st.title}
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold" style={{ color: st.completed ? 'var(--accent)' : 'var(--text-muted)' }}>
                  {st.completed ? 'Done' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        {skill.resources.length > 0 && (
          <div className="space-y-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <span className="font-mono font-semibold text-[10px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Curated Study Resources
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {skill.resources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-lg transition-opacity hover:opacity-75"
                  style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)', fontSize: 13 }}
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <BookOpen size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    <span className="truncate font-medium">{res.title}</span>
                  </div>
                  <ExternalLink size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 flex justify-end" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg font-semibold text-sm transition-opacity hover:opacity-80"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};

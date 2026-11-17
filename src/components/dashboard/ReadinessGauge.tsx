import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Award, Code, Layers, BookOpen, FolderGit2 } from 'lucide-react';
import { ProgressBar } from '../common/ProgressBar';

export const ReadinessGauge: React.FC = () => {
  const { placementReadinessScore, dsaTopics, placementSubjects, projects, skills, setCurrentView } = useRoadmap();

  const totalDsaTarget = dsaTopics.reduce((a, t) => a + t.targetCount, 0);
  const totalDsaSolved = dsaTopics.reduce((a, t) => a + t.solvedCount, 0);
  const dsaPct = Math.round((totalDsaSolved / (totalDsaTarget || 1)) * 100);

  const totalCoreTopics = placementSubjects.reduce((a, s) => a + s.topicsCount, 0);
  const completedCoreTopics = placementSubjects.reduce((a, s) => a + s.completedTopicsCount, 0);
  const corePct = Math.round((completedCoreTopics / (totalCoreTopics || 1)) * 100);

  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const projectPct = Math.min(100, Math.round((completedProjects / 3) * 100));

  const mustHaveSkills = skills.filter(s => s.category === 'must-have');
  const completedSkills = mustHaveSkills.filter(s => s.status === 'completed').length;
  const skillPct = Math.round((completedSkills / (mustHaveSkills.length || 1)) * 100);

  const gaugeColor = placementReadinessScore < 30 ? 'danger' : placementReadinessScore < 60 ? 'warn' : 'accent';

  return (
    <div
      className="rounded-lg p-4 flex flex-col gap-3"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award size={15} style={{ color: 'var(--accent)' }} />
          <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>
            Placement Readiness
          </span>
        </div>
        <button
          onClick={() => setCurrentView('placement')}
          className="text-[11px] font-medium"
          style={{ color: 'var(--accent)' }}
        >
          Details →
        </button>
      </div>

      {/* Big score */}
      <div className="flex items-end gap-3">
        <span
          className="font-bold tabnum leading-none"
          style={{
            fontSize: 36,
            color: placementReadinessScore < 30 ? '#EF4444' : placementReadinessScore < 60 ? 'var(--warn)' : 'var(--accent)',
          }}
        >
          {placementReadinessScore}
        </span>
        <div className="pb-1">
          <div className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>/ 100</div>
          <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>readiness index</div>
        </div>
        <div className="flex-1 pb-1">
          <ProgressBar value={placementReadinessScore} variant={gaugeColor} height={6} />
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-2.5">
        {[
          { label: 'DSA Problems', pct: dsaPct, detail: `${totalDsaSolved}/${totalDsaTarget} solved`, icon: Code },
          { label: 'CS Core Subjects', pct: corePct, detail: `${completedCoreTopics}/${totalCoreTopics} topics`, icon: Layers },
          { label: 'Portfolio Projects', pct: projectPct, detail: `${completedProjects}/3 completed`, icon: FolderGit2 },
          { label: 'Must-Have Skills', pct: skillPct, detail: `${completedSkills}/${mustHaveSkills.length} skills`, icon: BookOpen },
        ].map(({ label, pct, detail, icon: Icon }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <Icon size={11} style={{ color: 'var(--text-muted)' }} />
                <span className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{detail}</span>
                <span className="text-[11px] font-semibold font-mono tabnum" style={{ color: 'var(--text-primary)' }}>{pct}%</span>
              </div>
            </div>
            <ProgressBar value={pct} variant={pct < 30 ? 'danger' : pct < 60 ? 'warn' : 'accent'} height={3} />
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { ProjectItem } from '../../types/roadmap';
import { FolderGit2, Lock, Unlock, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';

export const ProjectsView: React.FC = () => {
  const { projects, toggleProjectChecklist, updateProjectStatus } = useRoadmap();
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const statusColor = (s: ProjectItem['status']) => {
    switch (s) {
      case 'completed':   return 'var(--accent)';
      case 'in-progress': return 'var(--warn)';
      case 'unlocked':    return 'var(--info)';
      default:            return 'var(--text-muted)';
    }
  };

  const inputSel: React.CSSProperties = {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 6,
    padding: '5px 10px',
    fontSize: 12,
    outline: 'none',
  };

  return (
    <div className="space-y-5 w-full pb-16">
      {/* Header */}
      <div className="jarvis-card p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="jarvis-active-dot" />
              <FolderGit2 size={18} style={{ color: 'var(--accent)' }} />
              <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 20, fontFamily: "'Space Grotesk', sans-serif" }}>Personal Portfolio Projects</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.6, maxWidth: 540 }}>
              Curated portfolio projects unlocked progressively as prerequisite courses finish.
              Built to demonstrate production software engineering competence to recruiters.
            </p>
          </div>

          <div
            className="flex items-center gap-2 font-mono rounded-lg px-3.5 py-2 text-xs"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
          >
            <span>Benchmark:</span>
            <span className="font-bold" style={{ color: 'var(--accent)' }}>Production Grade</span>
          </div>
        </div>

        {/* Notice */}
        <div
          className="mt-4 p-3 rounded-lg text-sm flex items-start gap-3"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
        >
          <ShieldCheck size={14} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
          <p className="leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: 12 }}>
            <strong style={{ color: 'var(--text-primary)' }}>Strict Rule Enforced:</strong> Java is excluded from this roadmap.
            The crop-disease paper is tracked separately in the Research Tracker, not in portfolio projects.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: Projects List */}
        <div className="space-y-3">
          {projects.map((proj) => {
            const isSelected = proj.id === activeProject?.id;
            const completedDocs = proj.documentationChecklist.filter(d => d.completed).length;

            return (
              <div
                key={proj.id}
                onClick={() => setSelectedProjectId(proj.id)}
                className="p-4 rounded-lg cursor-pointer transition-all"
                style={{
                  background: 'var(--bg-card)',
                  border: `1px solid ${isSelected ? 'var(--border-accent)' : 'var(--border-subtle)'}`,
                  boxShadow: isSelected ? '0 0 0 1px var(--border-accent)' : 'none',
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="font-mono text-[10px] px-2 py-0.5 rounded uppercase font-semibold"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                  >
                    {proj.targetMonth}
                  </span>
                  <span
                    className="flex items-center gap-1 font-mono text-[10px] font-semibold"
                    style={{ color: statusColor(proj.status) }}
                  >
                    {proj.status === 'locked' ? <Lock size={11} /> : <Unlock size={11} />}
                    {proj.status.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-bold leading-snug" style={{ color: 'var(--text-primary)', fontSize: 14 }}>{proj.title}</h3>
                <p className="mt-1.5 line-clamp-2 leading-relaxed" style={{ color: 'var(--text-muted)', fontSize: 12 }}>{proj.tagline}</p>

                <div
                  className="mt-3 pt-2.5 flex items-center justify-between font-mono"
                  style={{ borderTop: '1px solid var(--border-subtle)', fontSize: 11, color: 'var(--text-muted)' }}
                >
                  <span>Docs: {completedDocs}/{proj.documentationChecklist.length}</span>
                  <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{proj.techStack[0]}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Active Project Details */}
        {activeProject && (
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-lg p-5 space-y-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
              {/* Top banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <div>
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span
                      className="font-mono text-[10px] px-2 py-0.5 rounded font-semibold"
                      style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                    >
                      Target: {activeProject.targetMonth}
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {activeProject.category}
                    </span>
                  </div>
                  <h2 className="font-bold" style={{ color: 'var(--text-primary)', fontSize: 20 }}>{activeProject.title}</h2>
                  <p className="mt-0.5" style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{activeProject.tagline}</p>
                </div>

                <select
                  value={activeProject.status}
                  onChange={(e) => updateProjectStatus(activeProject.id, e.target.value as ProjectItem['status'])}
                  style={inputSel}
                >
                  <option value="locked">Locked</option>
                  <option value="unlocked">Unlocked</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* Description */}
              <div className="p-3 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                <span className="font-mono text-[10px] uppercase font-semibold block mb-1.5" style={{ color: 'var(--text-muted)' }}>
                  Architectural Purpose:
                </span>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{activeProject.description}</p>
              </div>

              {/* Prerequisites & Tech Stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <span className="font-mono text-[10px] uppercase font-semibold block mb-2" style={{ color: 'var(--text-muted)' }}>
                    Prerequisite Skills:
                  </span>
                  <div className="space-y-1.5">
                    {activeProject.prerequisiteSkills.map((prereq, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Lock size={11} style={{ color: 'var(--warn)', flexShrink: 0 }} />
                        <span>{prereq}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-lg" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
                  <span className="font-mono text-[10px] uppercase font-semibold block mb-2" style={{ color: 'var(--text-muted)' }}>
                    Tech Stack:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="font-mono text-xs px-2.5 py-1 rounded font-medium"
                        style={{ background: 'var(--bg-card)', color: 'var(--accent)', border: '1px solid var(--border)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wide font-semibold" style={{ color: 'var(--text-muted)' }}>
                  Core Engineering Features
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProject.features.map((feat, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg flex items-start gap-2 text-sm"
                      style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}
                    >
                      <span style={{ color: 'var(--accent)', fontWeight: 700 }}>•</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documentation Checklist */}
              <div className="space-y-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wide font-semibold" style={{ color: 'var(--text-muted)' }}>
                    Documentation &amp; Proof Checklist
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>Required for recruiter verification</span>
                </div>

                <div className="space-y-1.5">
                  {activeProject.documentationChecklist.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleProjectChecklist(activeProject.id, item.id)}
                      className="p-2.5 rounded-lg flex items-center justify-between cursor-pointer transition-all"
                      style={{
                        background: item.completed ? 'var(--accent-dim)' : 'var(--bg-elevated)',
                        border: `1px solid ${item.completed ? 'var(--border-accent)' : 'var(--border)'}`,
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2
                          size={14}
                          className="shrink-0"
                          style={{ color: item.completed ? 'var(--accent)' : 'var(--text-muted)' }}
                        />
                        <span
                          className="text-sm"
                          style={{
                            color: item.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                            textDecoration: item.completed ? 'line-through' : 'none',
                          }}
                        >
                          {item.label}
                        </span>
                      </div>
                      <span
                        className="font-mono text-[10px] font-semibold"
                        style={{ color: item.completed ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        {item.completed ? 'Verified ✓' : 'Incomplete'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <div className="flex items-center gap-2">
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition-opacity hover:opacity-75"
                      style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      View GitHub
                    </a>
                  )}
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3.5 py-2 rounded-lg font-mono text-xs font-medium transition-opacity hover:opacity-75"
                      style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                    >
                      <ExternalLink size={13} />
                      Live URL
                    </a>
                  )}
                </div>
                <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  Verified projects prove authentic software ability
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

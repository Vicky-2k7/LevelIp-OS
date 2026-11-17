import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import {
  Calendar, CheckCircle, HelpCircle, Lock, FolderGit2,
  Briefcase, RotateCcw, BookOpen, Scale, ArrowRight
} from 'lucide-react';
import { Badge } from '../common/Badge';

export const QuestionAnswerGrid: React.FC = () => {
  const {
    currentActiveMonth, skills, projects, research,
    dailyTasks, revisionNotes, setCurrentView, profile
  } = useRoadmap();

  const activeSkill = skills.find(s => s.id === 'skill-python') || skills[0];
  const nextProject = projects.find(p => p.id === 'proj-1-python-utility');

  // Academic vs Career balance
  const academicMins = dailyTasks.filter(t => t.category === 'academic').reduce((a, t) => a + t.estimatedMinutes, 0);
  const careerMins = dailyTasks.filter(t => t.category === 'must-have' || t.category === 'useful').reduce((a, t) => a + t.estimatedMinutes, 0);
  const totalMins = (academicMins + careerMins) || 1;
  const academicPct = Math.round((academicMins / totalMins) * 100);

  const cards = [
    {
      id: 'weekly-focus',
      icon: Calendar,
      label: 'Weekly Focus',
      color: 'var(--accent)',
      heading: 'What should I study this week?',
      body: currentActiveMonth.weeklyMilestones[2]?.title || 'Mid-Sem Exam Prep',
      items: currentActiveMonth.weeklyMilestones[2]?.tasks || [],
      action: { label: 'View 7-day plan', view: 'planner' },
    },
    {
      id: 'monthly-goal',
      icon: CheckCircle,
      label: 'Monthly Goal',
      color: '#60A5FA',
      heading: 'What should I finish this month?',
      body: currentActiveMonth.outputGoal,
      items: [],
      meta: `Progress: ${currentActiveMonth.progress}%`,
      action: { label: 'View roadmap', view: 'roadmap' },
    },
    {
      id: 'rationale',
      icon: HelpCircle,
      label: 'Strategic Rationale',
      color: 'var(--warn)',
      heading: 'Why am I learning this?',
      body: currentActiveMonth.whyLearn,
      items: [],
      action: null,
    },
    {
      id: 'prerequisites',
      icon: Lock,
      label: 'Prerequisites',
      color: 'var(--accent)',
      heading: 'What must I complete first?',
      body: null,
      checkItems: [
        { label: 'Python Syntax & Functions', done: true },
        { label: 'Turtle & OOP Basics', done: false, inProgress: true },
        { label: 'C++ STL (Feb 2027)', done: false },
      ],
      action: { label: 'Skill Tree', view: 'skills' },
    },
    {
      id: 'project-unlock',
      icon: FolderGit2,
      label: 'Project Unlock',
      color: 'var(--violet)',
      heading: 'What project unlocks next?',
      body: nextProject?.tagline || 'Complete Python core to unlock Project 1',
      title: nextProject?.title,
      meta: 'Unlocks: Jan 2027',
      action: { label: 'Projects Hub', view: 'projects' },
    },
    {
      id: 'career',
      icon: Briefcase,
      label: 'Career Alignment',
      color: 'var(--accent)',
      heading: 'Which roles does this prepare for?',
      tags: ['Software Engineer (SDE)', 'Python Backend Dev', 'API Engineer', 'AI/ML (Post-Core)'],
      body: 'Core placement foundation first. AI/ML specialization is optional, not a prerequisite.',
      action: { label: 'Placement Prep', view: 'placement' },
    },
    {
      id: 'balance',
      icon: Scale,
      label: 'Time Balance',
      color: '#60A5FA',
      heading: 'Academic vs Career time split?',
      body: `${academicPct}% Academic · ${100 - academicPct}% Career (based on today's estimated task time)`,
      items: [],
      action: { label: 'Daily Tracker', view: 'daily' },
    },
    {
      id: 'revision',
      icon: RotateCcw,
      label: 'Revision Due',
      color: 'var(--warn)',
      heading: 'What needs revision soon?',
      body: revisionNotes[0]
        ? `${revisionNotes[0].title} — next: ${revisionNotes[0].nextRevision}`
        : 'No revision notes yet',
      items: [],
      action: { label: 'Daily Tracker', view: 'daily' },
    },
    {
      id: 'research',
      icon: BookOpen,
      label: 'Research Status',
      color: 'var(--violet)',
      heading: 'Research paper progress?',
      body: `${research.title.slice(0, 60)}… — Stage: ${research.status}`,
      meta: `Deadline: ${research.submissionDeadline}`,
      action: { label: 'Research Tracker', view: 'research' },
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>Strategic Insights</h3>
        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>9 active cards</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {cards.map(card => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="rounded-lg p-3.5 flex flex-col justify-between hover:border-opacity-80 transition-all"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
            >
              <div className="space-y-2">
                {/* Label row */}
                <div className="flex items-center gap-1.5">
                  <Icon size={12} style={{ color: card.color }} />
                  <span className="text-[10px] font-semibold uppercase tracking-wide font-mono" style={{ color: card.color }}>
                    {card.label}
                  </span>
                </div>

                {/* Heading */}
                <h4 className="font-semibold leading-tight" style={{ fontSize: 13, color: 'var(--text-primary)' }}>
                  {card.heading}
                </h4>

                {/* Highlighted title (for project card) */}
                {card.title && (
                  <p className="font-semibold text-[12px]" style={{ color: 'var(--violet)' }}>{card.title}</p>
                )}

                {/* Body text */}
                {card.body && (
                  <p className="text-[12px] leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                    {card.body}
                  </p>
                )}

                {/* List items */}
                {card.items && card.items.length > 0 && (
                  <ul className="space-y-1">
                    {(card.items as string[]).map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                        <span style={{ color: 'var(--accent)', marginTop: 2 }}>•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Checklist items */}
                {card.checkItems && (
                  <div className="space-y-1">
                    {card.checkItems.map((ci, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[11px]">
                        <span style={{
                          color: ci.done ? 'var(--accent)' : ci.inProgress ? 'var(--warn)' : 'var(--text-disabled)',
                          fontSize: 10,
                          fontWeight: 700,
                        }}>
                          {ci.done ? '✓' : ci.inProgress ? '◐' : '○'}
                        </span>
                        <span style={{ color: ci.done ? 'var(--text-muted)' : 'var(--text-secondary)' }}>{ci.label}</span>
                        {ci.inProgress && (
                          <span className="text-[9px] px-1 rounded font-semibold" style={{ background: 'var(--warn-dim)', color: 'var(--warn)' }}>
                            active
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Tags */}
                {card.tags && (
                  <div className="flex flex-wrap gap-1">
                    {card.tags.map((tag, i) => (
                      <Badge key={i} category={i === 0 ? 'must-have' : i < 3 ? 'useful' : 'optional'}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Meta */}
                {card.meta && (
                  <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{card.meta}</div>
                )}
              </div>

              {/* Action link */}
              {card.action && (
                <button
                  onClick={() => setCurrentView(card.action!.view)}
                  className="mt-3 pt-2.5 flex items-center justify-between text-[11px] font-medium"
                  style={{
                    borderTop: '1px solid var(--border-subtle)',
                    color: 'var(--accent)',
                  }}
                >
                  <span>{card.action.label}</span>
                  <ArrowRight size={11} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

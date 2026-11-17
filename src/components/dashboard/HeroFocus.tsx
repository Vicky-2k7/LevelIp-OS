import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Target, CheckCircle2, ArrowRight, Clock, BookOpen, Sparkles, Zap } from 'lucide-react';

/** Returns "YYYY-MM-DD" in IST */
const getTodayIST = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

/** Returns live IST date string "Sunday, 8 Nov 2026" */
const getLiveDateIST = () =>
  new Date().toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/** Check academic protection window (Nov 8–30 2026) */
const isAcademicProtected = (today: string) =>
  today >= '2026-11-08' && today <= '2026-11-30';

export const HeroFocus: React.FC = () => {
  const { profile, currentActiveMonth, dailyTasks, toggleDailyTask, setCurrentView, careerTracks } = useRoadmap();

  const [liveDateStr, setLiveDateStr] = useState(getLiveDateIST());

  useEffect(() => {
    const timer = setInterval(() => setLiveDateStr(getLiveDateIST()), 60000);
    return () => clearInterval(timer);
  }, []);

  const todayStr = getTodayIST();
  const autoProtected = isAcademicProtected(todayStr);
  const isProtected = profile.academicProtectionActive || autoProtected;

  const todayTasks = dailyTasks.filter(t => t.date === todayStr);
  const pendingTasks = todayTasks.filter(t => !t.completed);
  const focusTask = pendingTasks.find(t => t.isExamTask) || pendingTasks[0] || todayTasks[0];
  const completedCount = todayTasks.filter(t => t.completed).length;

  // Find the active milestone from careerTracks (single source of truth)
  const activeMilestone = careerTracks
    .flatMap(t => t.milestones)
    .find(m => m.status === 'ongoing');

  // Active track for color
  const activeTrack = careerTracks.find(t =>
    t.milestones.some(m => m.status === 'ongoing')
  );

  return (
    <div
      className="rounded-lg p-4"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left: focus info */}
        <div className="flex-1 min-w-0 space-y-3">
          {/* Live date + phase pill */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded"
              style={{ background: 'var(--accent-dim)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
            >
              <Sparkles size={10} />
              Phase {currentActiveMonth.phaseId}
            </span>
            <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
              {liveDateStr}
            </span>
            {todayTasks.length > 0 && (
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {completedCount}/{todayTasks.length} tasks today
              </span>
            )}
          </div>

          {/* Heading */}
          <div>
            <div className="text-[10px] uppercase tracking-wider font-semibold mb-0.5" style={{ color: 'var(--text-muted)' }}>
              {isProtected ? 'Exam Period' : 'Primary Focus'}
            </div>
            <h2 className="font-bold leading-tight" style={{ fontSize: 20, color: 'var(--text-primary)' }}>
              {isProtected
                ? 'College Exam Revision — Academic Protection Active'
                : activeMilestone?.title || currentActiveMonth.primarySkill}
            </h2>

            {isProtected ? (
              <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                Career roadmap paused Nov 8–30 · Resumes Dec 3 from Python Turtle Days 18–19
              </p>
            ) : activeMilestone ? (
              <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {activeMilestone.description?.slice(0, 120)}…
              </p>
            ) : null}
          </div>

          {/* Course info */}
          <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
            <BookOpen size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span className="truncate">{profile.currentCourse}</span>
          </div>

          {/* Active milestone progress */}
          {activeMilestone && !isProtected && (
            <div className="rounded p-2.5" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Zap size={11} style={{ color: activeTrack?.color || 'var(--warn)' }} />
                  <span className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: activeTrack?.color || 'var(--warn)' }}>
                    Active Milestone
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold tabnum" style={{ color: activeTrack?.color || 'var(--warn)' }}>
                  {activeMilestone.progress}% · {activeMilestone.targetMonth}
                </span>
              </div>
              <div className="rounded-full overflow-hidden" style={{ height: 3, background: 'var(--bg-card)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${activeMilestone.progress}%`, background: activeTrack?.color || 'var(--warn)', transition: 'width 0.4s ease' }}
                />
              </div>
            </div>
          )}

          {/* Today's focus task */}
          {focusTask && (
            <div
              className="rounded p-3 flex items-start gap-3"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <button
                onClick={() => toggleDailyTask(focusTask.id)}
                className="mt-0.5 flex-shrink-0 rounded transition-colors"
                style={{ color: focusTask.completed ? 'var(--accent)' : 'var(--text-muted)' }}
                title="Toggle task"
              >
                <CheckCircle2 size={16} />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wide font-mono" style={{ color: 'var(--accent)' }}>
                    Today's Focus Task
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-mono flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                    <Clock size={10} />
                    {focusTask.estimatedMinutes}m
                  </span>
                </div>
                <p
                  className="text-[12px] font-medium leading-relaxed"
                  style={{
                    color: focusTask.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                    textDecoration: focusTask.completed ? 'line-through' : 'none',
                  }}
                >
                  {focusTask.title}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right: action buttons */}
        <div className="flex lg:flex-col gap-2 lg:w-44 flex-shrink-0">
          <button
            onClick={() => setCurrentView('daily')}
            className="flex-1 lg:flex-none btn btn-primary justify-center py-2.5"
            style={{ fontSize: 12, fontWeight: 600 }}
          >
            <Target size={13} />
            Start Session
          </button>
          <button
            onClick={() => setCurrentView('roadmap')}
            className="flex-1 lg:flex-none btn btn-secondary justify-center py-2"
            style={{ fontSize: 12 }}
          >
            View Roadmap
            <ArrowRight size={12} />
          </button>
          <button
            onClick={() => setCurrentView('skills')}
            className="flex-1 lg:flex-none btn btn-ghost justify-center py-2"
            style={{ fontSize: 12, border: '1px solid var(--border)' }}
          >
            Skill Tree
            <ArrowRight size={12} />
          </button>
          <button
            onClick={() => setCurrentView('planner')}
            className="flex-1 lg:flex-none btn btn-ghost justify-center py-2"
            style={{ fontSize: 12, border: '1px solid var(--border)' }}
          >
            Weekly Plan
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

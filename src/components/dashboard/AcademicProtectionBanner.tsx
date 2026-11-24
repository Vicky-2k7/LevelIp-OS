import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { ShieldAlert, Shield } from 'lucide-react';

/** Returns "YYYY-MM-DD" in IST */
const getTodayIST = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

/** Check if today falls within academic protection window */
const isInProtectionWindow = (today: string) => {
  // Full academic protection: Nov 8 – Nov 30 2026
  const start = '2026-11-08';
  const end   = '2026-11-30';
  return today >= start && today <= end;
};

/** Check if today is in the travel/recovery buffer */
const isInBuffer = (today: string) => {
  return today >= '2026-12-01' && today <= '2026-12-02';
};

export const AcademicProtectionBanner: React.FC = () => {
  const { profile, toggleAcademicProtection } = useRoadmap();
  const today = getTodayIST();

  const autoProtected = isInProtectionWindow(today);
  const inBuffer = isInBuffer(today);

  // Show if either manually enabled or auto-detected window is active
  const shouldShow = profile.academicProtectionActive || autoProtected || inBuffer;

  if (!shouldShow) return null;

  if (inBuffer) {
    return (
      <div
        className="rounded-lg p-3 flex items-center gap-3"
        style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)' }}
      >
        <Shield size={15} style={{ color: 'var(--info)', flexShrink: 0 }} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[12px]" style={{ color: 'var(--info)' }}>
              Travel / Recovery Buffer
            </span>
            <span className="text-[11px] font-mono" style={{ color: 'var(--text-secondary)' }}>
              Dec 1–2, 2026
            </span>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Career roadmap resumes Dec 3 — Python from Turtle Days 18–19
            </span>
          </div>
        </div>
      </div>
    );
  }

  const examPeriod = profile.examPeriods.find(ep => {
    return today >= ep.startDate && today <= ep.endDate;
  }) || profile.examPeriods[0];

  const isAutoActive = autoProtected && !profile.academicProtectionActive;

  return (
    <div
      className="rounded-lg p-3 flex items-center gap-3"
      style={{
        background: 'var(--amber-dim)',
        border: '1px solid var(--amber)',
      }}
    >
      <ShieldAlert size={16} style={{ color: 'var(--warn)', flexShrink: 0 }} />

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-semibold text-[12px]" style={{ color: 'var(--warn)' }}>
            Academic Protection Mode {isAutoActive ? '(Auto-detected)' : 'Active'}
          </span>
          <span className="text-[11px] font-mono" style={{ color: 'var(--text-secondary)' }}>
            Nov 8 → Nov 30, 2026
          </span>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Semester exams · Career deadlines paused · Academics prioritized
          </span>
        </div>

        {examPeriod?.subjects && examPeriod.subjects.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1.5">
            {examPeriod.subjects.map((s, i) => (
              <span
                key={i}
                className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                style={{ background: '#F4B74015', color: 'var(--warn)', border: '1px solid #F4B74020' }}
              >
                {s}
              </span>
            ))}
          </div>
        )}

        <div className="mt-1.5 text-[10px]" style={{ color: 'var(--text-muted)' }}>
          Career roadmap resumes <strong style={{ color: 'var(--accent)' }}>3 December 2026</strong> — Python from Turtle Days 18–19
        </div>
      </div>

      {!isAutoActive && (
        <button
          onClick={toggleAcademicProtection}
          className="btn flex-shrink-0"
          style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)', fontSize: 11 }}
          title="Disable exam mode"
        >
          <Shield size={12} />
          Disable
        </button>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { RoadmapMonth } from '../../types/roadmap';
import { Clock, AlertTriangle, ArrowRight, X } from 'lucide-react';

interface ScheduleShiftModalProps {
  month: RoadmapMonth;
  onClose: () => void;
}

export const ScheduleShiftModal: React.FC<ScheduleShiftModalProps> = ({ month, onClose }) => {
  const { shiftRoadmapSchedule } = useRoadmap();
  const [delayMonths, setDelayMonths] = useState<number>(1);
  const [applied, setApplied] = useState<boolean>(false);

  const handleApplyShift = () => {
    shiftRoadmapSchedule(month.id, delayMonths);
    setApplied(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: 'rgba(0,0,0,0.7)' }}
    >
      <div
        className="w-full max-w-lg rounded-2xl p-6 shadow-2xl"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between pb-4"
          style={{ borderBottom: '1px solid var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" style={{ color: 'var(--warn)' }} />
            <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Adjust Timeline &amp; Shift Schedule
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {applied ? (
          <div className="py-8 text-center space-y-2">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto text-xl font-bold"
              style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent)' }}
            >
              ✓
            </div>
            <h4 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              Schedule Cascaded Forward!
            </h4>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              Subsequent months and project unlock target dates have been shifted by +{delayMonths} month(s).
            </p>
          </div>
        ) : (
          <div className="space-y-4 pt-4">
            {/* Current course info */}
            <div
              className="p-3.5 rounded-xl"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
            >
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                Current Course / Month:
              </span>
              <p className="text-sm font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                {month.monthYear} — {month.primarySkill}
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                If mastery takes more time than anticipated, our strict rule prevents skipping or stacking parallel courses.
                We shift future milestones forward smoothly.
              </p>
            </div>

            {/* Month selector */}
            <div className="space-y-2">
              <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                Extend this course duration by:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setDelayMonths(num)}
                    className="py-2 px-3 rounded-lg text-xs font-mono font-medium text-center transition-all"
                    style={
                      delayMonths === num
                        ? { background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.4)', color: 'var(--warn)' }
                        : { background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-muted)' }
                    }
                  >
                    +{num} {num === 1 ? 'Month' : 'Months'}
                  </button>
                ))}
              </div>
            </div>

            {/* Warning box */}
            <div
              className="p-3 rounded-lg text-xs flex items-start gap-2"
              style={{
                background: 'rgba(245,158,11,0.08)',
                border: '1px solid rgba(245,158,11,0.25)',
                color: 'rgba(253,230,138,0.9)',
              }}
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>
                Cascading adjustment: All subsequent months, project unlock dates, and placement sprints will update automatically.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyShift}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs shadow-lg transition-colors"
                style={{ background: 'var(--warn)', color: '#0f172a' }}
              >
                <span>Confirm &amp; Cascade Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Circle,
  X,
} from 'lucide-react';
import { isValidDDMMYYYY } from './researchDateUtils';
import { MonthlyStage } from './researchTypes';

interface MonthlyStageModalProps {
  month: MonthlyStage;
  totalMonths: number;
  onClose: () => void;
  onUpdateMonth: (monthId: string, updates: Partial<MonthlyStage>) => void;
  onToggleMilestone: (monthId: string, milestoneId: string) => void;
  onCarryUnfinished: (fromMonthNumber: number, toMonthNumber: number) => void;
}

export const MonthlyStageModal: React.FC<MonthlyStageModalProps> = ({
  month,
  totalMonths,
  onClose,
  onUpdateMonth,
  onToggleMilestone,
  onCarryUnfinished,
}) => {
  const [startDate, setStartDate] = useState(month.startDate);
  const [endDate, setEndDate] = useState(month.endDate);
  const [status, setStatus] = useState<MonthlyStage['status']>(month.status);
  const [outcome, setOutcome] = useState(month.expectedOutcome);
  const [dateErr, setDateErr] = useState('');

  const done = month.milestones.filter(m => m.completed).length;
  const total = month.milestones.length;
  const unfinishedCount = total - done;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidDDMMYYYY(startDate) || !isValidDDMMYYYY(endDate)) {
      setDateErr('Use strict DD-MM-YYYY format (e.g. 10-12-2026).');
      return;
    }
    setDateErr('');
    onUpdateMonth(month.id, {
      startDate: startDate.trim(),
      endDate: endDate.trim(),
      status,
      expectedOutcome: outcome.trim(),
    });
    onClose();
  };

  return (
    <div className="jarvis-modal-backdrop" onClick={onClose}>
      <div className="jarvis-modal p-5 w-full max-w-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--cyan)' }}>
              Monthly Roadmap · Stage {month.monthNumber} of {totalMonths}
            </span>
            <h3
              className="font-bold text-[16px] mt-0.5"
              style={{ color: 'var(--text-primary)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {month.title}
            </h3>
          </div>
          <button onClick={onClose} className="btn btn-ghost p-1.5">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                Start (DD-MM-YYYY)
              </label>
              <input
                className="input font-mono"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                placeholder="DD-MM-YYYY"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                End (DD-MM-YYYY)
              </label>
              <input
                className="input font-mono"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                placeholder="DD-MM-YYYY"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                Stage Status
              </label>
              <select
                className="input"
                value={status}
                onChange={e => setStatus(e.target.value as MonthlyStage['status'])}
              >
                <option value="upcoming">Upcoming</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {dateErr && (
            <div className="text-[11px] font-mono" style={{ color: 'var(--red)' }}>
              {dateErr}
            </div>
          )}

          <div>
            <label className="block text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
              Expected Outcome
            </label>
            <input
              className="input"
              value={outcome}
              onChange={e => setOutcome(e.target.value)}
            />
          </div>

          {/* Milestones Checklist */}
          <div
            className="p-3.5 rounded-lg space-y-2"
            style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span style={{ color: 'var(--text-muted)' }}>
                Milestones ({done}/{total})
              </span>
              <span style={{ color: pct === 100 ? 'var(--teal)' : 'var(--cyan)', fontWeight: 700 }}>
                {pct}%
              </span>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${pct}%`, background: pct === 100 ? 'var(--teal)' : 'var(--cyan)' }}
              />
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pt-1 pr-1">
              {month.milestones.map(ms => (
                <div
                  key={ms.id}
                  onClick={() => onToggleMilestone(month.id, ms.id)}
                  className="flex items-start gap-2.5 p-2 rounded cursor-pointer transition-colors hover:opacity-90"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                >
                  <span className="mt-0.5 shrink-0" style={{ color: ms.completed ? 'var(--teal)' : 'var(--text-disabled)' }}>
                    {ms.completed ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  </span>
                  <span
                    className="text-[12px] leading-snug"
                    style={{
                      color: ms.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                      textDecoration: ms.completed ? 'line-through' : 'none',
                    }}
                  >
                    {ms.text}
                  </span>
                </div>
              ))}
            </div>

            {month.monthNumber < totalMonths && unfinishedCount > 0 && (
              <div className="pt-2 flex items-center justify-between gap-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <span className="text-[11px]" style={{ color: 'var(--amber)' }}>
                  {unfinishedCount} unfinished item{unfinishedCount > 1 ? 's' : ''} can carry forward cleanly without marking complete
                </span>
                <button
                  type="button"
                  onClick={() => onCarryUnfinished(month.monthNumber, month.monthNumber + 1)}
                  className="btn btn-secondary shrink-0"
                  style={{ fontSize: 11 }}
                >
                  Carry Unfinished <ArrowRight size={12} /> M{month.monthNumber + 1}
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
            <span className="text-[11px] font-mono flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
              <Calendar size={11} /> {startDate} → {endDate}
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
              <button type="submit" className="btn btn-primary"><Check size={13} /> Save Month</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

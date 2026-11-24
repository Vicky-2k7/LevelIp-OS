import React from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Clock, ArrowRight } from 'lucide-react';
import { Badge } from '../common/Badge';

export const UpcomingDeadlines: React.FC = () => {
  const { calendarEvents, profile, setCurrentView } = useRoadmap();

  const today = new Date(
    new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  );
  today.setHours(0, 0, 0, 0);

  const upcoming = [...calendarEvents]
    .filter(e => {
      // Exclude research events from the main career dashboard
      if (e.type === 'research') return false;
      return new Date(e.date + 'T00:00:00') >= today;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  // Days to placement
  const placementDateMs = new Date(profile.placementSeasonStart).getTime();
  const daysToPlacement = Math.max(0, Math.ceil((placementDateMs - today.getTime()) / 86400000));

  return (
    <div className="jarvis-card p-4 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={15} style={{ color: 'var(--warn)' }} />
          <span className="font-semibold text-[13px]" style={{ color: 'var(--text-primary)' }}>
            Upcoming Deadlines
          </span>
        </div>
        <button
          onClick={() => setCurrentView('calendar')}
          className="text-[11px] font-medium"
          style={{ color: 'var(--accent)' }}
        >
          Calendar →
        </button>
      </div>

      {/* Placement countdown */}
      <div
        className="flex items-center justify-between rounded p-2.5"
        style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)' }}
      >
        <div>
          <div className="text-[11px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            3rd-Year Placement Season
          </div>
          <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            Target: {profile.placementSeasonStart}
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold font-mono tabnum text-[22px] leading-tight" style={{ color: 'var(--accent)' }}>
            {daysToPlacement}
          </div>
          <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>days left</div>
        </div>
      </div>

      {/* Events */}
      <div className="space-y-1.5">
        {upcoming.length === 0 && (
          <p className="text-[12px] text-center py-4" style={{ color: 'var(--text-muted)' }}>
            No upcoming events
          </p>
        )}
        {upcoming.map(evt => {
          const evtDate = new Date(evt.date + 'T00:00:00');
          const daysAway = Math.ceil((evtDate.getTime() - today.getTime()) / 86400000);
          const isExam = evt.type === 'exam';
          const isOverdue = daysAway < 0;
          const isUrgent = daysAway <= 7;

          const itemBg = isOverdue ? 'var(--red-dim)' : isExam ? 'var(--warn-dim)' : 'var(--bg-elevated)';
          const itemBorder = isOverdue ? 'var(--red)' : isExam ? 'var(--warn)' : 'var(--border-subtle)';
          const dateColor = isOverdue ? 'var(--red)' : isExam ? 'var(--warn)' : 'var(--text-primary)';
          const labelColor = isOverdue ? 'var(--red)' : isExam ? 'var(--warn)' : 'var(--text-muted)';

          return (
            <div
              key={evt.id}
              onClick={() => setCurrentView('calendar')}
              className="jarvis-card flex items-center gap-3 p-2 cursor-pointer"
              style={{
                background: itemBg,
                border: `1px solid ${itemBorder}30`,
              }}
            >
              {/* Date block */}
              <div
                className="text-center rounded px-1.5 py-1 flex-shrink-0"
                style={{
                  background: isOverdue ? 'var(--red-dim)' : isExam ? '#F4B74020' : 'var(--bg-card)',
                  border: `1px solid ${itemBorder}30`,
                  minWidth: 40,
                }}
              >
                <div className="text-[9px] uppercase font-bold tracking-wide" style={{ color: labelColor }}>
                  {evtDate.toLocaleString('default', { month: 'short' })}
                </div>
                <div className="font-bold text-[14px] leading-tight tabnum" style={{ color: dateColor }}>
                  {evtDate.getDate()}
                </div>
              </div>

              {/* Title + desc */}
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-semibold truncate" style={{ color: isOverdue ? 'var(--red)' : 'var(--text-primary)' }}>
                  {evt.title}
                </div>
                <div className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {isOverdue ? (
                    <span style={{ color: 'var(--red)' }}>Overdue</span>
                  ) : isUrgent ? (
                    <span style={{ color: isExam ? 'var(--warn)' : 'var(--accent)' }}>
                      {daysAway === 0 ? 'Today' : daysAway === 1 ? 'Tomorrow' : `In ${daysAway} days`}
                    </span>
                  ) : (
                    evt.description?.slice(0, 50) || `In ${daysAway} days`
                  )}
                </div>
              </div>

              <Badge category={evt.type === 'exam' ? 'academic' : evt.category}>
                {evt.type.replace('-', ' ')}
              </Badge>
            </div>
          );
        })}
      </div>
    </div>
  );
};

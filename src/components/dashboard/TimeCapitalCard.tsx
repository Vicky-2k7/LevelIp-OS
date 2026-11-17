import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Gem, Clock, TrendingUp, Zap } from 'lucide-react';

/** Returns IST "HH:MM:SS" string */
const getISTTime = () =>
  new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

const getPlacementCountdown = (targetDate: string) => {
  const now = Date.now();
  const target = new Date(targetDate + 'T00:00:00+05:30').getTime();
  const diff = Math.max(0, target - now);
  const totalDays = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { totalDays, hours, minutes, seconds };
};

/** Minutes elapsed since midnight IST */
const getISTMinutesElapsed = () => {
  const now = new Date();
  const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  return ist.getHours() * 60 + ist.getMinutes();
};

export const TimeCapitalCard: React.FC = () => {
  const { profile } = useRoadmap();
  const [time, setTime] = useState(getISTTime());
  const [countdown, setCountdown] = useState(getPlacementCountdown(profile.placementSeasonStart));
  const [minutesElapsed, setMinutesElapsed] = useState(getISTMinutesElapsed());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getISTTime());
      setCountdown(getPlacementCountdown(profile.placementSeasonStart));
      setMinutesElapsed(getISTMinutesElapsed());
    }, 1000);
    return () => clearInterval(timer);
  }, [profile.placementSeasonStart]);

  const valueUsedToday = Math.round(minutesElapsed * 16.67);
  const dayProgress = Math.min(100, Math.round((minutesElapsed / (24 * 60)) * 100));

  return (
    <div
      className="rounded-lg p-4"
      style={{
        background: 'linear-gradient(135deg, var(--bg-card) 0%, rgba(245,158,11,0.04) 100%)',
        border: '1px solid rgba(245,158,11,0.3)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20, width: 120, height: 120,
        background: 'radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="flex flex-col lg:flex-row gap-4 relative">
        {/* Left: Brand + values */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <Gem size={14} style={{ color: '#f59e0b' }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#f59e0b' }}>
              TIME IS CAPITAL
            </span>
          </div>

          {/* Value row */}
          <div className="flex flex-wrap items-baseline gap-3 mb-2">
            <div>
              <div className="font-bold leading-none" style={{ fontSize: 26, color: '#f59e0b', fontVariantNumeric: 'tabular-nums' }}>
                ₹24,000
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wide mt-0.5" style={{ color: 'rgba(245,158,11,0.6)' }}>
                per full day
              </div>
            </div>
            <div style={{ color: 'var(--border)', fontSize: 20 }}>·</div>
            <div className="text-center">
              <div className="font-bold font-mono" style={{ fontSize: 16, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>₹1,000</div>
              <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>per hour</div>
            </div>
            <div style={{ color: 'var(--border)', fontSize: 20 }}>·</div>
            <div className="text-center">
              <div className="font-bold font-mono" style={{ fontSize: 16, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>₹16.67</div>
              <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>per minute</div>
            </div>
          </div>

          <p className="text-[11px] italic mb-3" style={{ color: 'var(--text-muted)' }}>
            "Your time has a value. Spend it deliberately."
          </p>

          {/* Day progress bar */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                Today's time-value used (est.)
              </span>
              <span className="text-[10px] font-mono font-semibold" style={{ color: '#f59e0b', fontVariantNumeric: 'tabular-nums' }}>
                ₹{valueUsedToday.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="rounded-full overflow-hidden" style={{ height: 4, background: 'var(--bg-elevated)' }}>
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${dayProgress}%`, background: 'linear-gradient(90deg, #f59e0b, #fbbf24)' }}
              />
            </div>
            <div className="text-[9px] mt-1" style={{ color: 'var(--text-disabled)' }}>
              Motivational estimate · {minutesElapsed} min elapsed today
            </div>
          </div>
        </div>

        {/* Right: live clock + countdown */}
        <div className="flex lg:flex-col gap-3 lg:gap-2 lg:w-44 flex-shrink-0 items-start lg:items-end">
          {/* Clock */}
          <div className="text-right">
            <div className="flex items-center gap-1.5 justify-end mb-0.5">
              <Clock size={11} style={{ color: 'var(--text-muted)' }} />
              <span className="text-[9px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>IST Live</span>
            </div>
            <div className="font-mono font-bold" style={{ fontSize: 20, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums', letterSpacing: '0.02em' }}>
              {time}
            </div>
          </div>

          {/* Placement countdown */}
          <div className="text-right">
            <div className="flex items-center gap-1.5 justify-end mb-0.5">
              <TrendingUp size={11} style={{ color: 'var(--accent)' }} />
              <span className="text-[9px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>Placement Target</span>
            </div>
            <div className="font-mono font-bold" style={{ fontSize: 15, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums' }}>
              {countdown.totalDays}d {String(countdown.hours).padStart(2, '0')}h {String(countdown.minutes).padStart(2, '0')}m
            </div>
            <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>to Jul 1, 2028</div>
          </div>

          {/* Daily motivation */}
          <div className="hidden lg:flex items-center gap-1 mt-auto">
            <Zap size={10} style={{ color: '#f59e0b', flexShrink: 0 }} />
            <span className="text-[9px]" style={{ color: 'var(--text-disabled)' }}>
              Every minute compounds
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

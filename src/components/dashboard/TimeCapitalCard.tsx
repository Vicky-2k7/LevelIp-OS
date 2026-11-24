import React, { useState, useEffect } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import { Gem, TrendingUp, Zap } from 'lucide-react';

// ── helpers ─────────────────────────────────────────────────────────────────

/** 12-hour local time string: "05:17:42 PM" */
const getLocalTime12h = () => {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

/** Short date: "Mon, 24 Nov 2026" */
const getLocalDateStr = () => {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/** Seconds remaining until end of local day */
const getSecondsRemaining = (): number => {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  return Math.max(0, Math.floor((endOfDay.getTime() - now.getTime()) / 1000));
};

/** Placement countdown from now until targetDate (IST midnight) */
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

// ── component ────────────────────────────────────────────────────────────────

export const TimeCapitalCard: React.FC = () => {
  const { profile } = useRoadmap();

  const [time12h, setTime12h]       = useState(getLocalTime12h());
  const [dateStr, setDateStr]       = useState(getLocalDateStr());
  const [secondsLeft, setSecondsLeft] = useState(getSecondsRemaining());
  const [countdown, setCountdown]   = useState(
    getPlacementCountdown(profile.placementSeasonStart)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime12h(getLocalTime12h());
      setDateStr(getLocalDateStr());
      setSecondsLeft(getSecondsRemaining());
      setCountdown(getPlacementCountdown(profile.placementSeasonStart));
    }, 1000);
    return () => clearInterval(timer);
  }, [profile.placementSeasonStart]);

  // Derived values
  const minutesLeft    = Math.floor(secondsLeft / 60);
  const hoursLeft      = Math.floor(minutesLeft / 60);
  const minsLeft       = minutesLeft % 60;
  const remainingValue = Math.round((secondsLeft / 60) * 16.67); // ₹16.67/min
  const remainingPct   = Math.min(100, Math.round((secondsLeft / 86400) * 100));

  // Split time12h into hh:mm:ss and AM/PM parts for styling
  const timeParts = time12h.match(/^(\d{1,2}:\d{2}:\d{2})\s*(am|pm)$/i);
  const hms  = timeParts ? timeParts[1] : time12h;
  const ampm = timeParts ? timeParts[2].toUpperCase() : '';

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

        {/* ── LEFT: remaining value + rates ── */}
        <div className="flex-1 min-w-0">
          {/* Header label */}
          <div className="flex items-center gap-2 mb-3">
            <Gem size={14} style={{ color: 'var(--amber)' }} />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--amber)' }}>
              TIME IS CAPITAL
            </span>
          </div>

          {/* PRIMARY: remaining value */}
          <div className="mb-1">
            <div
              className="font-bold leading-none"
              style={{
                fontSize: 30,
                color: 'var(--amber)',
                fontFamily: "'JetBrains Mono', monospace",
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              ₹{remainingValue.toLocaleString('en-IN')}
            </div>
            <div
              className="text-[10px] font-bold uppercase tracking-widest mt-0.5"
              style={{ color: 'rgba(245,158,11,0.65)' }}
            >
              REMAINING TODAY
            </div>
            <div
              className="text-[11px] font-mono mt-0.5"
              style={{ color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}
            >
              {hoursLeft}h {minsLeft}m remaining
            </div>
          </div>

          {/* Progress bar: shows how much of the day REMAINS */}
          <div className="mb-3 mt-2">
            <div className="rounded-full overflow-hidden" style={{ height: 5, background: 'var(--bg-elevated)' }}>
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${remainingPct}%`,
                  background: `linear-gradient(90deg, var(--cyan), var(--amber))`,
                }}
              />
            </div>
            <div className="text-[9px] mt-1" style={{ color: 'var(--text-disabled)' }}>
              {remainingPct}% of day remaining · ₹16.67/min ticking
            </div>
          </div>

          {/* SECONDARY: rate table */}
          <div className="flex flex-wrap items-baseline gap-3">
            <div>
              <div
                className="font-bold font-mono"
                style={{ fontSize: 15, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}
              >
                ₹24,000
              </div>
              <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>per full day</div>
            </div>
            <div style={{ color: 'var(--border)', fontSize: 18 }}>·</div>
            <div>
              <div
                className="font-bold font-mono"
                style={{ fontSize: 15, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}
              >
                ₹1,000
              </div>
              <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>per hour</div>
            </div>
            <div style={{ color: 'var(--border)', fontSize: 18 }}>·</div>
            <div>
              <div
                className="font-bold font-mono"
                style={{ fontSize: 15, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}
              >
                ₹16.67
              </div>
              <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>per minute</div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: 12h clock + date + placement countdown ── */}
        <div className="flex lg:flex-col gap-3 lg:gap-2 lg:w-48 flex-shrink-0 items-start lg:items-end">

          {/* 12-hour clock */}
          <div className="text-right">
            <div className="flex items-baseline gap-1.5 justify-end mb-0.5">
              <span
                className="font-bold"
                style={{
                  fontSize: 22,
                  color: 'var(--cyan)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontVariantNumeric: 'tabular-nums',
                  letterSpacing: '0.03em',
                }}
              >
                {hms}
              </span>
              <span
                className="font-bold"
                style={{
                  fontSize: 12,
                  color: 'var(--cyan)',
                  fontFamily: "'JetBrains Mono', monospace",
                  opacity: 0.75,
                }}
              >
                {ampm}
              </span>
            </div>
            <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
              {dateStr}
            </div>
          </div>

          {/* Placement countdown */}
          <div className="text-right">
            <div className="flex items-center gap-1.5 justify-end mb-0.5">
              <TrendingUp size={11} style={{ color: 'var(--accent)' }} />
              <span className="text-[9px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                Placement Target
              </span>
            </div>
            <div
              className="font-mono font-bold"
              style={{ fontSize: 15, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums' }}
            >
              {countdown.totalDays}d {String(countdown.hours).padStart(2, '0')}h {String(countdown.minutes).padStart(2, '0')}m
            </div>
            <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>to Jul 1, 2028</div>
          </div>

          {/* Daily motivation */}
          <div className="hidden lg:flex items-center gap-1 mt-auto">
            <Zap size={10} style={{ color: 'var(--amber)', flexShrink: 0 }} />
            <span className="text-[9px]" style={{ color: 'var(--text-disabled)' }}>
              Every minute compounds
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

import {
  CalendarEvent,
  CareerTrack,
  DailyTask,
  DsaProblem,
  MilestoneStatus,
  RoadmapMonth,
  SkillCategory,
} from '../types/roadmap';
import { TrackKey } from '../components/research/researchTypes';
import { loadResearchCommandState } from '../components/research/researchBridge';
import { ddmmyyyyToISO } from '../components/research/researchDateUtils';

export type UnifiedTaskSource =
  | 'Daily'
  | 'Career'
  | 'Weekly Planner'
  | 'Research'
  | 'DSA'
  | 'Projects';

export interface UnifiedScheduledTask {
  uid: string;
  source: UnifiedTaskSource;
  date: string; // canonical local YYYY-MM-DD
  dateDisplay: string; // strict DD-MM-YYYY
  title: string;
  subtitle?: string;
  category: SkillCategory;
  estimatedMinutes: number;
  completed: boolean;
  isExamTask?: boolean;
  rawDailyTask?: DailyTask;
  weeklyRef?: { monthId: string; weekIndex: number };
  careerRef?: { trackId: string; milestoneId: string; currentStatus: MilestoneStatus };
  dsaRef?: { problemId: string };
  calendarRef?: { eventId: string };
  researchRef?: { kind: 'weekly-task' | 'block'; id: string; track: TrackKey };
}

// ─── Pure Local Date Helpers (Zero UTC Shift) ───────────────────────────────

export const parseLocalISODate = (iso: string): Date | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const dt = new Date(year, month - 1, day);
  if (
    dt.getFullYear() !== year ||
    dt.getMonth() !== month - 1 ||
    dt.getDate() !== day
  ) {
    return null;
  }
  dt.setHours(0, 0, 0, 0);
  return dt;
};

export const formatLocalISO = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const getTodayLocalISO = (): string => formatLocalISO(new Date());

export const formatISOToDDMMYYYY = (iso: string): string => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return iso;
  return `${m[3]}-${m[2]}-${m[1]}`;
};

export const getLastNDaysLocalISO = (
  n: number,
  todayISO: string = getTodayLocalISO()
): string[] => {
  const base = parseLocalISODate(todayISO) || new Date();
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    days.push(formatLocalISO(d));
  }
  return days;
};

export const getCurrentMonthDaysUpToTodayISO = (
  todayISO: string = getTodayLocalISO()
): string[] => {
  const today = parseLocalISODate(todayISO) || new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), 1);
  const days: string[] = [];
  const cursor = new Date(start);
  while (cursor <= today) {
    days.push(formatLocalISO(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
};

export const getLocalWeekdayShort = (iso: string): string => {
  const dt = parseLocalISODate(iso);
  if (!dt) return iso;
  return dt.toLocaleDateString('en-US', { weekday: 'short' });
};

export const formatPctValue = (done: number, total: number): number => {
  if (total <= 0) return 0;
  return +((done / total) * 100).toFixed(2);
};

// ─── Unified Task Collector (Single Source of Truth) ─────────────────────────

export interface UnifiedTaskInputs {
  dailyTasks: DailyTask[];
  months: RoadmapMonth[];
  careerTracks: CareerTrack[];
  dsaProblems: DsaProblem[];
  calendarEvents: CalendarEvent[];
}

export const collectUnifiedScheduledTasks = ({
  dailyTasks,
  months,
  careerTracks,
  dsaProblems,
  calendarEvents,
}: UnifiedTaskInputs): UnifiedScheduledTask[] => {
  const results: UnifiedScheduledTask[] = [];
  const seenUids = new Set<string>();
  const seenDateTitle = new Set<string>();

  const pushUnique = (item: UnifiedScheduledTask) => {
    if (!parseLocalISODate(item.date)) return;
    if (seenUids.has(item.uid)) return;
    const dedupeKey = `${item.date}::${item.title.trim().toLowerCase()}`;
    if (seenDateTitle.has(dedupeKey)) return;
    seenUids.add(item.uid);
    seenDateTitle.add(dedupeKey);
    results.push(item);
  };

  // 1. Daily Tasks (skip cancelled/skipped)
  dailyTasks.forEach(task => {
    if (task.status === 'cancelled' || task.status === 'skipped') return;
    if (!task.date) return;
    pushUnique({
      uid: `daily:${task.id}`,
      source: 'Daily',
      date: task.date,
      dateDisplay: formatISOToDDMMYYYY(task.date),
      title: task.title,
      subtitle: task.notes,
      category: task.category,
      estimatedMinutes: task.estimatedMinutes || 30,
      completed: Boolean(task.completed),
      isExamTask: task.isExamTask,
      rawDailyTask: task,
    });
  });

  // 2. Research Tracker (explicitly scheduled weekly tasks + logged daily 3-hour blocks)
  const researchState = loadResearchCommandState();
  researchState.weeks.forEach(w => {
    w.tasks.forEach(wt => {
      if (!wt.scheduledDate) return;
      const iso = ddmmyyyyToISO(wt.scheduledDate);
      if (!iso) return;
      pushUnique({
        uid: `research-wt:${wt.id}`,
        source: 'Research',
        date: iso,
        dateDisplay: wt.scheduledDate,
        title: wt.title,
        subtitle: `Research Week ${w.weekNumber}`,
        category: 'optional',
        estimatedMinutes: 30,
        completed: wt.status === 'completed',
        researchRef: { kind: 'weekly-task', id: wt.id, track: wt.track },
      });
    });
  });

  const blockLabels: { key: TrackKey; title: string }[] = [
    { key: 'papers', title: 'Research Track A: Papers & Academic Writing (60m)' },
    { key: 'learning', title: 'Research Track B: Technical Learning (60m)' },
    { key: 'building', title: 'Research Track C: Practical Building (60m)' },
  ];

  Object.entries(researchState.dailyHoursByDate || {}).forEach(([ddmmyyyy, log]) => {
    const iso = ddmmyyyyToISO(ddmmyyyy);
    if (!iso || !log) return;
    const hasActivity =
      log.papers.completed ||
      log.papers.completedMinutes > 0 ||
      log.learning.completed ||
      log.learning.completedMinutes > 0 ||
      log.building.completed ||
      log.building.completedMinutes > 0;
    if (!hasActivity) return;

    blockLabels.forEach(blk => {
      const slot = log[blk.key];
      pushUnique({
        uid: `research-block:${iso}:${blk.key}`,
        source: 'Research',
        date: iso,
        dateDisplay: ddmmyyyy,
        title: blk.title,
        subtitle: `${slot.completedMinutes || 0}m logged`,
        category: 'optional',
        estimatedMinutes: slot.plannedMinutes || 60,
        completed: Boolean(slot.completed),
        researchRef: { kind: 'block', id: `research-block-${blk.key}`, track: blk.key },
      });
    });
  });

  // 3. Weekly Planner / Master Roadmap Monthly Milestones
  months.forEach(month => {
    const mStart = parseLocalISODate(month.targetDate);
    if (!mStart) return;
    month.weeklyMilestones.forEach((wm, wmIdx) => {
      const d = new Date(mStart);
      d.setDate(mStart.getDate() + (wm.week - 1) * 7);
      const iso = formatLocalISO(d);
      pushUnique({
        uid: `weekly:${month.id}:${wmIdx}`,
        source: 'Weekly Planner',
        date: iso,
        dateDisplay: formatISOToDDMMYYYY(iso),
        title: wm.title,
        subtitle: `${month.monthYear} · Week ${wm.week}`,
        category: month.skillCategory,
        estimatedMinutes: 60,
        completed: Boolean(wm.completed),
        weeklyRef: { monthId: month.id, weekIndex: wmIdx },
      });
    });
  });

  // 4. Career Roadmap Milestones (core tracks + optional if active/completed)
  careerTracks.forEach(track => {
    track.milestones.forEach(m => {
      if (!m.targetDate) return;
      if (track.isOptional && m.status === 'upcoming') return;
      pushUnique({
        uid: `career-ms:${track.id}:${m.id}`,
        source: 'Career',
        date: m.targetDate,
        dateDisplay: formatISOToDDMMYYYY(m.targetDate),
        title: m.title,
        subtitle: `${track.shortName} · ${m.targetMonth}`,
        category: m.category,
        estimatedMinutes: 60,
        completed: m.status === 'completed',
        careerRef: { trackId: track.id, milestoneId: m.id, currentStatus: m.status },
      });
    });
  });

  // 5. DSA Practice Problems (scheduled revisions or solved date)
  dsaProblems.forEach(prob => {
    const targetIso = prob.nextRevisionDate || (prob.status === 'solved' ? prob.solvedDate : undefined);
    if (!targetIso) return;
    pushUnique({
      uid: `dsa:${prob.id}`,
      source: 'DSA',
      date: targetIso,
      dateDisplay: formatISOToDDMMYYYY(targetIso),
      title: `DSA (${prob.difficulty}): ${prob.title}`,
      subtitle: `${prob.topic} · ${prob.platform}`,
      category: 'must-have',
      estimatedMinutes: prob.timeMinutes || 30,
      completed: prob.status === 'solved',
      dsaRef: { problemId: prob.id },
    });
  });

  // 6. Calendar Events & Project Deadlines (exclude informational exam date markers)
  calendarEvents.forEach(evt => {
    if (evt.type === 'exam' || !evt.date) return;
    const src: UnifiedTaskSource =
      evt.type === 'project-deadline'
        ? 'Projects'
        : evt.type === 'research'
        ? 'Research'
        : evt.type === 'career-milestone'
        ? 'Career'
        : 'Daily';
    pushUnique({
      uid: `evt:${evt.id}`,
      source: src,
      date: evt.date,
      dateDisplay: formatISOToDDMMYYYY(evt.date),
      title: evt.title,
      subtitle: evt.description,
      category: evt.category,
      estimatedMinutes: 45,
      completed: Boolean(evt.completed),
      calendarRef: { eventId: evt.id },
    });
  });

  return results;
};

// ─── Analytics Computation ───────────────────────────────────────────────────

export interface WeeklyTrendPoint {
  dateISO: string;
  dateDisplay: string;
  day: string;
  done: number;
  planned: number;
  pct: number | null; // null when planned === 0 (distinguishes empty days from 0% failure)
}

export interface DailyExecutionStats {
  todayISO: string;
  todayDisplay: string;
  todayTasks: UnifiedScheduledTask[];
  todayPlanned: number;
  todayDone: number;
  todayIncomplete: number;
  todayPct: number;
  carriedForwardTasks: UnifiedScheduledTask[];
  carriedForwardCount: number;
  perfectDays30d: number;
  avgDailyCompletion30d: number;
  eligibleDays30d: number;
  daysWithTasksThisMonth: number;
  weeklyTrend: WeeklyTrendPoint[];
  has7DayData: boolean;
}

export const computeDailyExecutionStats = (
  allTasks: UnifiedScheduledTask[],
  todayISO: string = getTodayLocalISO()
): DailyExecutionStats => {
  const last7 = getLastNDaysLocalISO(7, todayISO);
  const last30 = getLastNDaysLocalISO(30, todayISO);
  const currentMonthDays = getCurrentMonthDaysUpToTodayISO(todayISO);

  // Index by scheduled date strictly (excludes unscheduled / avoids future tasks in historical metrics)
  const byDate = new Map<string, UnifiedScheduledTask[]>();
  allTasks.forEach(t => {
    const arr = byDate.get(t.date) || [];
    arr.push(t);
    byDate.set(t.date, arr);
  });

  const todayTasks = byDate.get(todayISO) || [];
  const todayPlanned = todayTasks.length;
  const todayDone = todayTasks.filter(t => t.completed).length;
  const todayIncomplete = todayPlanned - todayDone;
  const todayPct = formatPctValue(todayDone, todayPlanned);

  const carriedForwardTasks = allTasks
    .filter(t => !t.completed && t.date < todayISO)
    .sort((a, b) => b.date.localeCompare(a.date));

  const weeklyTrend: WeeklyTrendPoint[] = last7.map(iso => {
    const list = byDate.get(iso) || [];
    const planned = list.length;
    const done = list.filter(t => t.completed).length;
    return {
      dateISO: iso,
      dateDisplay: formatISOToDDMMYYYY(iso),
      day: getLocalWeekdayShort(iso),
      done,
      planned,
      pct: planned > 0 ? formatPctValue(done, planned) : null,
    };
  });

  const has7DayData = weeklyTrend.some(d => d.planned > 0);

  const days30WithTasks = last30
    .map(iso => ({ iso, list: byDate.get(iso) || [] }))
    .filter(d => d.list.length > 0);

  const perfectDays30d = days30WithTasks.filter(d =>
    d.list.every(t => t.completed)
  ).length;

  const avgDailyCompletion30d =
    days30WithTasks.length > 0
      ? +(
          days30WithTasks.reduce((sum, d) => {
            const done = d.list.filter(t => t.completed).length;
            return sum + (done / d.list.length) * 100;
          }, 0) / days30WithTasks.length
        ).toFixed(2)
      : 0;

  const daysWithTasksThisMonth = currentMonthDays.filter(
    iso => (byDate.get(iso) || []).length > 0
  ).length;

  return {
    todayISO,
    todayDisplay: formatISOToDDMMYYYY(todayISO),
    todayTasks,
    todayPlanned,
    todayDone,
    todayIncomplete,
    todayPct,
    carriedForwardTasks,
    carriedForwardCount: carriedForwardTasks.length,
    perfectDays30d,
    avgDailyCompletion30d,
    eligibleDays30d: days30WithTasks.length,
    daysWithTasksThisMonth,
    weeklyTrend,
    has7DayData,
  };
};

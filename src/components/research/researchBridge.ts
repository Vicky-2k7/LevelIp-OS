import { ResearchPaper } from '../../types/roadmap';
import { getTodayDDMMYYYY } from './researchDateUtils';
import {
  RESEARCH_CMD_STORAGE_KEY,
  RESEARCH_SYNC_EVENT,
  createDefaultResearchCommandState,
} from './researchData';
import {
  DailyResearchDayLog,
  ResearchCommandState,
  TrackKey,
  WeeklyTaskStatus,
} from './researchTypes';

export const createEmptyDayLog = (dateStr: string): DailyResearchDayLog => ({
  date: dateStr,
  papers: { plannedMinutes: 60, completedMinutes: 0, completed: false },
  learning: { plannedMinutes: 60, completedMinutes: 0, completed: false },
  building: { plannedMinutes: 60, completedMinutes: 0, completed: false },
});

export const loadResearchCommandState = (
  fallbackLegacyResearch?: ResearchPaper
): ResearchCommandState => {
  let legacy: ResearchPaper | undefined = fallbackLegacyResearch;
  if (!legacy) {
    try {
      const rawLegacy = localStorage.getItem('levelup_research_v1');
      if (rawLegacy) legacy = JSON.parse(rawLegacy) as ResearchPaper;
    } catch {
      // ignore
    }
  }
  const safeLegacy: ResearchPaper = legacy || {
    id: 'research-crop-disease',
    title: 'Crop Disease Detection & Leaf Pathology Classification (Deep Learning)',
    field: 'Computer Vision & Agricultural Informatics',
    advisor: '',
    abstract: '',
    status: 'Literature Review',
    targetVenue: '',
    submissionDeadline: '2027-06-10',
    stages: [],
    notes: [],
    referencesCount: 0,
  };

  const defaults = createDefaultResearchCommandState(safeLegacy);

  try {
    const raw = localStorage.getItem(RESEARCH_CMD_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ResearchCommandState>;
    return {
      ...defaults,
      ...parsed,
      meta: { ...defaults.meta, ...(parsed.meta || {}) },
      months:
        Array.isArray(parsed.months) && parsed.months.length === 6
          ? parsed.months
          : defaults.months,
      trackA:
        Array.isArray(parsed.trackA) && parsed.trackA.length > 0
          ? parsed.trackA
          : defaults.trackA,
      trackB:
        Array.isArray(parsed.trackB) && parsed.trackB.length > 0
          ? parsed.trackB
          : defaults.trackB,
      trackC:
        Array.isArray(parsed.trackC) && parsed.trackC.length > 0
          ? parsed.trackC
          : defaults.trackC,
      weeks:
        Array.isArray(parsed.weeks) && parsed.weeks.length > 0
          ? parsed.weeks
          : defaults.weeks,
      dailyHoursByDate:
        parsed.dailyHoursByDate && typeof parsed.dailyHoursByDate === 'object'
          ? parsed.dailyHoursByDate
          : {},
      papers:
        Array.isArray(parsed.papers) && parsed.papers.length === 15
          ? parsed.papers
          : defaults.papers,
      gaps: Array.isArray(parsed.gaps) ? parsed.gaps : [],
    };
  } catch {
    return defaults;
  }
};

export const persistResearchCommandState = (next: ResearchCommandState) => {
  try {
    localStorage.setItem(RESEARCH_CMD_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(RESEARCH_SYNC_EVENT));
  } catch (e) {
    console.error('Failed saving research command state:', e);
  }
};

export interface ResearchTodayBridgeTask {
  kind: 'block' | 'weekly-task';
  id: string;
  track: TrackKey;
  title: string;
  estimatedMinutes: number;
  completed: boolean;
  weekNumber?: number;
}

export const getResearchTasksForToday = (dateDDMMYYYY = getTodayDDMMYYYY()): ResearchTodayBridgeTask[] => {
  const st = loadResearchCommandState();
  const dayLog = st.dailyHoursByDate[dateDDMMYYYY] || createEmptyDayLog(dateDDMMYYYY);

  const trackBlocks: ResearchTodayBridgeTask[] = [
    {
      kind: 'block',
      id: 'research-block-papers',
      track: 'papers',
      title: 'Research Track A: Papers & Academic Writing (60m)',
      estimatedMinutes: dayLog.papers.plannedMinutes,
      completed: dayLog.papers.completed,
    },
    {
      kind: 'block',
      id: 'research-block-learning',
      track: 'learning',
      title: 'Research Track B: Technical Learning (60m)',
      estimatedMinutes: dayLog.learning.plannedMinutes,
      completed: dayLog.learning.completed,
    },
    {
      kind: 'block',
      id: 'research-block-building',
      track: 'building',
      title: 'Research Track C: Practical Building in VS Code (60m)',
      estimatedMinutes: dayLog.building.plannedMinutes,
      completed: dayLog.building.completed,
    },
  ];

  const scheduledWeeklyTasks: ResearchTodayBridgeTask[] = [];
  st.weeks.forEach(w => {
    w.tasks.forEach(t => {
      if (t.scheduledDate === dateDDMMYYYY) {
        scheduledWeeklyTasks.push({
          kind: 'weekly-task',
          id: t.id,
          track: t.track,
          title: t.title,
          estimatedMinutes: 30,
          completed: t.status === 'completed',
          weekNumber: w.weekNumber,
        });
      }
    });
  });

  return [...trackBlocks, ...scheduledWeeklyTasks];
};

export const toggleResearchBridgeTask = (
  task: ResearchTodayBridgeTask,
  dateDDMMYYYY = getTodayDDMMYYYY()
) => {
  const st = loadResearchCommandState();

  if (task.kind === 'block') {
    const dayLog = st.dailyHoursByDate[dateDDMMYYYY] || createEmptyDayLog(dateDDMMYYYY);
    const cur = dayLog[task.track];
    const nextCompleted = !cur.completed;
    const nextLog: DailyResearchDayLog = {
      ...dayLog,
      [task.track]: {
        ...cur,
        completed: nextCompleted,
        completedMinutes: nextCompleted ? Math.max(cur.completedMinutes, 60) : 0,
      },
    };
    const nextState: ResearchCommandState = {
      ...st,
      dailyHoursByDate: { ...st.dailyHoursByDate, [dateDDMMYYYY]: nextLog },
    };
    persistResearchCommandState(nextState);
    return;
  }

  const nextWeeks = st.weeks.map(w => ({
    ...w,
    tasks: w.tasks.map(wt => {
      if (wt.id !== task.id) return wt;
      return {
        ...wt,
        status: (wt.status === 'completed' ? 'pending' : 'completed') as WeeklyTaskStatus,
      };
    }),
  }));

  persistResearchCommandState({ ...st, weeks: nextWeeks });
};

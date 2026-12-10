import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRoadmap } from '../../context/RoadmapContext';
import {
  ddmmyyyyToISO,
  diffDaysDDMMYYYY,
  getTodayDDMMYYYY,
  isDateInRangeDDMMYYYY,
  isValidDDMMYYYY,
} from './researchDateUtils';
import {
  RESEARCH_SYNC_EVENT,
  buildWeeksFromDates,
} from './researchData';
import {
  createEmptyDayLog,
  getResearchTasksForToday,
  loadResearchCommandState,
  persistResearchCommandState,
  toggleResearchBridgeTask,
  ResearchTodayBridgeTask,
} from './researchBridge';
import {
  DailyResearchDayLog,
  MonthlyStage,
  PaperScreeningStatus,
  ResearchCommandState,
  ResearchGapItem,
  ResearchProjectMeta,
  SimplePaperRecord,
  TrackBStatus,
  TrackKey,
  WeeklyTask,
} from './researchTypes';

export {
  createEmptyDayLog,
  getResearchTasksForToday,
  loadResearchCommandState,
  persistResearchCommandState,
  toggleResearchBridgeTask,
};
export type { ResearchTodayBridgeTask };

// ─── React Hook for ResearchTrackerView ─────────────────────────────────────

export const useResearchCommandStore = () => {
  const { research, setResearch } = useRoadmap();
  const [state, setState] = useState<ResearchCommandState>(() =>
    loadResearchCommandState(research)
  );

  // Save + broadcast whenever state mutates via ResearchTrackerView
  const commit = useCallback((updater: (prev: ResearchCommandState) => ResearchCommandState) => {
    setState(prev => {
      const next = updater(prev);
      persistResearchCommandState(next);
      return next;
    });
  }, []);

  // Re-sync if DailyTrackerView updated storage or event fired
  useEffect(() => {
    const syncFromStorage = () => {
      setState(loadResearchCommandState(research));
    };
    window.addEventListener(RESEARCH_SYNC_EVENT, syncFromStorage);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener(RESEARCH_SYNC_EVENT, syncFromStorage);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, [research]);

  // Keep RoadmapContext (`levelup_research_v1`) minimally synced for Dashboard widget
  useEffect(() => {
    const isoDeadline = ddmmyyyyToISO(state.meta.deadlineDate);
    setResearch(prev => ({
      ...prev,
      title: state.meta.title,
      advisor: state.meta.supervisor,
      targetVenue: state.meta.targetVenue,
      submissionDeadline: isoDeadline || prev.submissionDeadline,
      referencesCount: state.papers.filter(p => p.title.trim().length > 0).length,
      stages: state.months.map(m => ({
        name: m.title,
        status: m.status === 'active' ? 'in-progress' : m.status === 'completed' ? 'completed' : 'pending',
        dueDate: ddmmyyyyToISO(m.endDate) || m.endDate,
        notes: m.expectedOutcome,
      })),
    }));
  }, [state.meta, state.papers, state.months, setResearch]);

  // ── Meta Actions ────────────────────────────────────────────────────────
  const updateMeta = useCallback(
    (updates: Partial<ResearchProjectMeta>, recalcWeekDates = false) => {
      commit(prev => {
        const nextMeta = { ...prev.meta, ...updates };
        const nextWeeks =
          recalcWeekDates &&
          isValidDDMMYYYY(nextMeta.startDate) &&
          isValidDDMMYYYY(nextMeta.deadlineDate)
            ? buildWeeksFromDates(nextMeta.startDate, nextMeta.deadlineDate, prev.weeks)
            : prev.weeks;
        return { ...prev, meta: nextMeta, weeks: nextWeeks };
      });
    },
    [commit]
  );

  // ── Month Actions ───────────────────────────────────────────────────────
  const updateMonth = useCallback(
    (monthId: string, updates: Partial<MonthlyStage>) => {
      commit(prev => ({
        ...prev,
        months: prev.months.map(m => (m.id === monthId ? { ...m, ...updates } : m)),
      }));
    },
    [commit]
  );

  const toggleMonthMilestone = useCallback(
    (monthId: string, milestoneId: string) => {
      commit(prev => ({
        ...prev,
        months: prev.months.map(m =>
          m.id !== monthId
            ? m
            : {
                ...m,
                milestones: m.milestones.map(ms =>
                  ms.id === milestoneId ? { ...ms, completed: !ms.completed } : ms
                ),
              }
        ),
      }));
    },
    [commit]
  );

  const carryUnfinishedMonthTasks = useCallback(
    (fromMonthNumber: number, toMonthNumber: number) => {
      if (fromMonthNumber === toMonthNumber) return;
      commit(prev => {
        const source = prev.months.find(m => m.monthNumber === fromMonthNumber);
        if (!source) return prev;
        const unfinished = source.milestones.filter(ms => !ms.completed);
        if (unfinished.length === 0) return prev;

        return {
          ...prev,
          months: prev.months.map(m => {
            if (m.monthNumber === fromMonthNumber) {
              return { ...m, milestones: m.milestones.filter(ms => ms.completed) };
            }
            if (m.monthNumber === toMonthNumber) {
              const carried = unfinished.map(u => ({
                ...u,
                id: `${u.id}-cf-${Date.now().toString().slice(-4)}`,
                text: u.text.startsWith('[Carried]') ? u.text : `[Carried from M${fromMonthNumber}] ${u.text}`,
                completed: false,
              }));
              return { ...m, milestones: [...m.milestones, ...carried] };
            }
            return m;
          }),
        };
      });
    },
    [commit]
  );

  // ── Track A Actions ─────────────────────────────────────────────────────
  const toggleTrackATask = useCallback(
    (taskId: string) => {
      commit(prev => ({
        ...prev,
        trackA: prev.trackA.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
      }));
    },
    [commit]
  );

  // ── Track B Actions ─────────────────────────────────────────────────────
  const setTrackBStatus = useCallback(
    (topicId: string, status: TrackBStatus) => {
      commit(prev => ({
        ...prev,
        trackB: prev.trackB.map(t => (t.id === topicId ? { ...t, status } : t)),
      }));
    },
    [commit]
  );

  // ── Track C Actions ─────────────────────────────────────────────────────
  const toggleTrackCTask = useCallback(
    (taskId: string) => {
      commit(prev => ({
        ...prev,
        trackC: prev.trackC.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t)),
      }));
    },
    [commit]
  );

  // ── Daily 3-Hour Tracker Actions ────────────────────────────────────────
  const updateDailyTrackSlot = useCallback(
    (
      track: TrackKey,
      updates: { completed?: boolean; completedMinutes?: number },
      dateStr = getTodayDDMMYYYY()
    ) => {
      commit(prev => {
        const dayLog = prev.dailyHoursByDate[dateStr] || createEmptyDayLog(dateStr);
        const current = dayLog[track];
        const nextCompleted =
          updates.completed !== undefined ? updates.completed : current.completed;
        let nextMins =
          updates.completedMinutes !== undefined
            ? Math.max(0, Math.min(180, updates.completedMinutes))
            : current.completedMinutes;
        if (updates.completed === true && updates.completedMinutes === undefined && nextMins === 0) {
          nextMins = 60;
        }
        const updatedDay: DailyResearchDayLog = {
          ...dayLog,
          [track]: {
            ...current,
            completed: nextCompleted,
            completedMinutes: nextMins,
          },
        };
        return {
          ...prev,
          dailyHoursByDate: { ...prev.dailyHoursByDate, [dateStr]: updatedDay },
        };
      });
    },
    [commit]
  );

  // ── Weekly Roadmap Actions ──────────────────────────────────────────────
  const updateWeeklyTask = useCallback(
    (weekNumber: number, taskId: string, updates: Partial<WeeklyTask>) => {
      commit(prev => ({
        ...prev,
        weeks: prev.weeks.map(w =>
          w.weekNumber !== weekNumber
            ? w
            : {
                ...w,
                tasks: w.tasks.map(t => (t.id === taskId ? { ...t, ...updates } : t)),
              }
        ),
      }));
    },
    [commit]
  );

  const addWeeklyTask = useCallback(
    (weekNumber: number, task: Omit<WeeklyTask, 'id'>) => {
      commit(prev => ({
        ...prev,
        weeks: prev.weeks.map(w =>
          w.weekNumber !== weekNumber
            ? w
            : {
                ...w,
                tasks: [
                  ...w.tasks,
                  { ...task, id: `rw-${weekNumber}-t-${Date.now().toString().slice(-5)}` },
                ],
              }
        ),
      }));
    },
    [commit]
  );

  const deleteWeeklyTask = useCallback(
    (weekNumber: number, taskId: string) => {
      commit(prev => ({
        ...prev,
        weeks: prev.weeks.map(w =>
          w.weekNumber !== weekNumber
            ? w
            : { ...w, tasks: w.tasks.filter(t => t.id !== taskId) }
        ),
      }));
    },
    [commit]
  );

  const carryWeeklyTaskToWeek = useCallback(
    (fromWeek: number, toWeek: number, taskId: string) => {
      if (fromWeek === toWeek) return;
      commit(prev => {
        const src = prev.weeks.find(w => w.weekNumber === fromWeek);
        const task = src?.tasks.find(t => t.id === taskId);
        if (!task) return prev;
        return {
          ...prev,
          weeks: prev.weeks.map(w => {
            if (w.weekNumber === fromWeek) {
              return { ...w, tasks: w.tasks.filter(t => t.id !== taskId) };
            }
            if (w.weekNumber === toWeek) {
              return {
                ...w,
                tasks: [
                  ...w.tasks,
                  { ...task, status: 'pending', scheduledDate: undefined },
                ],
              };
            }
            return w;
          }),
        };
      });
    },
    [commit]
  );

  // ── 15 IEEE Paper Slots Actions ─────────────────────────────────────────
  const updatePaper = useCallback(
    (paperId: string, updates: Partial<SimplePaperRecord>) => {
      commit(prev => ({
        ...prev,
        papers: prev.papers.map(p => (p.id === paperId ? { ...p, ...updates } : p)),
      }));
    },
    [commit]
  );

  const clearPaperSlot = useCallback(
    (paperId: string) => {
      commit(prev => ({
        ...prev,
        papers: prev.papers.map(p =>
          p.id === paperId
            ? {
                ...p,
                title: '',
                authorsYear: '',
                pdfRef: '',
                status: 'Not Started',
                checks: {
                  titleUnderstood: false,
                  abstractUnderstood: false,
                  keywordsIdentified: false,
                  initialAnalysisCompleted: false,
                },
                shortNote: '',
              }
            : p
        ),
        gaps: prev.gaps.map(g => ({
          ...g,
          supportingPaperIds: g.supportingPaperIds.filter(id => id !== paperId),
        })),
      }));
    },
    [commit]
  );

  // ── Research Gap Actions ────────────────────────────────────────────────
  const upsertGap = useCallback(
    (gap: ResearchGapItem) => {
      commit(prev => {
        const exists = prev.gaps.some(g => g.id === gap.id);
        return {
          ...prev,
          gaps: exists ? prev.gaps.map(g => (g.id === gap.id ? gap : g)) : [...prev.gaps, gap],
        };
      });
    },
    [commit]
  );

  const deleteGap = useCallback(
    (gapId: string) => {
      commit(prev => ({
        ...prev,
        gaps: prev.gaps.filter(g => g.id !== gapId),
      }));
    },
    [commit]
  );

  // ── Real Calculated Metrics ─────────────────────────────────────────────
  const metrics = useMemo(() => {
    const todayStr = getTodayDDMMYYYY();
    const daysRemaining = diffDaysDDMMYYYY(todayStr, state.meta.deadlineDate);

    // Current month dynamically from dates (or fallback to active status)
    const activeMonth =
      state.months.find(m => isDateInRangeDDMMYYYY(todayStr, m.startDate, m.endDate)) ||
      state.months.find(m => m.status === 'active') ||
      state.months[0];

    // Current week dynamically from dates (or Week 1)
    const activeWeek =
      state.weeks.find(w => isDateInRangeDDMMYYYY(todayStr, w.startDate, w.endDate)) ||
      state.weeks[0];

    // Daily 3-Hour Log (today)
    const todayLog = state.dailyHoursByDate[todayStr] || createEmptyDayLog(todayStr);
    const dailyMinutesCompleted =
      todayLog.papers.completedMinutes +
      todayLog.learning.completedMinutes +
      todayLog.building.completedMinutes;
    const dailyHoursCompleted = Number((dailyMinutesCompleted / 60).toFixed(1));
    const todayScheduledWeeklyTasks = state.weeks.flatMap(w =>
      w.tasks.filter(t => t.scheduledDate === todayStr)
    );
    const dailyPlannedItems = 3 + todayScheduledWeeklyTasks.length;
    const dailyCompletedItems =
      (todayLog.papers.completed ? 1 : 0) +
      (todayLog.learning.completed ? 1 : 0) +
      (todayLog.building.completed ? 1 : 0) +
      todayScheduledWeeklyTasks.filter(t => t.status === 'completed').length;
    const dailyCompletionPct =
      dailyPlannedItems > 0 ? Math.round((dailyCompletedItems / dailyPlannedItems) * 100) : 0;

    // Week completion
    const activeWeekTotal = activeWeek?.tasks.length || 0;
    const activeWeekDone =
      activeWeek?.tasks.filter(t => t.status === 'completed').length || 0;
    const activeWeekPct =
      activeWeekTotal > 0 ? Math.round((activeWeekDone / activeWeekTotal) * 100) : 0;

    // Track A % & sub-counters
    const trackADone = state.trackA.filter(t => t.completed).length;
    const trackAPct =
      state.trackA.length > 0 ? Math.round((trackADone / state.trackA.length) * 100) : 0;
    const papersRegistered = state.papers.filter(p => p.title.trim().length > 0).length;
    const papersScreened = state.papers.filter(
      p =>
        p.title.trim().length > 0 &&
        (p.status === 'Screened' ||
          p.status === 'Selected for Deep Reading' ||
          p.status === 'Deep Reading Completed' ||
          (p.checks.titleUnderstood &&
            p.checks.abstractUnderstood &&
            p.checks.keywordsIdentified &&
            p.checks.initialAnalysisCompleted))
    ).length;
    const screeningPct = Math.round((papersScreened / 15) * 100);
    const papersDeepAnalyzed = state.papers.filter(
      p => p.title.trim().length > 0 && p.status === 'Deep Reading Completed'
    ).length;
    const writingTasks = state.trackA.filter(t => t.stage === 'Final');
    const writingPct =
      writingTasks.length > 0
        ? Math.round((writingTasks.filter(t => t.completed).length / writingTasks.length) * 100)
        : 0;
    const verifiedGapCount = state.gaps.filter(
      g =>
        g.status === 'Verified through full-paper reading' ||
        g.status === 'Checked against additional literature' ||
        g.status === 'Discussed with mentor' ||
        g.status === 'Final research gap selected'
    ).length;
    const finalGapSelected = state.gaps.some(g => g.status === 'Final research gap selected');

    // Track B %
    const trackBCompleted = state.trackB.filter(t => t.status === 'Completed').length;
    const trackBLearning = state.trackB.filter(t => t.status === 'Currently learning').length;
    const trackBRevision = state.trackB.filter(t => t.status === 'Needs revision').length;
    const trackBUpcoming = state.trackB.filter(t => t.status === 'Upcoming').length;
    const trackBPct =
      state.trackB.length > 0 ? Math.round((trackBCompleted / state.trackB.length) * 100) : 0;

    // Track C %
    const trackCDone = state.trackC.filter(t => t.completed).length;
    const trackCPct =
      state.trackC.length > 0 ? Math.round((trackCDone / state.trackC.length) * 100) : 0;

    // Monthly roadmap %
    const allMonthTasks = state.months.flatMap(m => m.milestones);
    const monthlyPct =
      allMonthTasks.length > 0
        ? Math.round((allMonthTasks.filter(ms => ms.completed).length / allMonthTasks.length) * 100)
        : 0;

    // Overall project % (balanced across the 3 parallel tracks, screening, and milestones — zero fake inflation)
    const overallPct = Math.round(
      (trackAPct + trackBPct + trackCPct + screeningPct + monthlyPct) / 5
    );

    return {
      todayStr,
      daysRemaining,
      activeMonth,
      activeWeek,
      todayLog,
      dailyMinutesCompleted,
      dailyHoursCompleted,
      dailyPlannedItems,
      dailyCompletedItems,
      dailyCompletionPct,
      todayScheduledWeeklyTasks,
      activeWeekTotal,
      activeWeekDone,
      activeWeekPct,
      trackAPct,
      trackADone,
      papersRegistered,
      papersScreened,
      screeningPct,
      papersDeepAnalyzed,
      writingPct,
      verifiedGapCount,
      finalGapSelected,
      trackBPct,
      trackBCompleted,
      trackBLearning,
      trackBRevision,
      trackBUpcoming,
      trackCPct,
      trackCDone,
      monthlyPct,
      overallPct,
    };
  }, [state]);

  return {
    state,
    metrics,
    updateMeta,
    updateMonth,
    toggleMonthMilestone,
    carryUnfinishedMonthTasks,
    toggleTrackATask,
    setTrackBStatus,
    toggleTrackCTask,
    updateDailyTrackSlot,
    updateWeeklyTask,
    addWeeklyTask,
    deleteWeeklyTask,
    carryWeeklyTaskToWeek,
    updatePaper,
    clearPaperSlot,
    upsertGap,
    deleteGap,
  };
};

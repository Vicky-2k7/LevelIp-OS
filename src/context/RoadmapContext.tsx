import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  StudentProfile,
  RoadmapMonth,
  SkillNode,
  ProjectItem,
  ResearchPaper,
  DailyTask,
  PlacementSubject,
  DsaTopic,
  RevisionNote,
  CalendarEvent,
  SkillStatus,
  Habit,
  HabitLog,
  DsaProblem,
  CareerTrack,
  TrackMilestone,
  ProfToolItem,
  MilestoneStatus,
} from '../types/roadmap';
import {
  INITIAL_STUDENT_PROFILE,
  INITIAL_ROADMAP_MONTHS,
  INITIAL_SKILL_NODES,
  INITIAL_PROJECTS,
  INITIAL_RESEARCH_PAPER,
  INITIAL_DAILY_TASKS,
  INITIAL_PLACEMENT_SUBJECTS,
  INITIAL_DSA_TOPICS,
  INITIAL_REVISION_NOTES,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_HABITS,
  INITIAL_DSA_PROBLEMS,
  INITIAL_CAREER_TRACKS,
  INITIAL_PROF_TOOLS,
} from '../data/initialData';

interface RoadmapContextType {
  profile: StudentProfile;
  setProfile: React.Dispatch<React.SetStateAction<StudentProfile>>;
  months: RoadmapMonth[];
  setMonths: React.Dispatch<React.SetStateAction<RoadmapMonth[]>>;
  skills: SkillNode[];
  setSkills: React.Dispatch<React.SetStateAction<SkillNode[]>>;
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  research: ResearchPaper;
  setResearch: React.Dispatch<React.SetStateAction<ResearchPaper>>;
  dailyTasks: DailyTask[];
  setDailyTasks: React.Dispatch<React.SetStateAction<DailyTask[]>>;
  placementSubjects: PlacementSubject[];
  setPlacementSubjects: React.Dispatch<React.SetStateAction<PlacementSubject[]>>;
  dsaTopics: DsaTopic[];
  setDsaTopics: React.Dispatch<React.SetStateAction<DsaTopic[]>>;
  revisionNotes: RevisionNote[];
  setRevisionNotes: React.Dispatch<React.SetStateAction<RevisionNote[]>>;
  calendarEvents: CalendarEvent[];
  setCalendarEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
  habits: Habit[];
  setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
  dsaProblems: DsaProblem[];
  setDsaProblems: React.Dispatch<React.SetStateAction<DsaProblem[]>>;
  careerTracks: CareerTrack[];
  setCareerTracks: React.Dispatch<React.SetStateAction<CareerTrack[]>>;
  profTools: ProfToolItem[];
  setProfTools: React.Dispatch<React.SetStateAction<ProfToolItem[]>>;
  theme: 'dark' | 'light' | 'system';
  setTheme: (theme: 'dark' | 'light' | 'system') => void;

  // Navigation & Theme
  currentView: string;
  setCurrentView: (view: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;

  // Computed values
  streakDays: number;
  placementReadinessScore: number;
  currentActiveMonth: RoadmapMonth;
  currentPrimarySkill: SkillNode | undefined;

  // Actions
  toggleAcademicProtection: () => void;
  toggleDailyTask: (taskId: string) => void;
  addDailyTask: (task: Omit<DailyTask, 'id'>) => void;
  deleteDailyTask: (taskId: string) => void;
  toggleSkillSubtopic: (skillId: string, subtopicId: string) => void;
  toggleMonthMilestone: (monthId: string, weekIndex: number, taskIndex: number) => void;
  updateMonthMilestone: (monthId: string, weekIndex: number, updates: Partial<{ title: string; completed: boolean; tasks: string[] }>) => void;
  updateMonthStatus: (monthId: string, status: SkillStatus, progress: number) => void;
  shiftRoadmapSchedule: (fromMonthId: string, additionalMonths: number) => void;
  toggleProjectChecklist: (projectId: string, checklistId: string) => void;
  updateProjectStatus: (projectId: string, status: ProjectItem['status']) => void;
  updateResearchStage: (stageIndex: number, status: 'pending' | 'in-progress' | 'completed') => void;
  addResearchNote: (content: string) => void;
  togglePlacementSubtopic: (subjectId: string, subtopicId: string) => void;
  incrementDsaSolved: (topicId: string, delta: number) => void;
  addRevisionNote: (note: Omit<RevisionNote, 'id'>) => void;
  updateRevisionNote: (note: RevisionNote) => void;
  deleteRevisionNote: (id: string) => void;
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateCalendarEvent: (id: string, updates: Partial<Omit<CalendarEvent, 'id'>>) => void;
  deleteCalendarEvent: (id: string) => void;
  exportAllData: () => void;
  importAllData: (jsonData: string) => boolean;
  resetAllData: () => void;
  logHabit: (habitId: string, date: string, completed: boolean, value?: number, note?: string) => void;
  addHabit: (habit: Omit<Habit, 'id' | 'streak' | 'longestStreak' | 'totalCompletedDays' | 'logs'>) => void;
  deleteHabit: (habitId: string) => void;
  updateHabit: (habitId: string, updates: Partial<Omit<Habit, 'id' | 'logs'>>) => void;
  addDsaProblem: (problem: Omit<DsaProblem, 'id'>) => void;
  updateDsaProblem: (updated: DsaProblem) => void;
  deleteDsaProblem: (id: string) => void;
  // Career Track actions
  updateTrackMilestoneTopic: (trackId: string, milestoneId: string, topicId: string, completed: boolean) => void;
  updateTrackMilestoneStatus: (trackId: string, milestoneId: string, status: import('../types/roadmap').MilestoneStatus, progress: number) => void;
  updateProfToolStatus: (toolId: string, status: import('../types/roadmap').MilestoneStatus, progress: number) => void;
}

const STORAGE_KEYS = {
  PROFILE: 'levelup_profile_v1',
  MONTHS: 'levelup_months_v1',
  SKILLS: 'levelup_skills_v1',
  PROJECTS: 'levelup_projects_v1',
  RESEARCH: 'levelup_research_v1',
  DAILY: 'levelup_daily_v1',
  PLACEMENT: 'levelup_placement_v1',
  DSA: 'levelup_dsa_v1',
  NOTES: 'levelup_notes_v1',
  EVENTS: 'levelup_events_v1',
  DARK_MODE: 'levelup_dark_mode_v1',
  HABITS: 'levelup_habits_v1',
  DSA_PROBLEMS: 'levelup_dsa_problems_v1',
  THEME: 'levelup_theme_v1',
  CAREER_TRACKS: 'levelup_career_tracks_v1',
  PROF_TOOLS: 'levelup_prof_tools_v1',
};

const RoadmapContext = createContext<RoadmapContextType | undefined>(undefined);

export const RoadmapProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return saved ? JSON.parse(saved) : INITIAL_STUDENT_PROFILE;
  });

  const [months, setMonths] = useState<RoadmapMonth[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MONTHS);
    return saved ? JSON.parse(saved) : INITIAL_ROADMAP_MONTHS;
  });

  const [skills, setSkills] = useState<SkillNode[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SKILLS);
    return saved ? JSON.parse(saved) : INITIAL_SKILL_NODES;
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [research, setResearch] = useState<ResearchPaper>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.RESEARCH);
    return saved ? JSON.parse(saved) : INITIAL_RESEARCH_PAPER;
  });

  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DAILY);
    return saved ? JSON.parse(saved) : INITIAL_DAILY_TASKS;
  });

  const [placementSubjects, setPlacementSubjects] = useState<PlacementSubject[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PLACEMENT);
    return saved ? JSON.parse(saved) : INITIAL_PLACEMENT_SUBJECTS;
  });

  const [dsaTopics, setDsaTopics] = useState<DsaTopic[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DSA);
    return saved ? JSON.parse(saved) : INITIAL_DSA_TOPICS;
  });

  const [revisionNotes, setRevisionNotes] = useState<RevisionNote[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTES);
    return saved ? JSON.parse(saved) : INITIAL_REVISION_NOTES;
  });

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return saved ? JSON.parse(saved) : INITIAL_CALENDAR_EVENTS;
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.HABITS);
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });

  const [dsaProblems, setDsaProblems] = useState<DsaProblem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DSA_PROBLEMS);
    return saved ? JSON.parse(saved) : INITIAL_DSA_PROBLEMS;
  });

  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DARK_MODE);
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [theme, setThemeState] = useState<'dark' | 'light' | 'system'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return (saved as 'dark' | 'light' | 'system') || 'dark';
  });

  // Persist state changes
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.MONTHS, JSON.stringify(months)); }, [months]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(skills)); }, [skills]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects)); }, [projects]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.RESEARCH, JSON.stringify(research)); }, [research]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.DAILY, JSON.stringify(dailyTasks)); }, [dailyTasks]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PLACEMENT, JSON.stringify(placementSubjects)); }, [placementSubjects]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.DSA, JSON.stringify(dsaTopics)); }, [dsaTopics]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(revisionNotes)); }, [revisionNotes]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(calendarEvents)); }, [calendarEvents]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.DSA_PROBLEMS, JSON.stringify(dsaProblems)); }, [dsaProblems]);

  // Theme management
  const applyTheme = (t: 'dark' | 'light' | 'system') => {
    const root = document.documentElement;
    if (t === 'dark') {
      root.classList.add('dark');
    } else if (t === 'light') {
      root.classList.remove('dark');
    } else {
      // system
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  };

  const setTheme = (t: 'dark' | 'light' | 'system') => {
    setThemeState(t);
    localStorage.setItem(STORAGE_KEYS.THEME, t);
    applyTheme(t);
    // Keep backward compat
    setDarkMode(t !== 'light');
  };

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Current active month
  const currentActiveMonth = useMemo(() => {
    return months.find(m => m.status === 'in-progress') || months[0];
  }, [months]);

  // Current primary skill
  const currentPrimarySkill = useMemo(() => {
    return skills.find(s => s.status === 'in-progress') || skills[0];
  }, [skills]);

  // Calculate real placement readiness score (0-100) based on tracked items
  const placementReadinessScore = useMemo(() => {
    let totalScore = 0;

    // 1. DSA Solved contribution (30% weight)
    const totalDsaTarget = dsaTopics.reduce((acc, t) => acc + t.targetCount, 0);
    const totalDsaSolved = dsaTopics.reduce((acc, t) => acc + t.solvedCount, 0);
    const dsaContribution = Math.min(30, (totalDsaSolved / (totalDsaTarget || 1)) * 30);
    totalScore += dsaContribution;

    // 2. Core CS Subjects (30% weight)
    const totalCoreTopics = placementSubjects.reduce((acc, s) => acc + s.topicsCount, 0);
    const completedCoreTopics = placementSubjects.reduce((acc, s) => acc + s.completedTopicsCount, 0);
    const coreContribution = (completedCoreTopics / (totalCoreTopics || 1)) * 30;
    totalScore += coreContribution;

    // 3. Projects completed / verified (25% weight)
    const completedProjectsCount = projects.filter(p => p.status === 'completed').length;
    const projectContribution = Math.min(25, completedProjectsCount * 8.33);
    totalScore += projectContribution;

    // 4. Skills tree progression (15% weight)
    const mustHaveSkills = skills.filter(s => s.category === 'must-have');
    const completedSkills = mustHaveSkills.filter(s => s.status === 'completed').length;
    const skillContribution = (completedSkills / (mustHaveSkills.length || 1)) * 15;
    totalScore += skillContribution;

    return Math.round(totalScore);
  }, [dsaTopics, placementSubjects, projects, skills]);

  // Real streak calculation from habit logs and daily tasks (Asia/Kolkata timezone)
  const streakDays = useMemo(() => {
    // Find dates where ANY habit was marked completed
    const completedDates = new Set<string>();
    habits.forEach(habit => {
      habit.logs.forEach(log => {
        if (log.completed) completedDates.add(log.date);
      });
    });
    // Also count days where daily tasks were completed
    const taskCompletedDates = new Set<string>();
    dailyTasks.forEach(t => {
      if (t.completed && t.date) taskCompletedDates.add(t.date);
    });
    // Merge both sources
    const allActiveDates = new Set([...completedDates, ...taskCompletedDates]);
    if (allActiveDates.size === 0) return 0;

    // Get today in Asia/Kolkata
    const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const todayStr = nowIST.toISOString().split('T')[0];

    // Walk backwards from today counting consecutive days
    let streak = 0;
    const checkDate = new Date(nowIST);
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (allActiveDates.has(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (dateStr === todayStr) {
        // Today has no activity yet Ã¢â‚¬â€ don't break streak if yesterday had activity
        checkDate.setDate(checkDate.getDate() - 1);
        continue;
      } else {
        break;
      }
    }
    return streak;
  }, [habits, dailyTasks]);

  // Check if any prerequisites for projects are unlocked
  useEffect(() => {
    const pythonCompleted = skills.find(s => s.id === 'skill-python')?.status === 'completed';
    const backendCompleted = skills.find(s => s.id === 'skill-fastapi')?.status === 'completed' &&
                             skills.find(s => s.id === 'skill-postgres')?.status === 'completed';
    const dockerCloudCompleted = skills.find(s => s.id === 'skill-docker')?.status === 'completed';

    setProjects(prev => prev.map(proj => {
      if (proj.id === 'proj-1-python-utility' && pythonCompleted && proj.status === 'locked') {
        return { ...proj, status: 'unlocked' };
      }
      if (proj.id === 'proj-2-backend-db' && backendCompleted && proj.status === 'locked') {
        return { ...proj, status: 'unlocked' };
      }
      if (proj.id === 'proj-3-production-cloud' && dockerCloudCompleted && proj.status === 'locked') {
        return { ...proj, status: 'unlocked' };
      }
      return proj;
    }));
  }, [skills]);

  // Actions
  const toggleAcademicProtection = () => {
    setProfile(prev => ({
      ...prev,
      academicProtectionActive: !prev.academicProtectionActive
    }));
  };

  const toggleDailyTask = (taskId: string) => {
    setDailyTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const addDailyTask = (task: Omit<DailyTask, 'id'>) => {
    const newTask: DailyTask = {
      ...task,
      id: `task-${Date.now()}`
    };
    setDailyTasks(prev => [newTask, ...prev]);
  };

  const deleteDailyTask = (taskId: string) => {
    setDailyTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const toggleSkillSubtopic = (skillId: string, subtopicId: string) => {
    setSkills(prev => prev.map(skill => {
      if (skill.id !== skillId) return skill;
      const updatedSubtopics = skill.subtopics.map(st =>
        st.id === subtopicId ? { ...st, completed: !st.completed } : st
      );
      const completedCount = updatedSubtopics.filter(st => st.completed).length;
      const progress = Math.round((completedCount / updatedSubtopics.length) * 100);
      const status: SkillStatus = progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'not-started';
      return {
        ...skill,
        subtopics: updatedSubtopics,
        progress,
        status
      };
    }));
  };

  const toggleMonthMilestone = (monthId: string, weekIndex: number, taskIndex: number) => {
    setMonths(prev => prev.map(m => {
      if (m.id !== monthId) return m;
      const updatedWeeks = [...m.weeklyMilestones];
      const targetWeek = { ...updatedWeeks[weekIndex] };
      // Toggle the task state or overall week completion
      targetWeek.completed = !targetWeek.completed;
      updatedWeeks[weekIndex] = targetWeek;

      const totalCompleted = updatedWeeks.filter(w => w.completed).length;
      const progress = Math.round((totalCompleted / updatedWeeks.length) * 100);
      const status: SkillStatus = progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'not-started';

      return {
        ...m,
        weeklyMilestones: updatedWeeks,
        progress,
        status
      };
    }));
  };

  const updateMonthMilestone = (monthId: string, weekIndex: number, updates: Partial<{ title: string; completed: boolean; tasks: string[] }>) => {
    setMonths(prev => prev.map(m => {
      if (m.id !== monthId) return m;
      const updatedWeeks = m.weeklyMilestones.map((wm, i) =>
        i === weekIndex ? { ...wm, ...updates } : wm
      );
      const totalCompleted = updatedWeeks.filter(w => w.completed).length;
      const progress = Math.round((totalCompleted / updatedWeeks.length) * 100);
      const status: SkillStatus = progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'not-started';
      return { ...m, weeklyMilestones: updatedWeeks, progress, status };
    }));
  };

  const updateMonthStatus = (monthId: string, status: SkillStatus, progress: number) => {
    setMonths(prev => prev.map(m =>
      m.id === monthId ? { ...m, status, progress } : m
    ));
  };

  // Shift schedule if a month takes longer!
  const shiftRoadmapSchedule = (fromMonthId: string, additionalMonths: number) => {
    const monthIndex = months.findIndex(m => m.id === fromMonthId);
    if (monthIndex === -1 || additionalMonths <= 0) return;

    setMonths(prev => {
      return prev.map((m, idx) => {
        if (idx <= monthIndex) return m;

        // Shift date forward by additionalMonths
        const currentDate = new Date(m.targetDate);
        currentDate.setMonth(currentDate.getMonth() + additionalMonths);
        const newTargetDate = currentDate.toISOString().split('T')[0];
        const newMonthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

        return {
          ...m,
          monthYear: newMonthName,
          targetDate: newTargetDate
        };
      });
    });
  };

  const toggleProjectChecklist = (projectId: string, checklistId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== projectId) return p;
      const updatedChecklist = p.documentationChecklist.map(item =>
        item.id === checklistId ? { ...item, completed: !item.completed } : item
      );
      const allDone = updatedChecklist.every(i => i.completed);
      return {
        ...p,
        documentationChecklist: updatedChecklist,
        status: allDone ? 'completed' : p.status === 'locked' ? 'locked' : 'in-progress'
      };
    }));
  };

  const updateProjectStatus = (projectId: string, status: ProjectItem['status']) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, status } : p));
  };

  const updateResearchStage = (stageIndex: number, status: 'pending' | 'in-progress' | 'completed') => {
    setResearch(prev => {
      const updatedStages = [...prev.stages];
      updatedStages[stageIndex] = { ...updatedStages[stageIndex], status };
      return { ...prev, stages: updatedStages };
    });
  };

  const addResearchNote = (content: string) => {
    const newNote = {
      id: `rn-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      content
    };
    setResearch(prev => ({
      ...prev,
      notes: [newNote, ...prev.notes]
    }));
  };

  const togglePlacementSubtopic = (subjectId: string, subtopicId: string) => {
    setPlacementSubjects(prev => prev.map(subject => {
      if (subject.id !== subjectId) return subject;
      const updatedSubtopics = subject.subtopics.map(st =>
        st.id === subtopicId ? { ...st, completed: !st.completed } : st
      );
      const completedCount = updatedSubtopics.filter(st => st.completed).length;
      const readinessPercentage = Math.round((completedCount / subject.topicsCount) * 100);
      return {
        ...subject,
        subtopics: updatedSubtopics,
        completedTopicsCount: completedCount,
        readinessPercentage
      };
    }));
  };

  const incrementDsaSolved = (topicId: string, delta: number) => {
    setDsaTopics(prev => prev.map(t => {
      if (t.id !== topicId) return t;
      const newCount = Math.max(0, Math.min(t.targetCount, t.solvedCount + delta));
      return { ...t, solvedCount: newCount };
    }));
  };

  const addRevisionNote = (note: Omit<RevisionNote, 'id'>) => {
    const newNote: RevisionNote = {
      ...note,
      id: `note-${Date.now()}`
    };
    setRevisionNotes(prev => [newNote, ...prev]);
  };

  const updateRevisionNote = (updated: RevisionNote) => {
    setRevisionNotes(prev => prev.map(n => n.id === updated.id ? updated : n));
  };

  const deleteRevisionNote = (id: string) => {
    setRevisionNotes(prev => prev.filter(n => n.id !== id));
  };

  const addCalendarEvent = (event: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...event,
      id: `evt-${Date.now()}`
    };
    setCalendarEvents(prev => [...prev, newEvent]);
  };

  const updateCalendarEvent = (id: string, updates: Partial<Omit<CalendarEvent, 'id'>>) => {
    setCalendarEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const deleteCalendarEvent = (id: string) => {
    setCalendarEvents(prev => prev.filter(e => e.id !== id));
  };

  const logHabit = (habitId: string, date: string, completed: boolean, value?: number, note?: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== habitId) return h;
      const existingLogIdx = h.logs.findIndex(l => l.date === date);
      let newLogs: HabitLog[];
      if (existingLogIdx >= 0) {
        newLogs = h.logs.map((l, i) => i === existingLogIdx ? { ...l, completed, value, note } : l);
      } else {
        newLogs = [...h.logs, { id: `log-${Date.now()}`, date, completed, value, note }];
      }
      // Recalculate streak
      const sortedDates = [...new Set(newLogs.filter(l => l.completed).map(l => l.date))].sort().reverse();
      let streak = 0;
      const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
      const checkDate = new Date(nowIST);
      for (let i = 0; i < sortedDates.length; i++) {
        const expected = checkDate.toISOString().split('T')[0];
        if (sortedDates[i] === expected) {
          streak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }
      const longestStreak = Math.max(h.longestStreak, streak);
      return { ...h, logs: newLogs, streak, longestStreak, totalCompletedDays: newLogs.filter(l => l.completed).length };
    }));
  };

  const addHabit = (habit: Omit<Habit, 'id' | 'streak' | 'longestStreak' | 'totalCompletedDays' | 'logs'>) => {
    const newHabit: Habit = { ...habit, id: `habit-${Date.now()}`, streak: 0, longestStreak: 0, totalCompletedDays: 0, logs: [] };
    setHabits(prev => [...prev, newHabit]);
  };

  const deleteHabit = (habitId: string) => {
    setHabits(prev => prev.filter(h => h.id !== habitId));
  };

  const updateHabit = (habitId: string, updates: Partial<Omit<Habit, 'id' | 'logs'>>) => {
    setHabits(prev => prev.map(h => h.id === habitId ? { ...h, ...updates } : h));
  };

  const addDsaProblem = (problem: Omit<DsaProblem, 'id'>) => {
    const newProblem: DsaProblem = { ...problem, id: `dsa-${Date.now()}` };
    setDsaProblems(prev => [newProblem, ...prev]);
  };

  const updateDsaProblem = (updated: DsaProblem) => {
    setDsaProblems(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const deleteDsaProblem = (id: string) => {
    setDsaProblems(prev => prev.filter(p => p.id !== id));
  };

  // Ã¢â€â‚¬Ã¢â€â‚¬ Career Tracks & Prof Tools state Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
  const [careerTracks, setCareerTracks] = useState<CareerTrack[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CAREER_TRACKS);
      return saved ? JSON.parse(saved) : INITIAL_CAREER_TRACKS;
    } catch { return INITIAL_CAREER_TRACKS; }
  });

  const [profTools, setProfTools] = useState<ProfToolItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROF_TOOLS);
      return saved ? JSON.parse(saved) : INITIAL_PROF_TOOLS;
    } catch { return INITIAL_PROF_TOOLS; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CAREER_TRACKS, JSON.stringify(careerTracks));
  }, [careerTracks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROF_TOOLS, JSON.stringify(profTools));
  }, [profTools]);

  const updateTrackMilestoneTopic = (trackId: string, milestoneId: string, topicId: string, completed: boolean) => {
    setCareerTracks(prev => prev.map(t => t.id !== trackId ? t : {
      ...t,
      milestones: t.milestones.map(m => {
        if (m.id !== milestoneId) return m;
        const newTopics = m.topics.map(tp => tp.id !== topicId ? tp : { ...tp, completed });
        const prog = Math.round((newTopics.filter(tp => tp.completed).length / newTopics.length) * 100);
        return { ...m, topics: newTopics, progress: prog };
      }),
    }));
  };

  const updateTrackMilestoneStatus = (trackId: string, milestoneId: string, status: MilestoneStatus, progress: number) => {
    setCareerTracks(prev => prev.map(t => t.id !== trackId ? t : {
      ...t,
      milestones: t.milestones.map(m => m.id !== milestoneId ? m : { ...m, status, progress }),
    }));
  };

  const updateProfToolStatus = (toolId: string, status: MilestoneStatus, progress: number) => {
    setProfTools(prev => prev.map(t => t.id !== toolId ? t : { ...t, status, progress }));
  };

  const exportAllData = () => {
    const data = {
      profile,
      months,
      skills,
      projects,
      research,
      dailyTasks,
      placementSubjects,
      dsaTopics,
      revisionNotes,
      calendarEvents,
      habits,
      dsaProblems,
      exportedAt: new Date().toISOString()
    };
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `levelup_roadmap_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const importAllData = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.profile) setProfile(parsed.profile);
      if (parsed.months) setMonths(parsed.months);
      if (parsed.skills) setSkills(parsed.skills);
      if (parsed.projects) setProjects(parsed.projects);
      if (parsed.research) setResearch(parsed.research);
      if (parsed.dailyTasks) setDailyTasks(parsed.dailyTasks);
      if (parsed.placementSubjects) setPlacementSubjects(parsed.placementSubjects);
      if (parsed.dsaTopics) setDsaTopics(parsed.dsaTopics);
      if (parsed.revisionNotes) setRevisionNotes(parsed.revisionNotes);
      if (parsed.calendarEvents) setCalendarEvents(parsed.calendarEvents);
      if (parsed.habits) setHabits(parsed.habits);
      if (parsed.dsaProblems) setDsaProblems(parsed.dsaProblems);
      return true;
    } catch (e) {
      console.error('Error importing JSON data:', e);
      return false;
    }
  };

  const resetAllData = () => {
    localStorage.clear();
    setProfile(INITIAL_STUDENT_PROFILE);
    setMonths(INITIAL_ROADMAP_MONTHS);
    setSkills(INITIAL_SKILL_NODES);
    setProjects(INITIAL_PROJECTS);
    setResearch(INITIAL_RESEARCH_PAPER);
    setDailyTasks(INITIAL_DAILY_TASKS);
    setPlacementSubjects(INITIAL_PLACEMENT_SUBJECTS);
    setDsaTopics(INITIAL_DSA_TOPICS);
    setRevisionNotes(INITIAL_REVISION_NOTES);
    setCalendarEvents(INITIAL_CALENDAR_EVENTS);
    setHabits(INITIAL_HABITS);
    setDsaProblems(INITIAL_DSA_PROBLEMS);
  };

  return (
    <RoadmapContext.Provider
      value={{
        profile,
        setProfile,
        months,
        setMonths,
        skills,
        setSkills,
        projects,
        setProjects,
        research,
        setResearch,
        dailyTasks,
        setDailyTasks,
        placementSubjects,
        setPlacementSubjects,
        dsaTopics,
        setDsaTopics,
        revisionNotes,
        setRevisionNotes,
        calendarEvents,
        setCalendarEvents,
        habits,
        setHabits,
        dsaProblems,
        setDsaProblems,
        careerTracks,
        setCareerTracks,
        profTools,
        setProfTools,
        theme,
        setTheme,
        currentView,
        setCurrentView,
        darkMode,
        setDarkMode,
        streakDays,
        placementReadinessScore,
        currentActiveMonth,
        currentPrimarySkill,
        toggleAcademicProtection,
        toggleDailyTask,
        addDailyTask,
        deleteDailyTask,
        toggleSkillSubtopic,
        toggleMonthMilestone,
        updateMonthMilestone,
        updateMonthStatus,
        shiftRoadmapSchedule,
        toggleProjectChecklist,
        updateProjectStatus,
        updateResearchStage,
        addResearchNote,
        togglePlacementSubtopic,
        incrementDsaSolved,
        addRevisionNote,
        updateRevisionNote,
        deleteRevisionNote,
        addCalendarEvent,
        updateCalendarEvent,
        deleteCalendarEvent,
        exportAllData,
        importAllData,
        resetAllData,
        logHabit,
        addHabit,
        deleteHabit,
        updateHabit,
        addDsaProblem,
        updateDsaProblem,
        deleteDsaProblem,
        updateTrackMilestoneTopic,
        updateTrackMilestoneStatus,
        updateProfToolStatus,
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
};

export const useRoadmap = () => {
  const context = useContext(RoadmapContext);
  if (!context) {
    throw new Error('useRoadmap must be used within a RoadmapProvider');
  }
  return context;
};

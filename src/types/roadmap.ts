export type SkillCategory = 'must-have' | 'useful' | 'optional' | 'academic';
export type SkillStatus = 'not-started' | 'in-progress' | 'completed' | 'paused';
export type PhaseId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface StudentProfile {
  name: string;
  degree: string;
  specialization: string;
  currentYear: string; // e.g. "2nd Year, Semester 3"
  currentDate: string; // "2026-10-19"
  expectedGraduation: string; // "2029-06-30"
  placementSeasonStart: string; // "2028-07-01"
  currentCourse: string;
  currentCourseTopic: string;
  primaryLanguage: string;
  secondaryLanguage: string;
  academicProtectionActive: boolean;
  examPeriods: ExamPeriod[];
}

export interface ExamPeriod {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isMidSem: boolean;
  academicProtectionEnabled: boolean;
  subjects: string[];
}

export interface RoadmapMonth {
  id: string;
  phaseId: PhaseId;
  monthYear: string; // "October 2026", etc.
  targetDate: string; // "2026-10-01"
  primarySkill: string;
  skillCategory: SkillCategory;
  mainFocus: string;
  careerActivity: string;
  outputGoal: string;
  subtopics: string[];
  status: SkillStatus;
  progress: number; // 0 - 100
  isExamProtected?: boolean;
  whyLearn: string;
  prerequisites: string[];
  unlockedProjects: string[];
  jobRoles: string[];
  weeklyMilestones: {
    week: number;
    title: string;
    completed: boolean;
    tasks: string[];
  }[];
}

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategory;
  status: SkillStatus;
  progress: number;
  phaseId: PhaseId;
  month: string;
  description: string;
  whyLearn: string;
  prerequisites: string[];
  unlocks: string[];
  targetProjects: string[];
  jobRoles: string[];
  subtopics: { id: string; title: string; completed: boolean }[];
  resources: { title: string; url: string; type: 'course' | 'doc' | 'practice' }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'core' | 'backend' | 'fullstack' | 'ai-optional';
  status: 'locked' | 'unlocked' | 'in-progress' | 'completed';
  prerequisiteSkills: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  targetMonth: string;
  documentationChecklist: {
    id: string;
    label: string;
    completed: boolean;
  }[];
  features: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  field: string;
  advisor: string;
  abstract: string;
  status: 'Literature Review' | 'Dataset Collection' | 'Experimentation' | 'Drafting' | 'Review' | 'Submitted';
  targetVenue: string;
  submissionDeadline: string;
  stages: {
    name: string;
    status: 'pending' | 'in-progress' | 'completed';
    dueDate: string;
    notes?: string;
  }[];
  notes: { id: string; date: string; content: string }[];
  referencesCount: number;
}

export interface DailyTask {
  id: string;
  date: string; // "2026-10-19"
  title: string;
  category: SkillCategory;
  estimatedMinutes: number;
  completed: boolean;
  notes?: string;
  isExamTask?: boolean;
  status?: TaskStatus;
  priority?: 'high' | 'medium' | 'low';
  actualMinutes?: number;
  postponeReason?: string;
  interruptionNote?: string;
  subtasks?: { id: string; title: string; completed: boolean }[];
}

export interface PlacementSubject {
  id: string;
  name: string;
  category: 'CS-Core' | 'DSA' | 'Aptitude' | 'Interviews';
  readinessPercentage: number;
  topicsCount: number;
  completedTopicsCount: number;
  subtopics: { id: string; title: string; completed: boolean; importantFor: string }[];
}

export interface DsaTopic {
  id: string;
  name: string;
  solvedCount: number;
  targetCount: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  commonPatterns: string[];
}

export interface RevisionNote {
  id: string;
  title: string;
  skillId: string;
  content: string;
  tags: string[];
  lastRevised: string;
  nextRevision: string;
  intervalDays: number;
  masteryLevel: 1 | 2 | 3 | 4 | 5;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  endDate?: string;
  type: 'exam' | 'career-milestone' | 'project-deadline' | 'revision' | 'research';
  category: SkillCategory;
  description?: string;
  completed?: boolean;
}

export type TaskStatus = 'upcoming' | 'pending' | 'ongoing' | 'completed' | 'postponed' | 'interrupted' | 'blocked' | 'cancelled' | 'skipped';

// ─── Master 5-Track Career Roadmap ──────────────────────────────────────────

export type TrackId = 'track1-python' | 'track2-cpp-dsa' | 'track3-core-cs' | 'track4-eng-tools' | 'track5-aiml';
export type MilestoneStatus = 'upcoming' | 'ongoing' | 'completed' | 'postponed' | 'blocked';

export interface TrackMilestone {
  id: string;
  trackId: TrackId;
  title: string;
  targetMonth: string;          // "Nov 2026"
  targetDate: string;           // "2026-11-30"
  actualCompletionDate?: string;
  status: MilestoneStatus;
  progress: number;             // 0-100
  description: string;
  whyLearn: string;
  prerequisites: string[];       // milestone ids
  unlocksProjectIds: string[];
  topics: {
    id: string;
    title: string;
    completed: boolean;
    notes?: string;
  }[];
  resources: { title: string; url: string; type: 'course' | 'doc' | 'practice' | 'book' }[];
  deliverable: string;          // "Working Python app on GitHub"
  estimatedHours: number;
  actualHours?: number;
  weeklyBreakdown?: { week: number; focus: string; tasks: string[] }[];
  notes?: string;
  category: SkillCategory;
  isOptional: boolean;
  isCriticalPath: boolean;      // must complete before placement
  placementRelevance?: string;  // "High frequency in OOP interviews"
}

export interface ProfToolItem {
  id: string;
  name: string;
  category: 'vcs' | 'os-tools' | 'web-api' | 'backend' | 'database' | 'devops' | 'professional' | 'ide';
  whyItMatters: string;
  targetMonth: string;
  targetDate: string;
  status: MilestoneStatus;
  progress: number;
  prerequisiteIds: string[];
  learningResources: string[];
  practicalExercise: string;
  completionCriteria: string;
  estimatedHours: number;
  notes?: string;
  isToolNotCourse: boolean;     // true = tool/workflow, not a full course
}

export interface CareerTrack {
  id: TrackId;
  name: string;
  shortName: string;
  description: string;
  color: string;                // CSS color var or hex
  isOptional: boolean;
  milestones: TrackMilestone[];
}

export interface HabitLog {
  id: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  value?: number;
  note?: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  category: 'health' | 'study' | 'coding' | 'fitness' | 'mindfulness';
  frequency: 'daily' | 'custom';
  targetDays?: number[];
  targetValue?: number;
  unit?: string;
  streak: number;
  longestStreak: number;
  totalCompletedDays: number;
  logs: HabitLog[];
  createdDate: string;
  isActive: boolean;
}

export interface DsaProblem {
  id: string;
  title: string;
  platform: 'LeetCode' | 'Codeforces' | 'HackerRank' | 'GeeksForGeeks' | 'Other';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  url?: string;
  status: 'solved' | 'attempted' | 'to-do' | 'needs-revision';
  language: 'C++' | 'Python' | 'Both';
  solvedDate?: string;
  timeMinutes?: number;
  mistakeNotes?: string;
  keyInsight?: string;
  nextRevisionDate?: string;
  revisionIntervalDays?: number;
}

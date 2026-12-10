export interface ResearchProjectMeta {
  title: string;
  startDate: string; // DD-MM-YYYY
  deadlineDate: string; // DD-MM-YYYY
  supervisor: string;
  targetVenue: string;
  dailyMaxHours: number;
}

export type MilestoneTaskStatus = 'pending' | 'completed';

export interface MonthlyMilestoneItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface MonthlyStage {
  id: string;
  monthNumber: number; // 1..6
  title: string;
  startDate: string; // DD-MM-YYYY
  endDate: string; // DD-MM-YYYY
  status: 'upcoming' | 'active' | 'completed';
  expectedOutcome: string;
  milestones: MonthlyMilestoneItem[];
}

export type TrackKey = 'papers' | 'learning' | 'building';

export type TrackATaskStage = 'Initial' | 'Intermediate' | 'Final';

export interface TrackATask {
  id: string;
  stage: TrackATaskStage;
  title: string;
  completed: boolean;
}

export type TrackBStatus =
  | 'Upcoming'
  | 'Currently learning'
  | 'Needs revision'
  | 'Completed';

export interface TrackBTopic {
  id: string;
  order: number;
  title: string;
  status: TrackBStatus;
  linkedTrackCId?: string;
}

export type TrackCGroup =
  | 'Environment and tools'
  | 'Data handling'
  | 'Machine Learning and Deep Learning'
  | 'Research implementation';

export interface TrackCTask {
  id: string;
  group: TrackCGroup;
  title: string;
  completed: boolean;
  prereqTrackBId?: string;
}

export type WeeklyTaskStatus = 'pending' | 'in-progress' | 'completed' | 'carried-forward';

export interface WeeklyTask {
  id: string;
  track: TrackKey;
  title: string;
  status: WeeklyTaskStatus;
  scheduledDate?: string; // DD-MM-YYYY — if equals today, surfaces in Daily Tracker
}

export interface WeeklyPlanItem {
  id: string;
  weekNumber: number;
  monthNumber: number;
  startDate: string; // DD-MM-YYYY
  endDate: string; // DD-MM-YYYY
  researchTarget: string;
  learningTarget: string;
  buildingTarget: string;
  tasks: WeeklyTask[];
}

export interface DailyTrackSlot {
  plannedMinutes: number; // 60
  completedMinutes: number;
  completed: boolean;
}

export interface DailyResearchDayLog {
  date: string; // DD-MM-YYYY
  papers: DailyTrackSlot;
  learning: DailyTrackSlot;
  building: DailyTrackSlot;
}

export type PaperScreeningStatus =
  | 'Not Started'
  | 'In Progress'
  | 'Screened'
  | 'Selected for Deep Reading'
  | 'Deep Reading Completed';

export interface SimplePaperRecord {
  id: string;
  slotNumber: number; // 1..15
  title: string;
  authorsYear: string;
  pdfRef: string;
  status: PaperScreeningStatus;
  checks: {
    titleUnderstood: boolean;
    abstractUnderstood: boolean;
    keywordsIdentified: boolean;
    initialAnalysisCompleted: boolean;
  };
  shortNote: string;
}

export type GapStageStatus =
  | 'Candidate gap identified'
  | 'Supported by multiple papers'
  | 'Verified through full-paper reading'
  | 'Checked against additional literature'
  | 'Discussed with mentor'
  | 'Final research gap selected';

export interface ResearchGapItem {
  id: string;
  title: string;
  description: string;
  supportingPaperIds: string[];
  status: GapStageStatus;
}

export interface ResearchCommandState {
  version: number;
  meta: ResearchProjectMeta;
  months: MonthlyStage[];
  trackA: TrackATask[];
  trackB: TrackBTopic[];
  trackC: TrackCTask[];
  weeks: WeeklyPlanItem[];
  dailyHoursByDate: Record<string, DailyResearchDayLog>;
  papers: SimplePaperRecord[]; // 15 IEEE slots
  gaps: ResearchGapItem[];
}

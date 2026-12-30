export type NavTab = 'tracker' | 'dashboard' | 'playbook' | 'syllabus'

export type PlaybookSubTab =
  | 'blueprint'
  | 'cto-resume'
  | 'no-ai-github'
  | 'outreach-portals'
  | 'red-flags'

export type StackCategory =
  | 'JS/TS'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Cloud/DevOps'
  | 'AI'
  | 'DSA'
  | 'Core CS'
  | 'Comm'

export type TaskBlock = 'A' | 'B' | 'C' | 'PROOF'

export interface ChecklistTaskTemplate {
  id: string
  title: string
  block: TaskBlock
  category?: StackCategory
}

export interface DayRoadmapItem {
  dayNumber: number
  weekNumber: number
  weekTitle: string
  weekGoal: string
  mainStackTopics: string
  javaDsaTopics: string
  coreCsAndComm: string
  dailyProof: string
  tasks: ChecklistTaskTemplate[]
}

export interface WeekMeta {
  weekNumber: number
  title: string
  goal: string
  dayStart: number
  dayEnd: number
}

export interface BlueprintPhase {
  phase: string
  primaryGoal: string
  whatYouFocusOn: string
  constantsRunningUnderneath: string
}

export interface PlaybookBullet {
  label?: string
  text: string
  subBullets?: string[]
}

export interface PlaybookSection {
  id: string
  code: string
  title: string
  bullets: PlaybookBullet[]
}

export interface SyllabusTopic {
  id: string
  label: string
}

export interface SyllabusDomain {
  id: string
  number: number
  title: string
  category: StackCategory | 'LOCKED'
  referenceSource?: string
  targetPhaseAndDepth: string
  rawDescription: string
  topics: SyllabusTopic[]
  locked?: boolean
}

export interface MacroMonth {
  month: string
  primaryLearningAndBuildFocus: string
  javaDsaMilestone: string
  coreCsAndCommFocus: string
  concreteDeliverable: string
}

export interface DailyRhythmBlock {
  block: 'A' | 'B' | 'C'
  title: string
  duration: string
  description: string
}

export interface CoreDataFieldSpec {
  entity: string
  typeAndValues: string
  purpose: string
}

export interface CustomDayTask {
  id: string
  title: string
  block: TaskBlock
}

export interface DayProgress {
  completedTaskIds: string[]
  customTasks: CustomDayTask[]
  noAiVerified: boolean
  hoursLogged: number
  githubCommitUrl: string
  commWalkthroughDone: boolean
  notes: string
}

export interface DsaProblemLog {
  id: string
  dayNumber: number
  problemName: string
  pattern: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  timeTakenMins: number
  solvedCold: boolean
  needsRevision: boolean
  date: string
}

export interface TrackerState {
  days: Record<number, DayProgress>
  dsaLog: DsaProblemLog[]
  completedSyllabusTopicIds: string[]
  project1Live: boolean
  project2Live: boolean
  darkMode: boolean
}

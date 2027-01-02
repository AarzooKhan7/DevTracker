import type { StackId } from '#/data/syllabusData'

export type NavTab =
  | 'tracker'
  | 'dashboard'
  | 'syllabus'
  | 'roadmap'
  | 'projects'
  | 'resume'
  | 'blueprint'
  | 'ladder'
  | 'hiring'
  | 'pillars'
  | 'personal'

export type PlaybookSubTab =
  | 'blueprint'
  | 'cto-resume'
  | 'no-ai-github'
  | 'outreach-portals'
  | 'red-flags'

export type StackCategory =
  | 'JS/TS'
  | 'Java'
  | 'DSA'
  | 'Core CS'
  | 'Comm'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Cloud/DevOps'
  | 'AI'

export type TaskBlock = 'JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS' | 'PROOF'

export interface ChecklistTaskTemplate {
  id: string
  title: string
  block: TaskBlock
  category?: StackCategory
}

export type SyllabusRefStackId = StackId

export interface SyllabusTaskRef {
  stackId: SyllabusRefStackId
  topicIndex: number // 1-based topic number matching STACK_SYLLABI[stackId].topics[topicIndex - 1]
  note?: string
}

export interface PracticeTask {
  id: string
  label: string
}

export interface DayRoadmapItem {
  dayNumber: number
  monthNumber: number
  dateIso: string
  dateLabel: string
  isBufferDay?: boolean
  weekNumber: number
  weekTitle: string
  weekGoal: string
  syllabusRefs: {
    JS_TS: SyllabusTaskRef[]
    JAVA: SyllabusTaskRef[]
    DSA: SyllabusTaskRef[]
    CORE_CS: SyllabusTaskRef[]
  }
  practiceTasks: {
    JS_TS: PracticeTask[]
    JAVA: PracticeTask[]
    DSA: PracticeTask[]
    CORE_CS: PracticeTask[]
    PROOF: PracticeTask[]
  }
  dailyProof: string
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
  upcomingLabel?: string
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

export type FlagshipOptionId = 'option-1' | 'option-2' | 'option-3'

export interface TrackerState {
  days: Record<number, DayProgress>
  dsaLog: DsaProblemLog[]
  completedSyllabusTopicIds: string[]
  project1Live: boolean
  project2Live: boolean
  darkMode: boolean
  timerDurationMins: number
  portalReadyIds: string[]
  lockedFlagshipId: FlagshipOptionId | null
  strictSequentialMode: boolean
}

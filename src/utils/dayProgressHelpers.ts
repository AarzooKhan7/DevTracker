import type {
  DayProgress,
  DayRoadmapItem,
  SyllabusRefStackId,
  SyllabusTaskRef,
} from '#/types/tracker'
import type { SyllabusProgressMap } from '#/hooks/useSyllabusStore'
import { STACK_SYLLABI } from '#/data/syllabusData'

export interface ResolvedDayItem {
  key: string
  kind: 'syllabus' | 'practice' | 'custom'
  stackId?: SyllabusRefStackId
  topicId?: string
  taskId?: string
  title: string
  note?: string
}

export function resolveSyllabusRef(ref: SyllabusTaskRef): {
  stackId: SyllabusRefStackId
  topicId: string
  title: string
  note?: string
} {
  const stack = STACK_SYLLABI[ref.stackId]
  const topic = stack.topics[ref.topicIndex - 1]
  return {
    stackId: ref.stackId,
    topicId: topic.id,
    title: topic.title,
    note: ref.note,
  }
}

export function getSectionItems(
  day: DayRoadmapItem,
  dayProgress: DayProgress,
  section: 'JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS' | 'PROOF',
): ResolvedDayItem[] {
  const items: ResolvedDayItem[] = []

  if (section !== 'PROOF') {
    for (const ref of day.syllabusRefs[section]) {
      const resolved = resolveSyllabusRef(ref)
      items.push({
        key: `syl:${resolved.topicId}`,
        kind: 'syllabus',
        stackId: resolved.stackId,
        topicId: resolved.topicId,
        title: resolved.title,
        note: resolved.note,
      })
    }
  }

  for (const pt of day.practiceTasks[section]) {
    items.push({
      key: `prac:${pt.id}`,
      kind: 'practice',
      taskId: pt.id,
      title: pt.label,
    })
  }

  for (const custom of dayProgress.customTasks) {
    if (custom.block === section) {
      items.push({
        key: `cust:${custom.id}`,
        kind: 'custom',
        taskId: custom.id,
        title: custom.title,
      })
    }
  }

  return items
}

export function isResolvedItemChecked(
  item: ResolvedDayItem,
  dayProgress: DayProgress,
  syllabusProgress: SyllabusProgressMap,
): boolean {
  if (item.kind === 'syllabus' && item.stackId && item.topicId) {
    return (syllabusProgress[item.stackId] ?? []).includes(item.topicId)
  }
  if (item.taskId) {
    return dayProgress.completedTaskIds.includes(item.taskId)
  }
  return false
}

export function getDayCompletionStats(
  day: DayRoadmapItem,
  dayProgress: DayProgress,
  syllabusProgress: SyllabusProgressMap,
) {
  const allItems = [
    ...getSectionItems(day, dayProgress, 'JS_TS'),
    ...getSectionItems(day, dayProgress, 'JAVA'),
    ...getSectionItems(day, dayProgress, 'DSA'),
    ...getSectionItems(day, dayProgress, 'CORE_CS'),
    ...getSectionItems(day, dayProgress, 'PROOF'),
  ]

  const total = allItems.length
  const completed = allItems.filter((item) =>
    isResolvedItemChecked(item, dayProgress, syllabusProgress),
  ).length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const isComplete = total > 0 && completed === total
  const isActive = completed > 0 || dayProgress.hoursLogged > 0

  return { total, completed, pct, isComplete, isActive }
}

export interface SequentialLockState {
  currentActiveDay: DayRoadmapItem
  allMonthsComplete: boolean
  isDayLocked: (dayNumber: number) => boolean
  isMonthUnlocked: (monthNumber: number) => boolean
}

export function getSequentialLockState(
  allDays: DayRoadmapItem[],
  getDayProgress: (dayNumber: number) => DayProgress,
  syllabusProgress: SyllabusProgressMap,
  strictSequentialMode: boolean,
): SequentialLockState {
  const firstIncompleteStudyDay = allDays.find(
    (day) =>
      !day.isBufferDay &&
      !getDayCompletionStats(day, getDayProgress(day.dayNumber), syllabusProgress)
        .isComplete,
  )

  const allMonthsComplete = !firstIncompleteStudyDay
  const currentActiveDay =
    firstIncompleteStudyDay ?? allDays[allDays.length - 1]

  return {
    currentActiveDay,
    allMonthsComplete,
    isDayLocked: (dayNumber: number) =>
      strictSequentialMode && dayNumber > currentActiveDay.dayNumber,
    isMonthUnlocked: (monthNumber: number) =>
      !strictSequentialMode || monthNumber <= currentActiveDay.monthNumber,
  }
}

export interface PendingReminderItem {
  key: string
  dayNumber: number
  monthNumber: number
  dateLabel: string
  sectionKey: 'JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS' | 'PROOF'
  sectionGroup: string
  title: string
  isOverdue: boolean
}

const SECTION_GROUP_LABELS: Record<
  'JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS' | 'PROOF',
  string
> = {
  JS_TS: 'JavaScript / Main Stack',
  JAVA: 'Java / Backend / Infra',
  DSA: 'DSA',
  CORE_CS: 'Core CS / Git',
  PROOF: 'Practice & Proof',
}

export function getPendingTaskReminders(
  allDays: DayRoadmapItem[],
  getDayProgress: (dayNumber: number) => DayProgress,
  syllabusProgress: SyllabusProgressMap,
  currentActiveDayNumber: number,
): PendingReminderItem[] {
  const reminders: PendingReminderItem[] = []
  const sections: ('JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS' | 'PROOF')[] = [
    'JS_TS',
    'JAVA',
    'DSA',
    'CORE_CS',
    'PROOF',
  ]

  for (const day of allDays) {
    if (day.dayNumber > currentActiveDayNumber) break
    if (day.isBufferDay) continue

    const prog = getDayProgress(day.dayNumber)
    const isOverdue = day.dayNumber < currentActiveDayNumber

    for (const sec of sections) {
      const items = getSectionItems(day, prog, sec)
      for (const item of items) {
        if (item.kind === 'custom') continue
        if (!isResolvedItemChecked(item, prog, syllabusProgress)) {
          reminders.push({
            key: `rem:${day.dayNumber}:${item.key}`,
            dayNumber: day.dayNumber,
            monthNumber: day.monthNumber,
            dateLabel: day.dateLabel,
            sectionKey: sec,
            sectionGroup:
              item.kind === 'practice' && sec !== 'PROOF'
                ? 'Practice'
                : SECTION_GROUP_LABELS[sec],
            title: item.title,
            isOverdue,
          })
        }
      }
    }
  }

  return reminders
}

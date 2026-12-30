import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Crosshair,
  ExternalLink,
  GitCommit,
  Lock,
  MessageSquare,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react'
import type {
  DayProgress,
  DsaProblemLog,
  TaskBlock,
} from '#/types/tracker'
import type { SyllabusProgressMap } from '#/hooks/useSyllabusStore'
import {
  ALL_ROADMAP_DAYS,
  MONTH_METADATA,
  WEEK_METADATA_BY_MONTH,
} from '#/data/roadmapData'
import type {
  ResolvedDayItem,
  SequentialLockState,
} from '#/utils/dayProgressHelpers'
import {
  getDayCompletionStats,
  getSectionItems,
  isResolvedItemChecked,
} from '#/utils/dayProgressHelpers'
import { NoAiTimer } from '#/components/NoAiTimer'
import { DsaLoggerModal } from '#/components/DsaLoggerModal'

type DayFilter = 'all' | 'pending' | 'completed'

export interface ReminderJumpTarget {
  dayNumber: number
  sectionKey?: 'JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS' | 'PROOF'
  nonce: number
}

interface DailyTrackerViewProps {
  getDayProgress: (dayNumber: number) => DayProgress
  onToggleTask: (dayNumber: number, taskId: string) => void
  onUpdateDayProgress: (dayNumber: number, patch: Partial<DayProgress>) => void
  onAddCustomTask: (dayNumber: number, title: string, block: TaskBlock) => void
  onDeleteCustomTask: (dayNumber: number, taskId: string) => void
  dsaLog: DsaProblemLog[]
  onAddDsaProblem: (problem: Omit<DsaProblemLog, 'id'>) => void
  onDeleteDsaProblem: (id: string) => void
  timerDurationMins: number
  onChangeTimerDuration: (mins: number) => void
  syllabusProgress: SyllabusProgressMap
  onToggleSyllabusTopic: (stackId: string, topicId: string) => void
  lockState: SequentialLockState
  strictSequentialMode: boolean
  jumpTarget: ReminderJumpTarget | null
}

function getSectionLabels(monthNumber: number): {
  block: 'JS_TS' | 'JAVA' | 'DSA' | 'CORE_CS'
  number: number
  title: string
  duration: string
  dotClass: string
}[] {
  const s1Title =
    monthNumber === 1
      ? 'JavaScript'
      : monthNumber === 2
        ? 'TypeScript & React.js'
        : monthNumber === 3
          ? 'Frontend UI & Next.js'
          : monthNumber === 4
            ? 'Node.js & Express APIs'
            : monthNumber === 5
              ? 'Redis & Testing'
              : 'Applied GenAI & RAG'

  const s2Title =
    monthNumber === 1
      ? 'Java'
      : monthNumber === 2
        ? 'Java Wrap-Up & UI Drills'
        : monthNumber === 3
          ? 'Project 1 Core Build'
          : monthNumber === 4
            ? 'PostgreSQL & Prisma'
            : monthNumber === 5
              ? 'Linux, Docker, AWS & CI/CD'
              : 'SQL, MySQL & MongoDB'

  return [
    {
      block: 'JS_TS',
      number: 1,
      title: s1Title,
      duration: '1h 00m',
      dotClass: 'bg-emerald-500',
    },
    {
      block: 'JAVA',
      number: 2,
      title: s2Title,
      duration: '45m',
      dotClass: 'bg-amber-500',
    },
    {
      block: 'DSA',
      number: 3,
      title: 'DSA',
      duration: '45m',
      dotClass: 'bg-violet-500',
    },
    {
      block: 'CORE_CS',
      number: 4,
      title: 'Core CS, Git & Communication',
      duration: '30m',
      dotClass: 'bg-emerald-500',
    },
  ]
}

export function DailyTrackerView({
  getDayProgress,
  onToggleTask,
  onUpdateDayProgress,
  onAddCustomTask,
  onDeleteCustomTask,
  dsaLog,
  onAddDsaProblem,
  onDeleteDsaProblem,
  timerDurationMins,
  onChangeTimerDuration,
  syllabusProgress,
  onToggleSyllabusTopic,
  lockState,
  strictSequentialMode,
  jumpTarget,
}: DailyTrackerViewProps) {
  const { currentActiveDay, isDayLocked, isMonthUnlocked } = lockState

  const [selectedMonth, setSelectedMonth] = useState<number>(
    currentActiveDay.monthNumber,
  )
  const [selectedWeek, setSelectedWeek] = useState<number>(
    currentActiveDay.weekNumber,
  )
  const [selectedDayNum, setSelectedDayNum] = useState<number>(
    currentActiveDay.dayNumber,
  )
  const [filter, setFilter] = useState<DayFilter>('all')
  const [dsaModalOpen, setDsaModalOpen] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customBlock, setCustomBlock] = useState<TaskBlock>('JS_TS')
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({})
  const [toastBanner, setToastBanner] = useState<{
    tone: 'amber' | 'emerald'
    text: string
  } | null>(null)
  const [highlightedSection, setHighlightedSection] = useState<string | null>(
    null,
  )

  const showToast = (tone: 'amber' | 'emerald', text: string) => {
    setToastBanner({ tone, text })
    window.setTimeout(() => {
      setToastBanner((prev) => (prev?.text === text ? null : prev))
    }, 3800)
  }

  // Handle jump from Top-Bar Notification Bell
  useEffect(() => {
    if (!jumpTarget) return
    const targetDay = ALL_ROADMAP_DAYS.find(
      (d) => d.dayNumber === jumpTarget.dayNumber,
    )
    if (!targetDay) return
    setSelectedMonth(targetDay.monthNumber)
    setSelectedWeek(targetDay.weekNumber)
    setSelectedDayNum(targetDay.dayNumber)
    setFilter('all')
    if (jumpTarget.sectionKey) {
      setCollapsedSections((prev) => ({
        ...prev,
        [jumpTarget.sectionKey!]: false,
      }))
      setHighlightedSection(jumpTarget.sectionKey)
      window.setTimeout(() => setHighlightedSection(null), 2200)
    }
  }, [jumpTarget])

  // Auto-advance view if strict sequential mode unlocked a new day/month
  const prevActiveDayRef = useState(() => currentActiveDay.dayNumber)[0]
  useEffect(() => {
    if (
      strictSequentialMode &&
      currentActiveDay.dayNumber > prevActiveDayRef &&
      selectedDayNum < currentActiveDay.dayNumber
    ) {
      setSelectedMonth(currentActiveDay.monthNumber)
      setSelectedWeek(currentActiveDay.weekNumber)
      setSelectedDayNum(currentActiveDay.dayNumber)
    }
  }, [
    currentActiveDay.dayNumber,
    currentActiveDay.monthNumber,
    currentActiveDay.weekNumber,
    prevActiveDayRef,
    selectedDayNum,
    strictSequentialMode,
  ])

  const monthStats = useMemo(() => {
    const map: Record<number, { done: number; total: number; pct: number }> = {}
    for (const m of MONTH_METADATA) {
      const mDays = ALL_ROADMAP_DAYS.filter(
        (d) => d.monthNumber === m.monthNumber && !d.isBufferDay,
      )
      let done = 0
      let total = 0
      for (const d of mDays) {
        const s = getDayCompletionStats(
          d,
          getDayProgress(d.dayNumber),
          syllabusProgress,
        )
        done += s.completed
        total += s.total
      }
      map[m.monthNumber] = {
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
      }
    }
    return map
  }, [getDayProgress, syllabusProgress])

  const monthWeeks = WEEK_METADATA_BY_MONTH[selectedMonth] ?? WEEK_METADATA_BY_MONTH[1]
  const activeWeekMeta =
    monthWeeks.find((w) => w.weekNumber === selectedWeek) ?? monthWeeks[0]

  const activeDay =
    ALL_ROADMAP_DAYS.find((d) => d.dayNumber === selectedDayNum) ??
    ALL_ROADMAP_DAYS[0]
  const activeProgress = getDayProgress(activeDay.dayNumber)
  const activeDayLocked = isDayLocked(activeDay.dayNumber)

  const sectionConfig = useMemo(
    () => getSectionLabels(activeDay.monthNumber),
    [activeDay.monthNumber],
  )

  const sectionItemsMap = useMemo(() => {
    return {
      JS_TS: getSectionItems(activeDay, activeProgress, 'JS_TS'),
      JAVA: getSectionItems(activeDay, activeProgress, 'JAVA'),
      DSA: getSectionItems(activeDay, activeProgress, 'DSA'),
      CORE_CS: getSectionItems(activeDay, activeProgress, 'CORE_CS'),
      PROOF: getSectionItems(activeDay, activeProgress, 'PROOF'),
    }
  }, [activeDay, activeProgress])

  const dayStats = useMemo(
    () => getDayCompletionStats(activeDay, activeProgress, syllabusProgress),
    [activeDay, activeProgress, syllabusProgress],
  )

  const dayDsaProblems = dsaLog.filter(
    (p) => p.dayNumber === activeDay.dayNumber,
  )

  const weekDays = ALL_ROADMAP_DAYS.filter(
    (d) =>
      d.monthNumber === selectedMonth && d.weekNumber === activeWeekMeta.weekNumber,
  )
  const filteredWeekDays = weekDays.filter((d) => {
    const complete = getDayCompletionStats(
      d,
      getDayProgress(d.dayNumber),
      syllabusProgress,
    ).isComplete
    if (filter === 'pending') return !complete
    if (filter === 'completed') return complete
    return true
  })

  const handleSelectMonth = (monthNumber: number) => {
    if (!isMonthUnlocked(monthNumber)) {
      showToast(
        'amber',
        `Complete all pending tasks on Day ${currentActiveDay.dayNumber} · ${currentActiveDay.dateLabel} first to unlock this month.`,
      )
      return
    }
    setSelectedMonth(monthNumber)
    const firstWeek = monthWeeks[0]
    setSelectedWeek(firstWeek.weekNumber)
    const firstDay = ALL_ROADMAP_DAYS.find(
      (d) =>
        d.monthNumber === monthNumber &&
        d.weekNumber === firstWeek.weekNumber,
    )
    if (firstDay) setSelectedDayNum(firstDay.dayNumber)
  }

  const handleSelectWeek = (weekNumber: number) => {
    setSelectedWeek(weekNumber)
    const firstDayInWeek = ALL_ROADMAP_DAYS.find(
      (d) => d.monthNumber === selectedMonth && d.weekNumber === weekNumber,
    )
    if (firstDayInWeek && !isDayLocked(firstDayInWeek.dayNumber)) {
      setSelectedDayNum(firstDayInWeek.dayNumber)
    }
  }

  const handleSelectDay = (dayNumber: number) => {
    if (isDayLocked(dayNumber)) {
      showToast(
        'amber',
        `Complete all pending tasks on Day ${currentActiveDay.dayNumber} · ${currentActiveDay.dateLabel} first to unlock this day.`,
      )
      return
    }
    setSelectedDayNum(dayNumber)
  }

  const handleJumpToCurrent = () => {
    setSelectedMonth(currentActiveDay.monthNumber)
    setSelectedWeek(currentActiveDay.weekNumber)
    setSelectedDayNum(currentActiveDay.dayNumber)
    setFilter('all')
  }

  const handleAddCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (activeDayLocked || !customTitle.trim()) return
    onAddCustomTask(activeDay.dayNumber, customTitle, customBlock)
    setCustomTitle('')
  }

  const handleToggleItem = (item: ResolvedDayItem) => {
    if (activeDayLocked) return

    const wasAlreadyChecked = isResolvedItemChecked(
      item,
      activeProgress,
      syllabusProgress,
    )
    const isCompletingLastTask =
      !wasAlreadyChecked &&
      activeDay.dayNumber === currentActiveDay.dayNumber &&
      dayStats.total > 0 &&
      dayStats.completed + 1 === dayStats.total

    if (item.kind === 'syllabus' && item.stackId && item.topicId) {
      onToggleSyllabusTopic(item.stackId, item.topicId)
    } else if (item.taskId) {
      onToggleTask(activeDay.dayNumber, item.taskId)
    }

    if (isCompletingLastTask) {
      showToast(
        'emerald',
        `Day ${activeDay.dayNumber} complete! Next day unlocked.`,
      )
      const nextDay = ALL_ROADMAP_DAYS.find(
        (d) => d.dayNumber === activeDay.dayNumber + 1,
      )
      if (nextDay && nextDay.monthNumber !== activeDay.monthNumber) {
        window.setTimeout(() => {
          setSelectedMonth(nextDay.monthNumber)
          setSelectedWeek(nextDay.weekNumber)
          setSelectedDayNum(nextDay.dayNumber)
        }, 600)
      }
    }
  }

  const toggleSectionCollapse = (blockKey: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [blockKey]: !prev[blockKey],
    }))
  }

  const normalizedCommitUrl = activeProgress.githubCommitUrl.trim()
  const hasValidCommitUrl =
    normalizedCommitUrl.startsWith('http://') ||
    normalizedCommitUrl.startsWith('https://')

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Startup Stack Roadmap (Jan – Jun 2027) · 3h/day Mon–Sat + Sunday Buffers
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Daily Tracker
          </h1>
        </div>
        <button
          type="button"
          onClick={handleJumpToCurrent}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span>
            Jump to Active (Day {currentActiveDay.dayNumber} ·{' '}
            {currentActiveDay.dateLabel})
          </span>
        </button>
      </div>

      {/* Inline Toast / Lock Banner */}
      {toastBanner && (
        <div
          role="status"
          className={`animate-fade-slide-in flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-xs font-medium shadow-xs ${
            toastBanner.tone === 'emerald'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
          }`}
        >
          {toastBanner.tone === 'emerald' ? (
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Lock className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          )}
          <span>{toastBanner.text}</span>
        </div>
      )}

      {/* Month Switcher Pill Bar (Jan 2027 – Jun 2027) */}
      <div className="flex flex-wrap gap-2">
        {MONTH_METADATA.map((m) => {
          const unlocked = isMonthUnlocked(m.monthNumber)
          const active = selectedMonth === m.monthNumber
          const stats = monthStats[m.monthNumber] ?? { done: 0, total: 0, pct: 0 }

          return (
            <button
              key={m.monthNumber}
              type="button"
              onClick={() => handleSelectMonth(m.monthNumber)}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                !unlocked
                  ? 'border-slate-200 bg-slate-100/70 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500'
                  : active
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/15'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {!unlocked && <Lock className="h-3 w-3 shrink-0" />}
              <span>{m.shortLabel}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  active
                    ? 'bg-white/20 text-white'
                    : unlocked
                      ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                      : 'bg-slate-200/70 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                }`}
              >
                {stats.pct}%
              </span>
            </button>
          )
        })}
      </div>

      {/* 1. Top Week Switcher & Filter Bar */}
      <div className="space-y-3">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {monthWeeks.map((week) => {
            const daysInWeek = ALL_ROADMAP_DAYS.filter(
              (d) =>
                d.monthNumber === selectedMonth &&
                d.weekNumber === week.weekNumber,
            )
            const doneDays = daysInWeek.filter(
              (d) =>
                getDayCompletionStats(
                  d,
                  getDayProgress(d.dayNumber),
                  syllabusProgress,
                ).isComplete,
            ).length
            const pct =
              daysInWeek.length > 0
                ? Math.round((doneDays / daysInWeek.length) * 100)
                : 0
            const isSelected = activeWeekMeta.weekNumber === week.weekNumber

            return (
              <button
                key={week.weekNumber}
                type="button"
                onClick={() => handleSelectWeek(week.weekNumber)}
                className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all duration-150 active:scale-[0.99] ${
                  isSelected
                    ? 'border-emerald-600 bg-white ring-1 ring-emerald-600 dark:border-emerald-400 dark:bg-slate-900 dark:ring-emerald-400'
                    : 'border-slate-200/80 bg-white hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                    Week {week.weekNumber}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {doneDays}/{daysInWeek.length} days
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                  {week.title.replace(/^WEEK \d+ \([^)]+\):\s*/, '')}
                </p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-400"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              {activeWeekMeta.title}
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Goal:{' '}
              </span>
              {activeWeekMeta.goal}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
            {(['all', 'pending', 'completed'] as const).map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => setFilter(pill)}
                className={`rounded px-2.5 py-1 text-xs font-medium capitalize transition-colors ${
                  filter === pill
                    ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. "Today's Focus" Active Day Workspace */}
      <section className="space-y-5">
        {/* Top Day Header + Sleek Progress Bar */}
        <div className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20">
                D{activeDay.dayNumber}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    Today&apos;s Focus — {activeDay.dateLabel}, 2027
                  </h2>
                  {activeDay.isBufferDay && (
                    <span className="inline-flex items-center gap-1 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                      <Calendar className="h-3 w-3" />
                      Sunday Buffer
                    </span>
                  )}
                  {activeDay.dayNumber === currentActiveDay.dayNumber && (
                    <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Active
                    </span>
                  )}
                  {dayStats.isComplete && (
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      Day Complete
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Day {activeDay.dayNumber} · Month {activeDay.monthNumber} ·{' '}
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {dayStats.completed} / {dayStats.total} topics
                  </span>{' '}
                  ({dayStats.pct}%) · Synced with Syllabus
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium ${
                  activeProgress.hoursLogged >= 3
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                {activeProgress.hoursLogged}h / 3h
              </span>
            </div>
          </div>

          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 ease-out"
              style={{ width: `${dayStats.pct}%` }}
            />
          </div>
        </div>

        {/* 2-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* LEFT COLUMN (8 cols): Sequential Study Stack (1 -> 4) */}
          <div className="space-y-4 lg:col-span-8">
            {sectionConfig.map((sec) => {
              const items = sectionItemsMap[sec.block]
              const doneCount = items.filter((item) =>
                isResolvedItemChecked(item, activeProgress, syllabusProgress),
              ).length
              const allDone = items.length > 0 && doneCount === items.length
              const isCollapsed = Boolean(collapsedSections[sec.block])
              const isHighlighted = highlightedSection === sec.block

              return (
                <div
                  key={sec.block}
                  className={`overflow-hidden rounded-lg border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 ${
                    isHighlighted
                      ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                      : allDone
                        ? 'border-emerald-200/90 dark:border-emerald-800/80'
                        : 'border-slate-200/80 hover:border-emerald-200/80 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleSectionCollapse(sec.block)}
                    aria-expanded={!isCollapsed}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                  >
                    <div className="flex items-center gap-2.5">
                      {isCollapsed ? (
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${sec.dotClass}`}
                      />
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {sec.number}. {sec.title}
                      </span>
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {activeDay.isBufferDay ? 'Buffer' : sec.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {allDone && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <Check className="h-3 w-3" />
                          Done
                        </span>
                      )}
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {doneCount}/{items.length} done
                      </span>
                    </div>
                  </button>

                  {!isCollapsed && (
                    <div className="border-t border-slate-200/80 px-4 py-3.5 dark:border-slate-800">
                      {items.length === 0 ? (
                        <p className="text-xs text-slate-400 dark:text-slate-500">
                          No tasks scheduled in this section today. Add a custom sub-task below if needed.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {items.map((item) => {
                            const checked = isResolvedItemChecked(
                              item,
                              activeProgress,
                              syllabusProgress,
                            )
                            return (
                              <div
                                key={item.key}
                                className={`flex items-start justify-between gap-2 rounded-md border px-3 py-2 transition-all duration-150 ${
                                  checked
                                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/80 dark:bg-emerald-950/30'
                                    : 'border-slate-200/80 bg-slate-50/50 hover:border-emerald-200 hover:bg-emerald-50/30 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-emerald-800'
                                }`}
                              >
                                <button
                                  type="button"
                                  disabled={activeDayLocked}
                                  onClick={() => handleToggleItem(item)}
                                  aria-pressed={checked}
                                  className="flex flex-1 items-start gap-2.5 text-left disabled:cursor-not-allowed"
                                >
                                  <span
                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-150 ${
                                      checked
                                        ? 'scale-105 border-emerald-600 bg-emerald-600 text-white'
                                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                                    }`}
                                  >
                                    {checked && <Check className="h-3 w-3" />}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <span
                                      className={`text-sm leading-snug ${
                                        checked
                                          ? 'text-slate-500 line-through dark:text-slate-400'
                                          : 'text-slate-700 dark:text-slate-200'
                                      }`}
                                    >
                                      {item.title}
                                    </span>
                                    {item.note && (
                                      <span className="ml-1.5 inline-block rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                                        {item.note}
                                      </span>
                                    )}
                                  </div>
                                </button>

                                {item.kind === 'custom' && item.taskId && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onDeleteCustomTask(
                                        activeDay.dayNumber,
                                        item.taskId!,
                                      )
                                    }
                                    aria-label="Delete custom task"
                                    className="mt-0.5 shrink-0 rounded p-0.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}

            {/* Add Custom Sub-Task Bar */}
            <form
              onSubmit={handleAddCustomSubmit}
              className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200/80 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Add Custom Sub-Task:
              </span>
              <select
                aria-label="Custom task section"
                value={customBlock}
                onChange={(e) => setCustomBlock(e.target.value as TaskBlock)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="JS_TS">{sectionConfig[0].title}</option>
                <option value="JAVA">{sectionConfig[1].title}</option>
                <option value="DSA">DSA</option>
                <option value="CORE_CS">Core CS & Comm</option>
              </select>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g., Extra debugging drill or college exam revision"
                className="min-w-[200px] flex-1 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN (4 cols, Sticky): Focus & Accountability Dock */}
          <div className="space-y-4 lg:sticky lg:top-16 lg:col-span-4">
            {/* Card 1: No-AI Struggle Timer */}
            <div className="rounded-lg border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
              <NoAiTimer
                durationMins={timerDurationMins}
                onChangeDurationMins={onChangeTimerDuration}
                noAiVerified={activeProgress.noAiVerified}
                onToggleVerified={(verified) =>
                  onUpdateDayProgress(activeDay.dayNumber, {
                    noAiVerified: verified,
                  })
                }
              />
            </div>

            {/* Card 2: Daily Accountability & Proof */}
            <div
              className={`space-y-3.5 rounded-lg border bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:bg-slate-900 ${
                highlightedSection === 'PROOF'
                  ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                  : 'border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <h3 className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                Daily Accountability & Proof
              </h3>

              <div className="space-y-2">
                {sectionItemsMap.PROOF.map((proofItem) => {
                  const checked = isResolvedItemChecked(
                    proofItem,
                    activeProgress,
                    syllabusProgress,
                  )
                  return (
                    <button
                      key={proofItem.key}
                      type="button"
                      disabled={activeDayLocked}
                      onClick={() => handleToggleItem(proofItem)}
                      aria-pressed={checked}
                      className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left transition-all duration-150 active:scale-[0.99] disabled:cursor-not-allowed ${
                        checked
                          ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                          : 'border-slate-200/80 bg-slate-50/60 hover:border-emerald-200 hover:bg-emerald-50/30 dark:border-slate-800 dark:bg-slate-950/50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-150 ${
                          checked
                            ? 'scale-105 border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      <span
                        className={`text-xs leading-relaxed ${
                          checked
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'font-medium text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {proofItem.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  onUpdateDayProgress(activeDay.dayNumber, {
                    commWalkthroughDone: !activeProgress.commWalkthroughDone,
                  })
                }
                aria-pressed={activeProgress.commWalkthroughDone}
                className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-all duration-150 active:scale-[0.99] ${
                  activeProgress.commWalkthroughDone
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>10-Min English Walkthrough</span>
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                    activeProgress.commWalkthroughDone
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                      : 'bg-slate-200/70 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {activeProgress.commWalkthroughDone ? 'Done' : 'Pending'}
                </span>
              </button>

              <div className="rounded-md border border-slate-200/80 bg-slate-50/60 p-2.5 dark:border-slate-800 dark:bg-slate-950/50">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Study Hours Logged
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Decrease study hours"
                      onClick={() =>
                        onUpdateDayProgress(activeDay.dayNumber, {
                          hoursLogged: Math.max(
                            0,
                            activeProgress.hoursLogged - 0.5,
                          ),
                        })
                      }
                      className="rounded border border-slate-200 bg-white p-1 text-slate-600 hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span
                      className={`min-w-[3.5rem] rounded border px-2 py-0.5 text-center text-xs font-semibold ${
                        activeProgress.hoursLogged >= 3
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {activeProgress.hoursLogged}h
                    </span>
                    <button
                      type="button"
                      aria-label="Increase study hours"
                      onClick={() =>
                        onUpdateDayProgress(activeDay.dayNumber, {
                          hoursLogged: Math.min(
                            6,
                            activeProgress.hoursLogged + 0.5,
                          ),
                        })
                      }
                      className="rounded border border-slate-200 bg-white p-1 text-slate-600 hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200/80 pt-3 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <Code2 className="h-3.5 w-3.5 text-slate-500" />
                    <span>
                      {activeDay.dateLabel} DSA Log ({dayDsaProblems.length})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setDsaModalOpen(true)}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Log DSA Problem</span>
                  </button>
                </div>

                {dayDsaProblems.length > 0 && (
                  <ul className="mt-2.5 space-y-1.5">
                    {dayDsaProblems.map((prob) => (
                      <li
                        key={prob.id}
                        className="flex items-start justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 dark:text-slate-100">
                            {prob.problemName}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                            <span>{prob.pattern}</span>
                            <span>·</span>
                            <span>{prob.difficulty}</span>
                            <span>·</span>
                            <span>{prob.timeTakenMins}m</span>
                            {!prob.solvedCold && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                                <AlertCircle className="h-2.5 w-2.5" />
                                Revision Needed
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteDsaProblem(prob.id)}
                          aria-label="Delete logged problem"
                          className="shrink-0 rounded p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Card 3: Commit & Notes */}
            <div className="space-y-3 rounded-lg border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                Commit & Notes
              </h3>

              <div>
                <label
                  htmlFor="github-commit-url"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  GitHub Commit / PR URL
                </label>
                <div className="mt-1 flex items-center gap-1.5">
                  <input
                    id="github-commit-url"
                    type="url"
                    value={activeProgress.githubCommitUrl}
                    onChange={(e) =>
                      onUpdateDayProgress(activeDay.dayNumber, {
                        githubCommitUrl: e.target.value,
                      })
                    }
                    placeholder="https://github.com/..."
                    className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  {hasValidCommitUrl && (
                    <a
                      href={normalizedCommitUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open GitHub commit URL"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="daily-notes"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Quick Notes / Bugs Debugged
                </label>
                <textarea
                  id="daily-notes"
                  rows={3}
                  value={activeProgress.notes}
                  onChange={(e) =>
                    onUpdateDayProgress(activeDay.dayNumber, {
                      notes: e.target.value,
                    })
                  }
                  placeholder="Log takeaways, bugs isolated, or concepts to revisit..."
                  className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Week Day-List Overview (Sequential Lock Aware) */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Month {selectedMonth} · Week {activeWeekMeta.weekNumber} Overview (
            {filteredWeekDays.length} shown)
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {strictSequentialMode
              ? 'Sequential Mode ON — complete each day to unlock the next'
              : 'Free Navigation Mode'}
          </span>
        </div>

        {filteredWeekDays.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
            No days match the &ldquo;{filter}&rdquo; filter in Week{' '}
            {activeWeekMeta.weekNumber}.
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredWeekDays.map((day) => {
              const prog = getDayProgress(day.dayNumber)
              const stats = getDayCompletionStats(day, prog, syllabusProgress)
              const locked = isDayLocked(day.dayNumber)
              const isSelected = day.dayNumber === activeDay.dayNumber
              const hasCommit = prog.githubCommitUrl.trim().length > 0

              const jsPreview = getSectionItems(day, prog, 'JS_TS')
                .map((i) => i.title)
                .join(', ')
              const dsaPreview = getSectionItems(day, prog, 'DSA')
                .map((i) => i.title)
                .join(', ')

              return (
                <button
                  key={day.dayNumber}
                  type="button"
                  onClick={() => handleSelectDay(day.dayNumber)}
                  className={`flex w-full flex-wrap items-center justify-between gap-3 px-5 py-3 text-left transition-colors ${
                    locked
                      ? 'bg-slate-50/80 opacity-65 hover:bg-slate-100/70 dark:bg-slate-950/40 dark:hover:bg-slate-900/60'
                      : isSelected
                        ? 'bg-emerald-50/40 dark:bg-slate-800/70'
                        : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded text-xs font-semibold ${
                        locked
                          ? 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                          : stats.isComplete
                            ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                            : isSelected
                              ? 'bg-emerald-600 text-white'
                              : day.isBufferDay
                                ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {locked ? (
                        <Lock className="h-3.5 w-3.5" />
                      ) : stats.isComplete ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        day.dayNumber
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                          {day.dateLabel}
                        </span>
                        {day.isBufferDay && (
                          <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                            Buffer Day
                          </span>
                        )}
                        {day.dayNumber === currentActiveDay.dayNumber && (
                          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {jsPreview || day.dailyProof}
                        {dsaPreview ? ` · DSA: ${dsaPreview}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span
                      title="Topics completed"
                      className={`rounded border px-2 py-0.5 font-medium ${
                        stats.isComplete
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {stats.completed}/{stats.total}
                    </span>

                    <span
                      title="Hours logged"
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-medium ${
                        prog.hoursLogged >= 3
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {prog.hoursLogged}h
                    </span>

                    <span
                      title={
                        prog.noAiVerified
                          ? 'No-AI Struggle Verified'
                          : 'No-AI not verified'
                      }
                      className={`rounded border p-1 ${
                        prog.noAiVerified
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-600'
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                    </span>

                    <span
                      title={hasCommit ? 'GitHub commit linked' : 'No commit URL'}
                      className={`rounded border p-1 ${
                        hasCommit
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-600'
                      }`}
                    >
                      <GitCommit className="h-3.5 w-3.5" />
                    </span>

                    <span
                      title={
                        prog.commWalkthroughDone
                          ? '10-Min English Walkthrough Done'
                          : 'English Walkthrough pending'
                      }
                      className={`rounded border p-1 ${
                        prog.commWalkthroughDone
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-600'
                      }`}
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </section>

      <DsaLoggerModal
        dayNumber={activeDay.dayNumber}
        isOpen={dsaModalOpen}
        onClose={() => setDsaModalOpen(false)}
        onSave={onAddDsaProblem}
      />
    </div>
  )
}

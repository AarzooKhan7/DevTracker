import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  MapPin,
  Plus,
  Rocket,
  Trash2,
} from 'lucide-react'
import type { DayProgress } from '#/types/tracker'
import type { SyllabusProgressMap } from '#/hooks/useSyllabusStore'
import type { RoadmapCustomCategory } from '#/hooks/useRoadmapCustomStore'
import { useRoadmapCustomStore } from '#/hooks/useRoadmapCustomStore'
import { STACK_SYLLABI } from '#/data/syllabusData'
import { ROADMAP_MONTHS } from '#/data/roadmapTimelineData'
import { ALL_ROADMAP_DAYS } from '#/data/roadmapData'
import type { SequentialLockState } from '#/utils/dayProgressHelpers'
import { getDayCompletionStats } from '#/utils/dayProgressHelpers'

type TimelineFilter = 'all' | 'current' | 'completed' | 'upcoming'

const CUSTOM_CATEGORIES: RoadmapCustomCategory[] = [
  'JS/TS',
  'React/Next',
  'Node/DB',
  'Cloud/AI',
  'Java/DSA',
  'Project',
  'Extra',
]

interface RoadmapViewProps {
  getDayProgress: (dayNumber: number) => DayProgress
  syllabusProgress: SyllabusProgressMap
  onToggleSyllabusTopic: (stackId: string, topicId: string) => void
  lockState: SequentialLockState
  onResumeDay: (dayNumber: number) => void
}

export function RoadmapView({
  getDayProgress,
  syllabusProgress,
  onToggleSyllabusTopic,
  lockState,
  onResumeDay,
}: RoadmapViewProps) {
  const { customByMonth, addCustomTopic, toggleCustomTopic, deleteCustomTopic } =
    useRoadmapCustomStore()

  const { currentActiveDay } = lockState

  // Compute per-month stats from STACK_SYLLABI + customByMonth + Daily Tracker blocking tasks
  const monthComputation = useMemo(() => {
    const perMonth = ROADMAP_MONTHS.map((spec) => {
      const slices = spec.stackSlices.map((slice) => {
        const stack = STACK_SYLLABI[slice.stackId]
        const topics = stack.topics.slice(slice.startIndex - 1, slice.endIndex)
        const completedSet = new Set(syllabusProgress[slice.stackId] ?? [])
        const done = topics.filter((t) => completedSet.has(t.id)).length
        return {
          ...slice,
          topics,
          done,
          total: topics.length,
        }
      })

      const customTopics = customByMonth[spec.monthNumber] ?? []
      const syncedTotal = slices.reduce((sum, s) => sum + s.total, 0)
      const syncedDone = slices.reduce((sum, s) => sum + s.done, 0)
      const customTotal = customTopics.length
      const customDone = customTopics.filter((t) => t.completed).length

      const total = syncedTotal + customTotal
      const done = syncedDone + customDone
      const pct = total > 0 ? Math.round((done / total) * 100) : 0

      // Count pending tasks in this month on study days <= currentActiveDay
      const monthStudyDays = ALL_ROADMAP_DAYS.filter(
        (d) =>
          d.monthNumber === spec.monthNumber &&
          !d.isBufferDay &&
          d.dayNumber <= currentActiveDay.dayNumber,
      )
      let blockingTasks = 0
      for (const day of monthStudyDays) {
        const s = getDayCompletionStats(
          day,
          getDayProgress(day.dayNumber),
          syllabusProgress,
        )
        blockingTasks += Math.max(0, s.total - s.completed)
      }
      if (spec.monthNumber <= currentActiveDay.monthNumber) {
        blockingTasks += customTotal - customDone
      }

      return {
        spec,
        slices,
        customTopics,
        total,
        done,
        pct,
        blockingTasks,
      }
    })

    // Strict sequential active month: first month with incomplete items or containing currentActiveDay
    const firstIncompleteMonth = perMonth.find(
      (m) => m.done < m.total || m.spec.monthNumber === currentActiveDay.monthNumber,
    )
    const activeMonthNumber =
      firstIncompleteMonth?.spec.monthNumber ?? ROADMAP_MONTHS.length

    const overallTotal = perMonth.reduce((sum, m) => sum + m.total, 0)
    const overallDone = perMonth.reduce((sum, m) => sum + m.done, 0)
    const overallPct =
      overallTotal > 0 ? Math.round((overallDone / overallTotal) * 100) : 0

    // Sequential bar fill across 5 segments (M1..M6)
    const completedMonthsBeforeActive = activeMonthNumber - 1
    const activeMonthObj =
      perMonth.find((m) => m.spec.monthNumber === activeMonthNumber) ??
      perMonth[0]
    const activeFraction =
      activeMonthObj.total > 0 ? activeMonthObj.done / activeMonthObj.total : 0
    const sequentialBarPct = Math.min(
      100,
      Math.round(((completedMonthsBeforeActive + activeFraction) / 5) * 100),
    )

    return {
      perMonth,
      activeMonthNumber,
      activeMonthObj,
      overallTotal,
      overallDone,
      overallPct,
      sequentialBarPct,
    }
  }, [
    customByMonth,
    currentActiveDay.dayNumber,
    currentActiveDay.monthNumber,
    getDayProgress,
    syllabusProgress,
  ])

  const [filter, setFilter] = useState<TimelineFilter>('all')
  const [expandedMonths, setExpandedMonths] = useState<Record<number, boolean>>(
    () => ({
      [monthComputation.activeMonthNumber]: true,
    }),
  )
  const [customTitleByMonth, setCustomTitleByMonth] = useState<
    Record<number, string>
  >({})
  const [customCatByMonth, setCustomCatByMonth] = useState<
    Record<number, RoadmapCustomCategory>
  >({})

  const activeDayStats = getDayCompletionStats(
    currentActiveDay,
    getDayProgress(currentActiveDay.dayNumber),
    syllabusProgress,
  )
  const activeDayMissing = Math.max(
    0,
    activeDayStats.total - activeDayStats.completed,
  )

  const getMonthStatus = (monthNum: number, done: number, total: number) => {
    if (monthNum < monthComputation.activeMonthNumber && done === total) {
      return 'completed' as const
    }
    if (monthNum === monthComputation.activeMonthNumber) {
      return 'current' as const
    }
    return 'upcoming' as const
  }

  const visibleMonths = monthComputation.perMonth.filter((m) => {
    const status = getMonthStatus(m.spec.monthNumber, m.done, m.total)
    if (filter === 'current') return status === 'current' || m.blockingTasks > 0
    if (filter === 'completed') return status === 'completed'
    if (filter === 'upcoming') return status === 'upcoming'
    return true
  })

  const areAllExpanded =
    visibleMonths.length > 0 &&
    visibleMonths.every((m) => Boolean(expandedMonths[m.spec.monthNumber]))

  const handleToggleExpandAll = () => {
    if (areAllExpanded) {
      setExpandedMonths({})
    } else {
      const next: Record<number, boolean> = {}
      for (const m of visibleMonths) next[m.spec.monthNumber] = true
      setExpandedMonths(next)
    }
  }

  const handleCustomSubmit = (e: React.FormEvent, monthNumber: number) => {
    e.preventDefault()
    const title = (customTitleByMonth[monthNumber] ?? '').trim()
    if (!title) return
    const cat = customCatByMonth[monthNumber] ?? 'Extra'
    addCustomTopic(monthNumber, title, cat)
    setCustomTitleByMonth((prev) => ({ ...prev, [monthNumber]: '' }))
  }

  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* Page Header */}
      <div className="border-b border-slate-200/80 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          6-Month Startup Tech Stack Plan · Jan 2027 – Jun 2027
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Roadmap
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Strict sequential progression synced live with your Syllabus, Daily Tracker, and custom milestones.
        </p>
      </div>

      {/* 1. "YOU ARE HERE" SEQUENTIAL PROGRESS TRACKER (TOP HERO CARD) */}
      <section className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              You Are Here — 6-Month Sequential Tracker
            </h2>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            Paused at Day {currentActiveDay.dayNumber} ·{' '}
            {currentActiveDay.dateLabel} — {activeDayMissing}{' '}
            {activeDayMissing === 1 ? 'task' : 'tasks'} left
          </span>
        </div>

        {/* Visual Horizontal 6-Month Milestone Bar */}
        <div className="relative mt-7 mb-4 px-2">
          {/* Background Track */}
          <div className="absolute top-4 right-6 left-6 h-1 rounded-full bg-slate-200 dark:bg-slate-800" />
          {/* Active Emerald-to-Teal Progress Line */}
          <div
            className="absolute top-4 left-6 h-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 ease-out"
            style={{
              width: `calc(${monthComputation.sequentialBarPct}% - 3rem)`,
              minWidth: '0px',
            }}
          />

          <div className="relative grid grid-cols-6 gap-1">
            {monthComputation.perMonth.map((m) => {
              const status = getMonthStatus(m.spec.monthNumber, m.done, m.total)
              return (
                <button
                  key={m.spec.monthNumber}
                  type="button"
                  onClick={() =>
                    setExpandedMonths((prev) => ({
                      ...prev,
                      [m.spec.monthNumber]: true,
                    }))
                  }
                  className="group flex flex-col items-center text-center focus:outline-none"
                >
                  <div
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all duration-200 ${
                      status === 'completed'
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                        : status === 'current'
                          ? 'animate-pulse border-emerald-600 bg-emerald-500/15 text-emerald-700 ring-4 ring-emerald-500/15 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border-slate-300 bg-white text-slate-500 group-hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {status === 'completed' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      `M${m.spec.monthNumber}`
                    )}
                  </div>
                  <span
                    className={`mt-2 text-[11px] font-semibold sm:text-xs ${
                      status === 'current'
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : status === 'completed'
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {m.spec.nodeLabel}
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500">
                    {m.pct}%
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 3-Column Summary Strip */}
        <div className="mt-5 grid gap-3 border-t border-slate-200/80 pt-4 md:grid-cols-3 dark:border-slate-800">
          {/* 1. Currently Learning */}
          <div className="flex flex-col justify-between rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Currently Learning
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                {monthComputation.activeMonthObj.spec.badge}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Day {currentActiveDay.dayNumber} · {currentActiveDay.dateLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onResumeDay(currentActiveDay.dayNumber)}
              className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
            >
              <span>Resume Here</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* 2. Overall 6-Month Progress */}
          <div className="flex flex-col justify-between rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Overall 6-Month Progress
              </p>
              <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
                {monthComputation.overallDone} / {monthComputation.overallTotal}{' '}
                <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  ({monthComputation.overallPct}%)
                </span>
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Synced syllabus + custom roadmap topics
              </p>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 ease-out"
                style={{ width: `${monthComputation.overallPct}%` }}
              />
            </div>
          </div>

          {/* 3. Up Next */}
          <div className="flex flex-col justify-between rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Up Next
              </p>
              <p className="mt-1 text-xs leading-relaxed font-medium text-slate-800 sm:text-sm dark:text-slate-200">
                {monthComputation.activeMonthObj.spec.upNextModule}
              </p>
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              Auto-unlocks sequentially as earlier days complete
            </p>
          </div>
        </div>
      </section>

      {/* 3. Compact Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
          {(
            [
              { id: 'all', label: 'All Months' },
              { id: 'current', label: 'Current & Pending' },
              { id: 'completed', label: 'Completed' },
              { id: 'upcoming', label: 'Upcoming' },
            ] as const
          ).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setFilter(pill.id)}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                filter === pill.id
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleToggleExpandAll}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {areAllExpanded ? (
            <>
              <ChevronsDownUp className="h-3.5 w-3.5" />
              <span>Collapse All</span>
            </>
          ) : (
            <>
              <ChevronsUpDown className="h-3.5 w-3.5" />
              <span>Expand All</span>
            </>
          )}
        </button>
      </div>

      {/* 2. DETAILED 6-MONTH VERTICAL ROADMAP TIMELINE */}
      {visibleMonths.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No months match the selected filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleMonths.map((monthObj) => {
            const { spec, slices, customTopics, total, done, pct, blockingTasks } =
              monthObj
            const status = getMonthStatus(spec.monthNumber, done, total)
            const isExpanded = Boolean(expandedMonths[spec.monthNumber])

            return (
              <section
                key={spec.monthNumber}
                className={`overflow-hidden rounded-lg border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 ${
                  status === 'current'
                    ? 'border-emerald-300 ring-1 ring-emerald-500/20 dark:border-emerald-700'
                    : status === 'completed'
                      ? 'border-emerald-200/90 dark:border-emerald-800/80'
                      : 'border-slate-200/80 hover:border-emerald-200/80 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                {/* Month Card Header */}
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMonths((prev) => ({
                      ...prev,
                      [spec.monthNumber]: !prev[spec.monthNumber],
                    }))
                  }
                  aria-expanded={isExpanded}
                  className="flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span className="rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {spec.badge}
                      </span>

                      {status === 'completed' && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <Check className="h-3 w-3" />
                          Completed
                        </span>
                      )}
                      {status === 'current' && (
                        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                          In Progress — You Are Here
                        </span>
                      )}
                      {status === 'upcoming' && (
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                          Upcoming
                        </span>
                      )}

                      {blockingTasks > 0 && status === 'current' && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                          <AlertTriangle className="h-3 w-3" />
                          {blockingTasks} pending{' '}
                          {blockingTasks === 1 ? 'task' : 'tasks'} blocking
                          progression
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {done} / {total} topics ({pct}%)
                      </span>
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 sm:w-32 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out ${
                            status === 'completed'
                              ? 'bg-emerald-500'
                              : 'bg-emerald-600 dark:bg-emerald-400'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pl-6">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {spec.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {spec.goal}
                    </p>
                  </div>
                </button>

                {/* Expanded Month Body (3 Clear Sections) */}
                {isExpanded && (
                  <div className="animate-fade-slide-in space-y-5 border-t border-slate-200/80 bg-slate-50/40 p-5 dark:border-slate-800 dark:bg-slate-950/30">
                    {/* Section 1: What You Are Learning (Synced Topics & Modules) */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                          1. What You Are Learning (Synced with Syllabus & Daily Tracker)
                        </h4>
                        {spec.projectHighlight && (
                          <span className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <Rocket className="h-3 w-3" />
                            {spec.projectHighlight}
                          </span>
                        )}
                      </div>

                      <div className="space-y-4">
                        {slices.map((slice) => {
                          const completedSet = new Set(
                            syllabusProgress[slice.stackId] ?? [],
                          )
                          return (
                            <div
                              key={`${spec.monthNumber}-${slice.stackId}-${slice.startIndex}`}
                              className="rounded-lg border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                            >
                              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                                  {slice.label}
                                </span>
                                <span
                                  className={`text-xs font-semibold ${
                                    slice.done === slice.total
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-slate-500 dark:text-slate-400'
                                  }`}
                                >
                                  {slice.done} / {slice.total}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                                {slice.topics.map((topic) => {
                                  const checked = completedSet.has(topic.id)
                                  return (
                                    <button
                                      key={topic.id}
                                      type="button"
                                      onClick={() =>
                                        onToggleSyllabusTopic(
                                          slice.stackId,
                                          topic.id,
                                        )
                                      }
                                      aria-pressed={checked}
                                      className={`flex items-start gap-2 rounded-md border px-2.5 py-2 text-left transition-all duration-150 active:scale-[0.99] ${
                                        checked
                                          ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/80 dark:bg-emerald-950/30'
                                          : 'border-slate-200/80 bg-slate-50/50 hover:border-emerald-200 hover:bg-emerald-50/30 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-emerald-800'
                                      }`}
                                    >
                                      <span
                                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-150 ${
                                          checked
                                            ? 'scale-105 border-emerald-600 bg-emerald-600 text-white'
                                            : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                                        }`}
                                      >
                                        {checked && (
                                          <Check className="h-3 w-3" />
                                        )}
                                      </span>
                                      <span
                                        className={`text-xs leading-snug ${
                                          checked
                                            ? 'text-slate-500 line-through dark:text-slate-400'
                                            : 'text-slate-700 dark:text-slate-200'
                                        }`}
                                      >
                                        {topic.title}
                                      </span>
                                    </button>
                                  )
                                })}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Section 2: Custom Topics (+ Add Topic in Every Month) */}
                    <div className="rounded-lg border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                      <h4 className="text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300">
                        2. Custom Topics ({customTopics.length})
                      </h4>

                      <form
                        onSubmit={(e) =>
                          handleCustomSubmit(e, spec.monthNumber)
                        }
                        className="mt-2.5 flex flex-wrap items-center gap-2"
                      >
                        <input
                          type="text"
                          value={customTitleByMonth[spec.monthNumber] ?? ''}
                          onChange={(e) =>
                            setCustomTitleByMonth((prev) => ({
                              ...prev,
                              [spec.monthNumber]: e.target.value,
                            }))
                          }
                          placeholder='e.g., "Practice 5 Express webhook bugs"'
                          className="min-w-[220px] flex-1 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        <select
                          aria-label="Custom topic category"
                          value={customCatByMonth[spec.monthNumber] ?? 'Extra'}
                          onChange={(e) =>
                            setCustomCatByMonth((prev) => ({
                              ...prev,
                              [spec.monthNumber]: e.target
                                .value as RoadmapCustomCategory,
                            }))
                          }
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                        >
                          {CUSTOM_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Topic</span>
                        </button>
                      </form>

                      {customTopics.length > 0 && (
                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {customTopics.map((ct) => (
                            <div
                              key={ct.id}
                              className={`flex items-start justify-between gap-2 rounded-md border px-3 py-2 transition-all duration-150 ${
                                ct.completed
                                  ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/80 dark:bg-emerald-950/30'
                                  : 'border-slate-200/80 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/50'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  toggleCustomTopic(spec.monthNumber, ct.id)
                                }
                                aria-pressed={ct.completed}
                                className="flex flex-1 items-start gap-2 text-left"
                              >
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-150 ${
                                    ct.completed
                                      ? 'scale-105 border-emerald-600 bg-emerald-600 text-white'
                                      : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                                  }`}
                                >
                                  {ct.completed && (
                                    <Check className="h-3 w-3" />
                                  )}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <span
                                    className={`text-xs leading-snug ${
                                      ct.completed
                                        ? 'text-slate-500 line-through dark:text-slate-400'
                                        : 'text-slate-700 dark:text-slate-200'
                                    }`}
                                  >
                                    {ct.title}
                                  </span>
                                  <span className="ml-1.5 inline-block rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                                    {ct.category}
                                  </span>
                                </div>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  deleteCustomTopic(spec.monthNumber, ct.id)
                                }
                                aria-label="Delete custom topic"
                                className="mt-0.5 shrink-0 rounded p-0.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Section 3: What Comes Next (Handoff Strip) */}
                    <div className="rounded-md border border-slate-200 bg-slate-100/80 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-slate-100">
                        What Comes Next:{' '}
                      </strong>
                      {spec.handoffText}
                    </div>
                  </div>
                )}
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}

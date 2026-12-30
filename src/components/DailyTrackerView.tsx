import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Crosshair,
  ExternalLink,
  GitCommit,
  MessageSquare,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import type {
  ChecklistTaskTemplate,
  DayProgress,
  DayRoadmapItem,
  DsaProblemLog,
  TaskBlock,
} from '#/types/tracker'
import { MONTH_1_DAYS, WEEK_METADATA } from '#/data/roadmapData'
import { NoAiTimer } from '#/components/NoAiTimer'
import { DsaLoggerModal } from '#/components/DsaLoggerModal'

type DayFilter = 'all' | 'pending' | 'completed'

const HOUR_OPTIONS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6]

interface DailyTrackerViewProps {
  getDayProgress: (dayNumber: number) => DayProgress
  onToggleTask: (dayNumber: number, taskId: string) => void
  onUpdateDayProgress: (dayNumber: number, patch: Partial<DayProgress>) => void
  onAddCustomTask: (dayNumber: number, title: string, block: TaskBlock) => void
  onDeleteCustomTask: (dayNumber: number, taskId: string) => void
  dsaLog: DsaProblemLog[]
  onAddDsaProblem: (problem: Omit<DsaProblemLog, 'id'>) => void
  onDeleteDsaProblem: (id: string) => void
}

function getAllTasksForDay(
  day: DayRoadmapItem,
  progress: DayProgress,
): { id: string; title: string; block: TaskBlock; isCustom?: boolean }[] {
  const base = day.tasks.map((t: ChecklistTaskTemplate) => ({
    id: t.id,
    title: t.title,
    block: t.block,
    isCustom: false,
  }))
  const custom = progress.customTasks.map((t) => ({
    id: t.id,
    title: t.title,
    block: t.block,
    isCustom: true,
  }))
  return [...base, ...custom]
}

function isDayComplete(day: DayRoadmapItem, progress: DayProgress): boolean {
  const allTasks = getAllTasksForDay(day, progress)
  if (allTasks.length === 0) return false
  return allTasks.every((t) => progress.completedTaskIds.includes(t.id))
}

function TaskCheckboxItem({
  title,
  checked,
  isCustom,
  onToggle,
  onDelete,
}: {
  title: string
  checked: boolean
  isCustom?: boolean
  onToggle: () => void
  onDelete?: () => void
}) {
  return (
    <div className="flex items-start justify-between gap-2 rounded-md border border-slate-200/80 bg-slate-50/70 px-3 py-2 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-slate-700">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={checked}
        className="flex flex-1 items-start gap-2.5 text-left"
      >
        <span
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
            checked
              ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
              : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
          }`}
        >
          {checked && <Check className="h-3 w-3" />}
        </span>
        <span
          className={`text-xs leading-relaxed sm:text-sm ${
            checked
              ? 'text-slate-400 line-through dark:text-slate-500'
              : 'text-slate-700 dark:text-slate-200'
          }`}
        >
          {title}
        </span>
      </button>
      {isCustom && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete custom task"
          className="mt-0.5 shrink-0 rounded p-1 text-slate-400 hover:bg-slate-200/60 hover:text-rose-600 dark:hover:bg-slate-800 dark:hover:text-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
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
}: DailyTrackerViewProps) {
  const firstIncompleteDay = useMemo(() => {
    const found = MONTH_1_DAYS.find(
      (day) => !isDayComplete(day, getDayProgress(day.dayNumber)),
    )
    return found ?? MONTH_1_DAYS[0]
  }, [getDayProgress])

  const [selectedWeek, setSelectedWeek] = useState<number>(
    firstIncompleteDay.weekNumber,
  )
  const [selectedDayNum, setSelectedDayNum] = useState<number>(
    firstIncompleteDay.dayNumber,
  )
  const [filter, setFilter] = useState<DayFilter>('all')
  const [dsaModalOpen, setDsaModalOpen] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customBlock, setCustomBlock] = useState<TaskBlock>('B')

  const activeWeekMeta =
    WEEK_METADATA.find((w) => w.weekNumber === selectedWeek) ?? WEEK_METADATA[0]

  const activeDay =
    MONTH_1_DAYS.find((d) => d.dayNumber === selectedDayNum) ?? MONTH_1_DAYS[0]
  const activeProgress = getDayProgress(activeDay.dayNumber)
  const activeAllTasks = getAllTasksForDay(activeDay, activeProgress)
  const activeCompletedCount = activeAllTasks.filter((t) =>
    activeProgress.completedTaskIds.includes(t.id),
  ).length

  const blockATasks = activeAllTasks.filter((t) => t.block === 'A')
  const blockBTasks = activeAllTasks.filter((t) => t.block === 'B')
  const blockCTasks = activeAllTasks.filter((t) => t.block === 'C')
  const proofTasks = activeAllTasks.filter((t) => t.block === 'PROOF')

  const dayDsaProblems = dsaLog.filter((p) => p.dayNumber === activeDay.dayNumber)

  const weekDays = MONTH_1_DAYS.filter((d) => d.weekNumber === selectedWeek)
  const filteredWeekDays = weekDays.filter((d) => {
    const complete = isDayComplete(d, getDayProgress(d.dayNumber))
    if (filter === 'pending') return !complete
    if (filter === 'completed') return complete
    return true
  })

  const handleSelectWeek = (weekNumber: number) => {
    setSelectedWeek(weekNumber)
    const firstDayInWeek = MONTH_1_DAYS.find((d) => d.weekNumber === weekNumber)
    if (firstDayInWeek) {
      setSelectedDayNum(firstDayInWeek.dayNumber)
    }
  }

  const handleJumpToCurrent = () => {
    setSelectedWeek(firstIncompleteDay.weekNumber)
    setSelectedDayNum(firstIncompleteDay.dayNumber)
    setFilter('all')
  }

  const handleAddCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customTitle.trim()) return
    onAddCustomTask(activeDay.dayNumber, customTitle, customBlock)
    setCustomTitle('')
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
            Month 1 Execution · Daily 4-Hour Operating Rhythm
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Daily Tracker
          </h1>
        </div>
        <button
          type="button"
          onClick={handleJumpToCurrent}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span>Jump to Current Day (Day {firstIncompleteDay.dayNumber})</span>
        </button>
      </div>

      {/* 1. Top Week Switcher & Filter Bar */}
      <div className="space-y-3">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {WEEK_METADATA.map((week) => {
            const daysInWeek = MONTH_1_DAYS.filter(
              (d) => d.weekNumber === week.weekNumber,
            )
            const doneDays = daysInWeek.filter((d) =>
              isDayComplete(d, getDayProgress(d.dayNumber)),
            ).length
            const pct = Math.round((doneDays / daysInWeek.length) * 100)
            const isSelected = selectedWeek === week.weekNumber

            return (
              <button
                key={week.weekNumber}
                type="button"
                onClick={() => handleSelectWeek(week.weekNumber)}
                className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-slate-900 bg-white ring-1 ring-slate-900 dark:border-slate-100 dark:bg-slate-900 dark:ring-slate-100'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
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
                  {week.title.replace(/^WEEK \d+:\s*/, '')}
                </p>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-slate-900 transition-all duration-300 dark:bg-slate-100"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Week Goal & Filter Pills */}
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

      {/* 2. "Today's Focus" Expanded Active Day Workspace */}
      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        {/* Active Day Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900">
              D{activeDay.dayNumber}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Today&apos;s Focus — Day {activeDay.dayNumber}
                </h2>
                {activeDay.dayNumber === firstIncompleteDay.dayNumber && (
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    Current
                  </span>
                )}
                {isDayComplete(activeDay, activeProgress) && (
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Day Complete
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Week {activeDay.weekNumber} · {activeCompletedCount}/
                {activeAllTasks.length} tasks completed
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-medium ${
                activeProgress.hoursLogged >= 4
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {activeProgress.hoursLogged}h / 4h
            </span>
          </div>
        </div>

        {/* 3-Block 4-Hour Split */}
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {/* Block A — Java + DSA (1h 15m) */}
          <div className="flex flex-col justify-between space-y-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                  Block A — Java + DSA
                </span>
                <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  1h 15m
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeDay.javaDsaTopics}
              </p>

              <div className="space-y-2">
                {blockATasks.map((task) => (
                  <TaskCheckboxItem
                    key={task.id}
                    title={task.title}
                    checked={activeProgress.completedTaskIds.includes(task.id)}
                    isCustom={task.isCustom}
                    onToggle={() => onToggleTask(activeDay.dayNumber, task.id)}
                    onDelete={
                      task.isCustom
                        ? () => onDeleteCustomTask(activeDay.dayNumber, task.id)
                        : undefined
                    }
                  />
                ))}
              </div>

              {/* 20-Min No-AI Timer */}
              <NoAiTimer
                noAiVerified={activeProgress.noAiVerified}
                onToggleVerified={(verified) =>
                  onUpdateDayProgress(activeDay.dayNumber, {
                    noAiVerified: verified,
                  })
                }
              />
            </div>

            {/* Inline DSA Problem Logger */}
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <Code2 className="h-3.5 w-3.5 text-slate-500" />
                  <span>Day {activeDay.dayNumber} DSA Log ({dayDsaProblems.length})</span>
                </span>
                <button
                  type="button"
                  onClick={() => setDsaModalOpen(true)}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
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

          {/* Block B — Main Full-Stack Track (2h 15m) */}
          <div className="flex flex-col justify-between space-y-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                  Block B — Main Full-Stack Track
                </span>
                <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  2h 15m
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeDay.mainStackTopics}
              </p>

              <div className="space-y-2">
                {blockBTasks.map((task) => (
                  <TaskCheckboxItem
                    key={task.id}
                    title={task.title}
                    checked={activeProgress.completedTaskIds.includes(task.id)}
                    isCustom={task.isCustom}
                    onToggle={() => onToggleTask(activeDay.dayNumber, task.id)}
                    onDelete={
                      task.isCustom
                        ? () => onDeleteCustomTask(activeDay.dayNumber, task.id)
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>

            {/* Custom Task Adder */}
            <form
              onSubmit={handleAddCustomSubmit}
              className="border-t border-slate-200 pt-3 dark:border-slate-800"
            >
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Add Custom Sub-Task
              </p>
              <div className="mt-1.5 flex gap-1.5">
                <select
                  aria-label="Custom task block"
                  value={customBlock}
                  onChange={(e) => setCustomBlock(e.target.value as TaskBlock)}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs text-slate-700 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <option value="A">Block A</option>
                  <option value="B">Block B</option>
                  <option value="C">Block C</option>
                  <option value="PROOF">Proof</option>
                </select>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g., College exam revision / extra debug"
                  className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <button
                  type="submit"
                  aria-label="Add custom task"
                  className="inline-flex shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Block C — Core CS + Communication (30m) */}
          <div className="flex flex-col justify-between space-y-4 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                  Block C — Core CS + Comm
                </span>
                <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  30m
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {activeDay.coreCsAndComm}
              </p>

              <div className="space-y-2">
                {blockCTasks.map((task) => (
                  <TaskCheckboxItem
                    key={task.id}
                    title={task.title}
                    checked={activeProgress.completedTaskIds.includes(task.id)}
                    isCustom={task.isCustom}
                    onToggle={() => onToggleTask(activeDay.dayNumber, task.id)}
                    onDelete={
                      task.isCustom
                        ? () => onDeleteCustomTask(activeDay.dayNumber, task.id)
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>

            {/* Dedicated 10-Min English Walkthrough Checkbox */}
            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={() =>
                  onUpdateDayProgress(activeDay.dayNumber, {
                    commWalkthroughDone: !activeProgress.commWalkthroughDone,
                  })
                }
                aria-pressed={activeProgress.commWalkthroughDone}
                className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                  activeProgress.commWalkthroughDone
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>10-Min English Walkthrough Done</span>
                </span>
                <span>
                  {activeProgress.commWalkthroughDone ? 'Done' : 'Pending'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Daily Proof & Accountability Strip */}
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Daily Proof Task + Hours */}
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
                  Daily Proof & Verification
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {activeDay.dailyProof}
                </p>
              </div>
              <div className="space-y-2">
                {proofTasks.map((task) => (
                  <TaskCheckboxItem
                    key={task.id}
                    title={task.title}
                    checked={activeProgress.completedTaskIds.includes(task.id)}
                    isCustom={task.isCustom}
                    onToggle={() => onToggleTask(activeDay.dayNumber, task.id)}
                    onDelete={
                      task.isCustom
                        ? () => onDeleteCustomTask(activeDay.dayNumber, task.id)
                        : undefined
                    }
                  />
                ))}
              </div>

              {/* Study Hours Quick Selector */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Study Hours Logged (Target: 4h)
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      activeProgress.hoursLogged >= 4
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {activeProgress.hoursLogged} hrs
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {HOUR_OPTIONS.map((hrs) => {
                    const selected = activeProgress.hoursLogged === hrs
                    const hitsTarget = hrs >= 4
                    return (
                      <button
                        key={hrs}
                        type="button"
                        onClick={() =>
                          onUpdateDayProgress(activeDay.dayNumber, {
                            hoursLogged: hrs,
                          })
                        }
                        className={`rounded border px-2 py-1 text-xs font-medium transition-colors ${
                          selected
                            ? hitsTarget
                              ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
                              : 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                            : hitsTarget
                              ? 'border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 dark:border-emerald-900 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-emerald-950/40'
                              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {hrs}h
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* GitHub Commit URL + Notes */}
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="github-commit-url"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  GitHub Commit / PR URL
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    id="github-commit-url"
                    type="url"
                    value={activeProgress.githubCommitUrl}
                    onChange={(e) =>
                      onUpdateDayProgress(activeDay.dayNumber, {
                        githubCommitUrl: e.target.value,
                      })
                    }
                    placeholder="https://github.com/username/repo/commit/..."
                    className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  {hasValidCommitUrl && (
                    <a
                      href={normalizedCommitUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open GitHub commit URL"
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open</span>
                    </a>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="daily-notes"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Quick Notes / Bugs Debugged (auto-saved)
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
                  placeholder="Log key takeaways, bugs isolated, or concepts to revisit..."
                  className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Week Day-List Overview */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Week {selectedWeek} Overview ({filteredWeekDays.length} shown)
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Click any day to inspect or update
          </span>
        </div>

        {filteredWeekDays.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
            No days match the &ldquo;{filter}&rdquo; filter in Week {selectedWeek}.
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredWeekDays.map((day) => {
              const prog = getDayProgress(day.dayNumber)
              const allTasks = getAllTasksForDay(day, prog)
              const doneTasks = allTasks.filter((t) =>
                prog.completedTaskIds.includes(t.id),
              ).length
              const complete = isDayComplete(day, prog)
              const isSelected = day.dayNumber === activeDay.dayNumber
              const hasCommit = prog.githubCommitUrl.trim().length > 0

              return (
                <button
                  key={day.dayNumber}
                  type="button"
                  onClick={() => setSelectedDayNum(day.dayNumber)}
                  className={`flex w-full flex-wrap items-center justify-between gap-3 px-5 py-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-slate-50 dark:bg-slate-800/70'
                      : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded text-xs font-semibold ${
                        complete
                          ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                          : isSelected
                            ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {day.dayNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-slate-900 sm:text-sm dark:text-slate-100">
                        {day.mainStackTopics}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        DSA: {day.javaDsaTopics}
                      </p>
                    </div>
                  </div>

                  {/* At-a-glance status badges */}
                  <div className="flex items-center gap-2 text-xs">
                    <span
                      title="Tasks completed"
                      className={`rounded border px-2 py-0.5 font-medium ${
                        complete
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {doneTasks}/{allTasks.length}
                    </span>

                    <span
                      title="Hours logged"
                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-medium ${
                        prog.hoursLogged >= 4
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {prog.hoursLogged}h
                    </span>

                    <span
                      title={prog.noAiVerified ? '20-Min No-AI Verified' : 'No-AI not verified'}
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

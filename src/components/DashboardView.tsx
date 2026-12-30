import { useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Printer,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react'
import type { DayProgress, DsaProblemLog, TrackerState } from '#/types/tracker'
import type { SyllabusProgressMap } from '#/hooks/useSyllabusStore'
import { MONTH_1_DAYS, WEEK_METADATA } from '#/data/roadmapData'
import { STACK_SYLLABI } from '#/data/syllabusData'
import { getDayCompletionStats } from '#/utils/dayProgressHelpers'

interface DashboardViewProps {
  state: TrackerState
  getDayProgress: (dayNumber: number) => DayProgress
  syllabusProgress: SyllabusProgressMap
  onUpdateDsaProblem: (id: string, patch: Partial<DsaProblemLog>) => void
  onToggleProject1: () => void
  onToggleProject2: () => void
  onExportJson: () => void
  onImportJson: (raw: string) => { ok: boolean; error?: string }
  onResetProgress: () => void
  strictSequentialMode: boolean
  onToggleStrictSequentialMode: () => void
}

export function DashboardView({
  state,
  getDayProgress,
  syllabusProgress,
  onUpdateDsaProblem,
  onToggleProject1,
  onToggleProject2,
  onExportJson,
  onImportJson,
  onResetProgress,
  strictSequentialMode,
  onToggleStrictSequentialMode,
}: DashboardViewProps) {
  const [reportWeek, setReportWeek] = useState<number>(1)
  const [copiedMarkdown, setCopiedMarkdown] = useState(false)
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false)
  const [backupMessage, setBackupMessage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const activeDomains = useMemo(
    () => [
      STACK_SYLLABI.javascript,
      STACK_SYLLABI.java,
      STACK_SYLLABI.dsa,
      STACK_SYLLABI.git,
      STACK_SYLLABI['core-cs'],
    ],
    [],
  )

  // 1. Top KPI calculations
  const kpis = useMemo(() => {
    let totalHours = 0
    let totalTasks = 0
    let completedTasks = 0
    let activeDaysCount = 0

    // Calculate current consecutive streak from the latest active day backwards
    const activeFlags: boolean[] = []
    for (const day of MONTH_1_DAYS) {
      const prog = getDayProgress(day.dayNumber)
      const stats = getDayCompletionStats(day, prog, syllabusProgress)
      totalHours += prog.hoursLogged
      totalTasks += stats.total
      completedTasks += stats.completed
      if (stats.isActive) activeDaysCount += 1
      activeFlags.push(stats.isActive)
    }

    let currentStreak = 0
    let lastActiveIdx = -1
    for (let i = activeFlags.length - 1; i >= 0; i--) {
      if (activeFlags[i]) {
        lastActiveIdx = i
        break
      }
    }
    if (lastActiveIdx !== -1) {
      for (let i = lastActiveIdx; i >= 0; i--) {
        if (activeFlags[i]) currentStreak += 1
        else break
      }
    }

    const monthPct =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
    const avgDailyHours =
      activeDaysCount > 0 ? (totalHours / activeDaysCount).toFixed(1) : '0.0'

    const dsaTotal = state.dsaLog.length
    const dsaColdCount = state.dsaLog.filter((p) => p.solvedCold).length
    const dsaColdPct =
      dsaTotal > 0 ? Math.round((dsaColdCount / dsaTotal) * 100) : 0
    const dsaRevisionCount = state.dsaLog.filter((p) => p.needsRevision).length

    const projectsLive = Number(state.project1Live) + Number(state.project2Live)

    return {
      currentStreak,
      totalHours,
      avgDailyHours,
      totalTasks,
      completedTasks,
      monthPct,
      dsaTotal,
      dsaColdPct,
      dsaRevisionCount,
      projectsLive,
    }
  }, [
    getDayProgress,
    syllabusProgress,
    state.dsaLog,
    state.project1Live,
    state.project2Live,
  ])

  // 2. Weekly Hours Data (3h/day × non-buffer study days)
  const weeklyHoursData = useMemo(() => {
    return WEEK_METADATA.map((week) => {
      const days = MONTH_1_DAYS.filter((d) => d.weekNumber === week.weekNumber)
      const hours = days.reduce(
        (sum, d) => sum + getDayProgress(d.dayNumber).hoursLogged,
        0,
      )
      const studyDaysCount = days.filter((d) => !d.isBufferDay).length
      const target = Math.max(3, studyDaysCount * 3)
      const pct = Math.min(100, Math.round((hours / target) * 100))
      return {
        weekNumber: week.weekNumber,
        hours,
        target,
        pct,
      }
    })
  }, [getDayProgress])

  // 3. Revision Queue
  const revisionQueue = useMemo(
    () => state.dsaLog.filter((p) => p.needsRevision),
    [state.dsaLog],
  )

  // 4. Auto-Generated Weekly Report Data
  const weeklyReport = useMemo(() => {
    const weekMeta =
      WEEK_METADATA.find((w) => w.weekNumber === reportWeek) ?? WEEK_METADATA[0]
    const weekDays = MONTH_1_DAYS.filter((d) => d.weekNumber === reportWeek)

    let hours = 0
    let tasksTotal = 0
    let tasksDone = 0
    let daysDone = 0
    let noAiCount = 0
    let commCount = 0
    const commits: { dayNumber: number; url: string }[] = []
    const notes: { dayNumber: number; note: string }[] = []

    for (const day of weekDays) {
      const prog = getDayProgress(day.dayNumber)
      const stats = getDayCompletionStats(day, prog, syllabusProgress)
      hours += prog.hoursLogged
      tasksTotal += stats.total
      tasksDone += stats.completed
      if (stats.isComplete) daysDone += 1
      if (prog.noAiVerified) noAiCount += 1
      if (prog.commWalkthroughDone) commCount += 1
      if (prog.githubCommitUrl.trim()) {
        commits.push({
          dayNumber: day.dayNumber,
          url: prog.githubCommitUrl.trim(),
        })
      }
      if (prog.notes.trim()) {
        notes.push({ dayNumber: day.dayNumber, note: prog.notes.trim() })
      }
    }

    const weekDsa = state.dsaLog.filter(
      (p) => p.dayNumber >= weekMeta.dayStart && p.dayNumber <= weekMeta.dayEnd,
    )
    const patternsMap = new Map<string, number>()
    for (const p of weekDsa) {
      patternsMap.set(p.pattern, (patternsMap.get(p.pattern) ?? 0) + 1)
    }
    const patterns = Array.from(patternsMap.entries())
    const weakProblems = weekDsa.filter((p) => p.needsRevision)

    const tasksPct =
      tasksTotal > 0 ? Math.round((tasksDone / tasksTotal) * 100) : 0
    const noAiPct = Math.round((noAiCount / weekDays.length) * 100)
    const studyDaysCount = weekDays.filter((d) => !d.isBufferDay).length
    const targetHours = Math.max(3, studyDaysCount * 3)

    return {
      weekMeta,
      hours,
      targetHours,
      tasksTotal,
      tasksDone,
      tasksPct,
      daysDone,
      totalDays: weekDays.length,
      noAiCount,
      noAiPct,
      commCount,
      weekDsa,
      patterns,
      weakProblems,
      commits,
      notes,
    }
  }, [reportWeek, getDayProgress, syllabusProgress, state.dsaLog])

  const buildMarkdownReport = () => {
    const r = weeklyReport
    const patternLines =
      r.patterns.length > 0
        ? r.patterns.map(([pat, count]) => `  - ${pat}: ${count}`).join('\n')
        : '  - None logged yet'
    const weakLines =
      r.weakProblems.length > 0
        ? r.weakProblems
            .map((p) => `  - ${p.problemName} (${p.pattern}, ${p.difficulty})`)
            .join('\n')
        : '  - None flagged'
    const commitLines =
      r.commits.length > 0
        ? r.commits.map((c) => `  - Day ${c.dayNumber}: ${c.url}`).join('\n')
        : '  - No commit URLs logged'
    const noteLines =
      r.notes.length > 0
        ? r.notes.map((n) => `  - Day ${n.dayNumber}: ${n.note}`).join('\n')
        : '  - No notes logged'

    return [
      `# DevTrack Weekly Report — Week ${r.weekMeta.weekNumber}`,
      `**${r.weekMeta.title}**`,
      `Goal: ${r.weekMeta.goal}`,
      '',
      `## Summary Metrics`,
      `- **Hours Logged:** ${r.hours}h / ${r.targetHours}h target`,
      `- **Days Completed:** ${r.daysDone} / ${r.totalDays}`,
      `- **Tasks Completed:** ${r.tasksDone} / ${r.tasksTotal} (${r.tasksPct}%)`,
      `- **20-Min No-AI Compliance:** ${r.noAiCount} / ${r.totalDays} days (${r.noAiPct}%)`,
      `- **10-Min English Walkthroughs:** ${r.commCount} / ${r.totalDays} days`,
      `- **DSA Problems Solved:** ${r.weekDsa.length}`,
      '',
      `## DSA Patterns Covered`,
      patternLines,
      '',
      `## Weak Problems to Re-Solve`,
      weakLines,
      '',
      `## GitHub Commits Shipped`,
      commitLines,
      '',
      `## Daily Notes & Bugs Debugged`,
      noteLines,
    ].join('\n')
  }

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(buildMarkdownReport())
      setCopiedMarkdown(true)
      window.setTimeout(() => setCopiedMarkdown(false), 2500)
    } catch {
      setBackupMessage('Could not copy to clipboard.')
      window.setTimeout(() => setBackupMessage(null), 2500)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = onImportJson(reader.result)
        setBackupMessage(
          res.ok ? 'Backup imported successfully.' : (res.error ?? 'Import failed.'),
        )
        window.setTimeout(() => setBackupMessage(null), 3500)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Analytics, Consistency & Weekly Reports
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            Dashboard & Reports
          </h1>
        </div>
        <span className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          Jan 2027 Target: 78h (3h/day × 26 study days + 5 Sundays)
        </span>
      </div>

      {/* 1. Top KPI Strip (5 minimalist stat cards) */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Streak */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Current Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {kpis.currentStreak} {kpis.currentStreak === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Consecutive active days
          </p>
        </div>

        {/* Total Hours */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Total Hours</span>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {kpis.totalHours}h{' '}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / 78h
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Avg {kpis.avgDailyHours}h / active day
          </p>
        </div>

        {/* Month 1 Completion */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Month 1 Completion</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {kpis.monthPct}%
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {kpis.completedTasks} / {kpis.totalTasks} tasks done
          </p>
        </div>

        {/* DSA Tracker */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>DSA Tracker</span>
            <Code2 className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {kpis.dsaTotal}{' '}
            <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
              / 150
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {kpis.dsaColdPct}% cold · {kpis.dsaRevisionCount} revision
          </p>
        </div>

        {/* Live Projects Shipped */}
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Live Projects</span>
            <Rocket className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {kpis.projectsLive} / 2
          </p>
          <div className="mt-2 flex gap-1.5">
            <button
              type="button"
              onClick={onToggleProject1}
              className={`rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                state.project1Live
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              P1 Core
            </button>
            <button
              type="button"
              onClick={onToggleProject2}
              className={`rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                state.project2Live
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              P2 Flagship
            </button>
          </div>
        </div>
      </section>

      {/* 2. 28-Day Consistency Heatmap & Weekly Hours Chart */}
      <section className="grid gap-4 lg:grid-cols-2">
        {/* 28-Day Consistency Heatmap */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Jan 2027 Consistency Heatmap
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Hover any cell to inspect completion & hours
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700" />
                0%
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-300 dark:bg-slate-600" />
                Partial
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-400 dark:bg-emerald-600" />
                100%
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-400" />
                100% + 3h
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {WEEK_METADATA.map((week) => {
              const days = MONTH_1_DAYS.filter(
                (d) => d.weekNumber === week.weekNumber,
              )
              return (
                <div key={week.weekNumber} className="flex items-center gap-3">
                  <span className="w-14 shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Week {week.weekNumber}
                  </span>
                  <div className="grid flex-1 grid-cols-7 gap-1.5">
                    {days.map((day) => {
                      const prog = getDayProgress(day.dayNumber)
                      const stats = getDayCompletionStats(
                        day,
                        prog,
                        syllabusProgress,
                      )
                      const hit3h = prog.hoursLogged >= 3

                      let cellClass =
                        'bg-slate-100 text-slate-500 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700'
                      if (stats.isComplete && hit3h) {
                        cellClass =
                          'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                      } else if (stats.isComplete) {
                        cellClass =
                          'bg-emerald-400 text-slate-950 dark:bg-emerald-600 dark:text-white'
                      } else if (stats.isActive) {
                        cellClass =
                          'bg-slate-300 text-slate-900 dark:bg-slate-600 dark:text-slate-100'
                      }

                      const tooltip = `${day.dateLabel}: ${stats.completed}/${stats.total} topics (${stats.pct}%) · ${prog.hoursLogged}h logged · No-AI: ${prog.noAiVerified ? 'Yes' : 'No'}`

                      return (
                        <div
                          key={day.dayNumber}
                          title={tooltip}
                          className={`group relative flex h-9 items-center justify-center rounded-md text-xs font-semibold transition-transform hover:scale-105 ${cellClass}`}
                        >
                          {day.dayNumber}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Weekly Hours Bar Chart */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Weekly Hours vs Target
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                3 hours/day (Mon–Sat) + Sunday Buffer
              </p>
            </div>
            <BarChart3 className="h-4 w-4 text-slate-400" />
          </div>

          <div className="mt-6 grid grid-cols-5 items-end gap-3 pt-2">
            {weeklyHoursData.map((w) => {
              const barHeight = Math.max(6, w.pct)
              const hitTarget = w.hours >= w.target
              return (
                <div
                  key={w.weekNumber}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {w.hours}h
                  </span>
                  <div className="relative flex h-36 w-full max-w-12 items-end overflow-hidden rounded-md border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
                    <div
                      className={`w-full rounded-sm transition-all duration-300 ${
                        hitTarget
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : 'bg-slate-800 dark:bg-slate-200'
                      }`}
                      style={{ height: `${barHeight}%` }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      W{w.weekNumber}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {w.pct}% of {w.target}h
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Domain Mastery Progress Bars & 4. DSA Revision Queue */}
      <section className="grid gap-4 lg:grid-cols-2">
        {/* Domain Mastery Progress Bars */}
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Domain Mastery (Active Month-1 Tracks)
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Synced with your checked topics in Syllabus & 6-Month Map
          </p>

          <div className="mt-4 space-y-3">
            {activeDomains.map((domain) => {
              const doneSet = new Set(syllabusProgress[domain.id] ?? [])
              const done = domain.topics.filter((t) => doneSet.has(t.id)).length
              const total = domain.topics.length
              const pct = total > 0 ? Math.round((done / total) * 100) : 0

              return (
                <div key={domain.id}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {domain.name}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {done}/{total} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* DSA Revision Queue Card */}
        <div className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                DSA Revision Queue ({revisionQueue.length})
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Problems solved with hints/AI—re-solve cold and mark cleared
              </p>
            </div>
            <ShieldCheck className="h-4 w-4 text-amber-500" />
          </div>

          {revisionQueue.length === 0 ? (
            <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-slate-200 p-6 text-center dark:border-slate-800">
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
              <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                Revision queue is clear!
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Any problem logged without &ldquo;Solved Cold&rdquo; in Daily Tracker appears here.
              </p>
            </div>
          ) : (
            <ul className="mt-4 space-y-2">
              {revisionQueue.map((prob) => (
                <li
                  key={prob.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {prob.problemName}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Day {prob.dayNumber} · {prob.pattern} · {prob.difficulty} ·{' '}
                      {prob.timeTakenMins}m
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDsaProblem(prob.id, {
                        needsRevision: false,
                        solvedCold: true,
                      })
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-emerald-600 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950"
                  >
                    <Check className="h-3 w-3" />
                    <span>Mark Revised Cold</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 5. Auto-Generated Weekly Report Card */}
      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Auto-Generated Weekly Report Card
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {weeklyReport.weekMeta.title}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
              {[1, 2, 3, 4, 5].map((wk) => (
                <button
                  key={wk}
                  type="button"
                  onClick={() => setReportWeek(wk)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    reportWeek === wk
                      ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  Week {wk}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {copiedMarkdown ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>
                {copiedMarkdown ? 'Copied Markdown!' : 'Copy Markdown Report'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Report Metrics Grid */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
              Hours vs {weeklyReport.targetHours}h Target
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {weeklyReport.hours}h / {weeklyReport.targetHours}h
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
              Days & Tasks Done
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {weeklyReport.daysDone}/{weeklyReport.totalDays} days ·{' '}
              {weeklyReport.tasksPct}%
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
              No-AI & English Habit
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {weeklyReport.noAiPct}% No-AI · {weeklyReport.commCount}/7 Comm
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
            <p className="text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
              DSA Problems Solved
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {weeklyReport.weekDsa.length} logged ({weeklyReport.weakProblems.length} weak)
            </p>
          </div>
        </div>

        {/* Report Details */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-md border border-slate-200 p-3.5 dark:border-slate-800">
            <h3 className="text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
              DSA Patterns & Weak Problems
            </h3>
            {weeklyReport.patterns.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No DSA problems logged in Week {reportWeek} yet.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {weeklyReport.patterns.map(([pat, count]) => (
                  <span
                    key={pat}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {pat}: {count}
                  </span>
                ))}
              </div>
            )}
            {weeklyReport.weakProblems.length > 0 && (
              <div className="pt-1">
                <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                  Flagged for re-solve:{' '}
                  {weeklyReport.weakProblems.map((p) => p.problemName).join(', ')}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2 rounded-md border border-slate-200 p-3.5 dark:border-slate-800">
            <h3 className="text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
              GitHub Commits & Notes Logged
            </h3>
            {weeklyReport.commits.length === 0 && weeklyReport.notes.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No commit URLs or notes logged in Week {reportWeek} yet.
              </p>
            ) : (
              <div className="space-y-1.5 text-xs">
                {weeklyReport.commits.map((c) => (
                  <div key={c.dayNumber} className="flex items-center gap-1.5">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Day {c.dayNumber}:
                    </span>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 truncate text-slate-600 underline hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                    >
                      <span className="truncate">{c.url}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                ))}
                {weeklyReport.notes.map((n) => (
                  <p
                    key={n.dayNumber}
                    className="text-slate-600 dark:text-slate-400"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Day {n.dayNumber} note:
                    </span>{' '}
                    {n.note}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Backup & Settings Footer Control */}
      <section className="rounded-lg border border-slate-200 bg-white p-4 print:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Backup & Settings
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              All progress is saved locally in your browser. Export regular JSON backups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {backupMessage && (
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                {backupMessage}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleStrictSequentialMode}
              aria-pressed={strictSequentialMode}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                strictSequentialMode
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <span>
                Strict Sequential Mode: {strictSequentialMode ? 'ON' : 'OFF'}
              </span>
            </button>
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON Backup</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Import JSON Backup</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Progress</span>
            </button>
          </div>
        </div>
      </section>

      {/* Reset Confirmation Dialog */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="reset-dialog-title"
                  className="text-sm font-semibold text-slate-900 dark:text-slate-100"
                >
                  Reset All Progress?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  This will clear all checked daily tasks, logged hours, DSA problems, syllabus checkboxes, and project toggles. Export a JSON backup first if you want to keep a copy.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress()
                  setResetConfirmOpen(false)
                  setBackupMessage('All progress has been reset.')
                  window.setTimeout(() => setBackupMessage(null), 3000)
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Confirm Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

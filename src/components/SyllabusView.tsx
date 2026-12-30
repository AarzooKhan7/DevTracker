import { useState } from 'react'
import {
  CalendarRange,
  Check,
  ChevronDown,
  ChevronRight,
  Lock,
  Layers,
} from 'lucide-react'
import {
  MACRO_EXECUTION_MAP,
  MONTH_1_DAYS,
  SYLLABUS_DOMAINS,
  WEEK_METADATA,
} from '#/data/roadmapData'

interface SyllabusViewProps {
  completedTopicIds: string[]
  onToggleTopic: (topicId: string) => void
}

export function SyllabusView({
  completedTopicIds,
  onToggleTopic,
}: SyllabusViewProps) {
  const [showMonth1Table, setShowMonth1Table] = useState(false)

  const activeDomains = SYLLABUS_DOMAINS.filter((d) => !d.locked)
  const lockedDomain = SYLLABUS_DOMAINS.find((d) => d.locked)

  const totalActiveTopics = activeDomains.reduce(
    (sum, d) => sum + d.topics.length,
    0,
  )
  const completedActiveTopics = activeDomains.reduce(
    (sum, d) =>
      sum +
      d.topics.filter((t) => completedTopicIds.includes(t.id)).length,
    0,
  )
  const overallPercent =
    totalActiveTopics > 0
      ? Math.round((completedActiveTopics / totalActiveTopics) * 100)
      : 0

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Sections 3 & 4
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Syllabus & 6-Month Macro Map
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every exact technology and sub-topic required across your 6-month core roadmap, structured by domain.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-6">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Active Syllabus Mastery
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {completedActiveTopics} / {totalActiveTopics} ({overallPercent}%)
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-48 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-slate-900 transition-all duration-300 dark:bg-slate-100"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: 8 Active Domains */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Complete Topic-Wise Syllabus Inventory (8 Active Domains)
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {activeDomains.map((domain) => {
            const doneCount = domain.topics.filter((t) =>
              completedTopicIds.includes(t.id),
            ).length
            const pct =
              domain.topics.length > 0
                ? Math.round((doneCount / domain.topics.length) * 100)
                : 0

            return (
              <div
                key={domain.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {domain.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {domain.targetPhaseAndDepth}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {pct}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-slate-900 transition-all duration-300 dark:bg-slate-200"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {/* Verbatim description */}
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {domain.rawDescription}
                </p>

                {/* Interactive topic chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {domain.topics.map((topic) => {
                    const checked = completedTopicIds.includes(topic.id)
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => onToggleTopic(topic.id)}
                        aria-pressed={checked}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-left text-xs font-medium transition-colors ${
                          checked
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-xs border ${
                            checked
                              ? 'border-white/40 bg-white/20 dark:border-slate-900/30 dark:bg-slate-900/15'
                              : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                          }`}
                        >
                          {checked && <Check className="h-2.5 w-2.5" />}
                        </span>
                        <span>{topic.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Locked Phase 2 Card */}
      {lockedDomain && (
        <section className="rounded-lg border border-dashed border-slate-300 bg-slate-50/80 p-5 opacity-85 dark:border-slate-700 dark:bg-slate-900/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                <Lock className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Phase 2 (Locked Until Month 7): Spring Boot & Pre-Drive Aptitude Sprint
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lockedDomain.title} — {lockedDomain.targetPhaseAndDepth}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Lock className="h-3 w-3" />
              Strictly Parked
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {lockedDomain.rawDescription}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {lockedDomain.topics.map((topic) => (
              <span
                key={topic.id}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white/70 px-2.5 py-1 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400"
              >
                <Lock className="h-3 w-3 shrink-0" />
                <span>{topic.label}</span>
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Section 4: 6-Month Macro Execution Map */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CalendarRange className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Section 4: 6-Month Macro Execution Map (Months 1–6)
          </h2>
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                  <th className="px-4 py-3">Month</th>
                  <th className="px-4 py-3">Primary Learning & Build Focus</th>
                  <th className="px-4 py-3">Java + DSA Milestone</th>
                  <th className="px-4 py-3">Core CS & Comm Focus</th>
                  <th className="px-4 py-3">Concrete Deliverable / Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {MACRO_EXECUTION_MAP.map((row) => (
                  <tr
                    key={row.month}
                    className="align-top transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-slate-900 dark:text-slate-100">
                      {row.month}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {row.primaryLearningAndBuildFocus}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {row.javaDsaMilestone}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      {row.coreCsAndCommFocus}
                    </td>
                    <td className="px-4 py-3.5 text-xs leading-relaxed font-medium text-slate-800 sm:text-sm dark:text-slate-200">
                      {row.concreteDeliverable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Collapsible Full Month 1 28-Day Reference Table */}
      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setShowMonth1Table((prev) => !prev)}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
        >
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Section 5: Month 1 Complete 28-Day Master Schedule (Reference Table)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Inspect all 4 weeks & 28 days in full detail (interactive daily checkboxes & timer are in Daily Tracker).
            </p>
          </div>
          {showMonth1Table ? (
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
          )}
        </button>

        {showMonth1Table && (
          <div className="space-y-6 border-t border-slate-200 p-5 dark:border-slate-800">
            {WEEK_METADATA.map((week) => {
              const weekDays = MONTH_1_DAYS.filter(
                (d) => d.weekNumber === week.weekNumber,
              )
              return (
                <div key={week.weekNumber} className="space-y-2.5">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {week.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Week {week.weekNumber} Goal: {week.goal}
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                          <th className="px-3 py-2">Day</th>
                          <th className="px-3 py-2">Main Stack (2h 15m)</th>
                          <th className="px-3 py-2">Java + DSA (1h 15m)</th>
                          <th className="px-3 py-2">Core CS & Comm (30m)</th>
                          <th className="px-3 py-2">Daily Proof / Verification</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {weekDays.map((day) => (
                          <tr key={day.dayNumber} className="align-top">
                            <td className="px-3 py-2.5 font-semibold whitespace-nowrap text-slate-900 dark:text-slate-100">
                              Day {day.dayNumber}
                            </td>
                            <td className="px-3 py-2.5 leading-relaxed text-slate-600 dark:text-slate-300">
                              {day.mainStackTopics}
                            </td>
                            <td className="px-3 py-2.5 leading-relaxed text-slate-600 dark:text-slate-300">
                              {day.javaDsaTopics}
                            </td>
                            <td className="px-3 py-2.5 leading-relaxed text-slate-600 dark:text-slate-300">
                              {day.coreCsAndComm}
                            </td>
                            <td className="px-3 py-2.5 leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                              {day.dailyProof}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

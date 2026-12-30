import { useMemo, useState } from 'react'
import {
  Check,
  ChevronsDownUp,
  ChevronsUpDown,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Search,
} from 'lucide-react'
import type { StackId, SyllabusSource } from '#/data/syllabusData'
import { STACK_SYLLABI, SYLLABUS_TRACKS } from '#/data/syllabusData'
import { useSyllabusStore } from '#/hooks/useSyllabusStore'

type SourceFilter = 'ALL' | SyllabusSource

export function MasterSyllabusView() {
  const { progress, toggleTopic, markStackComplete, resetStack } =
    useSyllabusStore()

  const [activeTrackId, setActiveTrackId] = useState<
    'track-1' | 'track-2' | 'track-3' | 'track-4'
  >('track-1')
  const [search, setSearch] = useState('')
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('ALL')
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})

  const activeTrack =
    SYLLABUS_TRACKS.find((t) => t.id === activeTrackId) ?? SYLLABUS_TRACKS[0]

  const trackStats = useMemo(() => {
    const map: Record<string, { done: number; total: number; pct: number }> = {}
    for (const track of SYLLABUS_TRACKS) {
      let total = 0
      let done = 0
      const seen = new Set<StackId>()
      for (const group of track.groups) {
        for (const stackId of group.stackIds) {
          if (seen.has(stackId)) continue
          seen.add(stackId)
          const stack = STACK_SYLLABI[stackId]
          total += stack.topics.length
          const completedSet = new Set(progress[stackId] ?? [])
          done += stack.topics.filter((t) => completedSet.has(t.id)).length
        }
      }
      map[track.id] = {
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
      }
    }
    return map
  }, [progress])

  const normalizedQuery = search.trim().toLowerCase()

  const filteredGroups = useMemo(() => {
    return activeTrack.groups
      .map((group) => {
        const stacks = group.stackIds
          .map((id) => STACK_SYLLABI[id])
          .filter((stack) => {
            if (sourceFilter !== 'ALL' && stack.source !== sourceFilter) {
              return false
            }
            if (!normalizedQuery) return true
            const nameMatch = stack.name
              .toLowerCase()
              .includes(normalizedQuery)
            const topicMatch = stack.topics.some((t) =>
              t.title.toLowerCase().includes(normalizedQuery),
            )
            return nameMatch || topicMatch
          })
          .map((stack) => {
            if (!normalizedQuery) return stack
            const nameMatch = stack.name
              .toLowerCase()
              .includes(normalizedQuery)
            if (nameMatch) return stack
            return {
              ...stack,
              topics: stack.topics.filter((t) =>
                t.title.toLowerCase().includes(normalizedQuery),
              ),
            }
          })

        return {
          category: group.category,
          stacks,
        }
      })
      .filter((g) => g.stacks.length > 0)
  }, [activeTrack, sourceFilter, normalizedQuery])

  const allVisibleStackIds = useMemo(
    () => filteredGroups.flatMap((g) => g.stacks.map((s) => s.id)),
    [filteredGroups],
  )

  const areAllExpanded =
    allVisibleStackIds.length > 0 &&
    allVisibleStackIds.every((id) => Boolean(expandedIds[id]))

  const handleToggleExpandAll = () => {
    if (areAllExpanded) {
      setExpandedIds({})
    } else {
      const next: Record<string, boolean> = {}
      for (const id of allVisibleStackIds) next[id] = true
      setExpandedIds(next)
    }
  }

  const toggleExpanded = (stackId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [stackId]: !prev[stackId],
    }))
  }

  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* Top Page Header */}
      <div className="border-b border-slate-200/80 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Shared Cross-Track Checklists · Persisted Locally
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Master Tech Stack Syllabus
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Categorized across all 4 career tracks (Internship → Product Startup → Mass Recruiters → MNC/GCC) with W3Schools-ordered topic checklists.
        </p>
      </div>

      {/* 4 Track Selector Tabs */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {SYLLABUS_TRACKS.map((track) => {
          const active = track.id === activeTrackId
          const stats = trackStats[track.id] ?? { done: 0, total: 0, pct: 0 }
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setActiveTrackId(track.id)}
              className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all duration-150 active:scale-[0.99] ${
                active
                  ? 'border-emerald-600 bg-white ring-1 ring-emerald-600 dark:border-emerald-400 dark:bg-slate-900 dark:ring-emerald-400'
                  : 'border-slate-200/80 bg-white hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {track.tabTitle}
                </span>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                    stats.pct === 100
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : active
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {stats.pct}%
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {track.subtitle} · {stats.done}/{stats.total} topics
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    stats.pct === 100
                      ? 'bg-emerald-500 dark:bg-emerald-400'
                      : 'bg-emerald-600 dark:bg-emerald-400'
                  }`}
                  style={{ width: `${stats.pct}%` }}
                />
              </div>
            </button>
          )
        })}
      </div>

      {/* Top Controls Row: Search + Source Filters + Expand/Collapse All */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-white p-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tech stacks or topics (e.g., HashMap, Closures, Docker)..."
            className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
            {(
              [
                { id: 'ALL', label: 'All' },
                { id: 'W3Schools', label: 'W3Schools Order' },
                { id: 'Official Docs', label: 'Official Docs' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSourceFilter(pill.id)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                  sourceFilter === pill.id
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
      </div>

      {/* Categorized Collapsible Accordion Rows */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No tech stacks or topics match your current search or source filter.
        </div>
      ) : (
        <div
          key={activeTrack.id}
          className="animate-fade-slide-in space-y-6"
        >
          {filteredGroups.map((group) => (
            <section key={group.category} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {group.category}
                </h2>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  {group.stacks.length}{' '}
                  {group.stacks.length === 1 ? 'stack' : 'stacks'}
                </span>
              </div>

              <div className="space-y-2.5">
                {group.stacks.map((stack) => {
                  const fullStack = STACK_SYLLABI[stack.id]
                  const completedIds = progress[stack.id] ?? []
                  const totalCount = fullStack.topics.length
                  const doneCount = fullStack.topics.filter((t) =>
                    completedIds.includes(t.id),
                  ).length
                  const pct =
                    totalCount > 0
                      ? Math.round((doneCount / totalCount) * 100)
                      : 0
                  const isComplete = totalCount > 0 && doneCount === totalCount
                  const isExpanded =
                    Boolean(expandedIds[stack.id]) || normalizedQuery.length > 0

                  return (
                    <div
                      key={stack.id}
                      className={`overflow-hidden rounded-lg border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 ${
                        isComplete
                          ? 'border-emerald-200/90 dark:border-emerald-800/80'
                          : 'border-slate-200/80 hover:border-emerald-200/80 dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      {/* Accordion Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => toggleExpanded(stack.id)}
                            aria-expanded={isExpanded}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <ChevronRight
                              className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                isExpanded ? 'rotate-90 text-emerald-600 dark:text-emerald-400' : ''
                              }`}
                            />
                            <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {stack.name}
                            </span>
                            <span
                              className={`shrink-0 rounded border px-2 py-0.5 text-[11px] font-medium ${
                                stack.source === 'W3Schools'
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                                  : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {stack.source}
                            </span>
                          </button>

                          <a
                            href={stack.url}
                            target="_blank"
                            rel="noreferrer"
                            title={`Open ${stack.name} reference`}
                            aria-label={`Open ${stack.name} reference`}
                            className="shrink-0 rounded p-1 text-slate-400 transition-colors hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>

                        {/* Right: Completed count + Progress bar */}
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-xs font-medium ${
                              isComplete
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {doneCount} / {totalCount} topics
                          </span>
                          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 sm:w-32 dark:bg-slate-800">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ease-out ${
                                isComplete
                                  ? 'bg-emerald-500 dark:bg-emerald-400'
                                  : 'bg-emerald-600 dark:bg-emerald-400'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Expanded Body */}
                      {isExpanded && (
                        <div className="animate-fade-slide-in border-t border-slate-200/80 bg-slate-50/50 px-4 py-3.5 dark:border-slate-800 dark:bg-slate-950/40">
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              Sequential checklist ({stack.topics.length} shown)
                            </span>
                            <div className="flex items-center gap-3">
                              {!isComplete && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    markStackComplete(
                                      stack.id,
                                      fullStack.topics.map((t) => t.id),
                                    )
                                  }
                                  className="text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                                >
                                  Mark Stack Complete
                                </button>
                              )}
                              {doneCount > 0 && (
                                <button
                                  type="button"
                                  onClick={() => resetStack(stack.id)}
                                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400"
                                >
                                  <RotateCcw className="h-3 w-3" />
                                  <span>Reset Stack</span>
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                            {stack.topics.map((topic) => {
                              const checked = completedIds.includes(topic.id)
                              const orderLabel = String(topic.order).padStart(
                                2,
                                '0',
                              )
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() => toggleTopic(stack.id, topic.id)}
                                  aria-pressed={checked}
                                  className={`flex items-start gap-2.5 rounded-md border px-3 py-2 text-left transition-all duration-150 active:scale-[0.99] ${
                                    checked
                                      ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/80 dark:bg-emerald-950/30'
                                      : 'border-slate-200/80 bg-white hover:border-emerald-200 hover:bg-emerald-50/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800'
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all duration-150 ${
                                      checked
                                        ? 'scale-105 border-emerald-600 bg-emerald-600 text-white'
                                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-950'
                                    }`}
                                  >
                                    {checked && <Check className="h-3 w-3" />}
                                  </span>
                                  <span className="mt-0.5 shrink-0 font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                                    {orderLabel}
                                  </span>
                                  <span
                                    className={`text-xs leading-relaxed ${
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
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

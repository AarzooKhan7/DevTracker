import { useMemo, useState } from 'react'
import { Lock, Search, ShieldAlert } from 'lucide-react'
import {
  ENGINEERING_PRINCIPLES,
  LOCKED_GRADUATION_TECH_CHOICE,
  TECH_STACK_LADDER,
} from '#/data/careerBlueprintData'
import type { LadderLevel as DataLadderLevel } from '#/data/careerBlueprintData'

type FilterLevel = 'ALL' | DataLadderLevel

function getLevelBadgeClasses(level: DataLadderLevel): string {
  switch (level) {
    case 'L1':
      return 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
    case 'L2':
      return 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300'
    case 'L3':
      return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
    case 'L4':
      return 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
  }
}

export function TechStackLadderView() {
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState<FilterLevel>('ALL')
  const [activeDomainId, setActiveDomainId] = useState<string>('all')

  const normalizedQuery = search.trim().toLowerCase()

  const filteredDomains = useMemo(() => {
    return TECH_STACK_LADDER.filter(
      (d) => activeDomainId === 'all' || d.id === activeDomainId,
    )
      .map((domain) => ({
        ...domain,
        rows: domain.rows.filter((row) => {
          const matchesLevel =
            levelFilter === 'ALL' || row.level === levelFilter
          const matchesSearch =
            normalizedQuery.length === 0 ||
            row.technology.toLowerCase().includes(normalizedQuery) ||
            row.description.toLowerCase().includes(normalizedQuery) ||
            row.levelLabel.toLowerCase().includes(normalizedQuery)
          return matchesLevel && matchesSearch
        }),
      }))
      .filter((d) => d.rows.length > 0)
  }, [activeDomainId, levelFilter, normalizedQuery])

  const totalMatchingRows = filteredDomains.reduce(
    (sum, d) => sum + d.rows.length,
    0,
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Career Knowledge Base · Page 2
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Tech Stack Ladder (L1 → L4)
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Full progression across Frontend, Backend, Database, DSA, and Scaling/Cloud/System Design—plus your locked graduation stack.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technologies (e.g., Spring Boot, Redis, Kafka, Zod)..."
              className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {/* Level Filter Pills */}
          <div className="flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
            {(
              [
                { id: 'ALL', label: 'All Levels' },
                { id: 'L1', label: 'L1: Basic' },
                { id: 'L2', label: 'L2: Startup' },
                { id: 'L3', label: 'L3: Production' },
                { id: 'L4', label: 'L4: MNC' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setLevelFilter(pill.id)}
                className={`rounded px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                  levelFilter === pill.id
                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveDomainId('all')}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                activeDomainId === 'all'
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/15'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              All 5 Domains
            </button>
            {TECH_STACK_LADDER.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDomainId(d.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                  activeDomainId === d.id
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/15'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {totalMatchingRows} technologies shown
          </span>
        </div>
      </div>

      {/* 5 Domain Tables */}
      {filteredDomains.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          No technologies match your current filter/search.
        </div>
      ) : (
        <div className="space-y-5">
          {filteredDomains.map((domain) => (
            <section
              key={domain.id}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {domain.title}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {domain.rows.length} items
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                      <th className="w-36 px-4 py-2.5">Level</th>
                      <th className="w-72 px-4 py-2.5">Technology</th>
                      <th className="px-4 py-2.5">Role & Engineering Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {domain.rows.map((row) => (
                      <tr
                        key={row.technology}
                        className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-block rounded border px-2 py-0.5 text-xs font-medium ${getLevelBadgeClasses(
                              row.level,
                            )}`}
                          >
                            {row.levelLabel}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                          {row.technology}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                          {row.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Bottom Section: Locked Graduation Tech Choice Table (8 Layers) */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-slate-500" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Locked Graduation Tech Choice (8 Layers)
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Final target stack by graduation
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                <th className="px-4 py-3">Layer</th>
                <th className="px-4 py-3">Locked Choice</th>
                <th className="px-4 py-3">Why It Wins</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {LOCKED_GRADUATION_TECH_CHOICE.map((row) => (
                <tr key={row.layer} className="align-top">
                  <td className="px-4 py-3 font-semibold whitespace-nowrap text-slate-900 dark:text-slate-100">
                    {row.layer}
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 sm:text-sm dark:text-slate-200">
                    {row.choice}
                  </td>
                  <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {row.whyItWins}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2 Engineering Rules Callout */}
      <section className="grid gap-4 md:grid-cols-2">
        {ENGINEERING_PRINCIPLES.map((rule) => (
          <div
            key={rule.title}
            className="rounded-lg border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-slate-700 dark:text-slate-300" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {rule.title}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {rule.description}
            </p>
          </div>
        ))}
      </section>
    </div>
  )
}

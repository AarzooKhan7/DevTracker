import { useMemo, useState } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Database,
  ExternalLink,
  Layers,
  Lightbulb,
  Plus,
  Rocket,
  ShieldAlert,
  Target,
  Trash2,
} from 'lucide-react'
import { PROJECTS_DATA } from '#/data/projectsData'
import { useProjectsStore } from '#/hooks/useProjectsStore'

type ActiveProjectTab = 'tiffino' | 'opspulse' | 'ideas'

function getLevelBadgeClasses(tone: 'indigo' | 'emerald' | 'amber') {
  if (tone === 'emerald') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
  }
  if (tone === 'amber') {
    return 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
  }
  return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
}

export function ProjectsView() {
  const {
    ideas,
    getProjectRecord,
    updateProjectUrls,
    toggleMilestone,
    addIdea,
    deleteIdea,
  } = useProjectsStore()

  const [activeTab, setActiveTab] = useState<ActiveProjectTab>('tiffino')
  const [schemaOpen, setSchemaOpen] = useState<Record<string, boolean>>({})
  const [techStackOpen, setTechStackOpen] = useState<Record<string, boolean>>({})
  const [impactMapOpen, setImpactMapOpen] = useState<Record<string, boolean>>({})
  const [collapsedLevels, setCollapsedLevels] = useState<
    Record<string, boolean>
  >({})
  const [copiedLevelId, setCopiedLevelId] = useState<string | null>(null)
  const [copiedImpactId, setCopiedImpactId] = useState<string | null>(null)

  // Future Ideas Form
  const [ideaTitle, setIdeaTitle] = useState('')
  const [ideaProblem, setIdeaProblem] = useState('')
  const [ideaStack, setIdeaStack] = useState('')

  const projectStats = useMemo(() => {
    const map: Record<string, { done: number; total: number; pct: number }> = {}
    for (const proj of PROJECTS_DATA) {
      const rec = getProjectRecord(proj.id)
      const allMilestones = proj.levels.flatMap((l) => l.milestones)
      const total = allMilestones.length
      const done = allMilestones.filter((m) =>
        rec.completedMilestoneIds.includes(m.id),
      ).length
      map[proj.id] = {
        done,
        total,
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
      }
    }
    return map
  }, [getProjectRecord])

  const activeProject =
    activeTab === 'ideas'
      ? null
      : (PROJECTS_DATA.find((p) => p.id === activeTab) ?? PROJECTS_DATA[0])

  const activeRecord = activeProject
    ? getProjectRecord(activeProject.id)
    : null

  const handleCopyBullets = async (levelId: string, bullets: string[]) => {
    try {
      await navigator.clipboard.writeText(
        bullets.map((b) => `• ${b}`).join('\n'),
      )
      setCopiedLevelId(levelId)
      window.setTimeout(() => setCopiedLevelId(null), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  const handleCopyImpactText = async (copyKey: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedImpactId(copyKey)
      window.setTimeout(() => {
        setCopiedImpactId((prev) => (prev === copyKey ? null : prev))
      }, 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ideaTitle.trim()) return
    addIdea(ideaTitle, ideaProblem, ideaStack)
    setIdeaTitle('')
    setIdeaProblem('')
    setIdeaStack('')
  }

  const isValidHttpUrl = (url: string) =>
    url.trim().startsWith('http://') || url.trim().startsWith('https://')

  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200/80 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Execution Workbench · Persisted Locally
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Projects Workbench
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Locked 2-Project Strategy (Tiffino + OpsPulse for Customized Phone Cases) — broken down by build level, tech stack, DSA/Core CS applied, and resume bullets unlocked at each stage.
        </p>
      </div>

      {/* Project Switcher Tabs */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {PROJECTS_DATA.map((proj) => {
          const active = activeTab === proj.id
          const stats = projectStats[proj.id] ?? { done: 0, total: 0, pct: 0 }
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveTab(proj.id)}
              className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all duration-150 active:scale-[0.99] ${
                active
                  ? 'border-emerald-600 bg-white ring-1 ring-emerald-600 dark:border-emerald-400 dark:bg-slate-900 dark:ring-emerald-400'
                  : 'border-slate-200/80 bg-white hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                  {proj.tabTitle}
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
                {proj.tabSubtitle} · {stats.done}/{stats.total} milestones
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

        {/* Tab 3: Future Ideas (Parking Lot) */}
        <button
          type="button"
          onClick={() => setActiveTab('ideas')}
          className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-all duration-150 active:scale-[0.99] ${
            activeTab === 'ideas'
              ? 'border-emerald-600 bg-white ring-1 ring-emerald-600 dark:border-emerald-400 dark:bg-slate-900 dark:ring-emerald-400'
              : 'border-slate-200/80 bg-white hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              <span>Future Ideas (Parking Lot)</span>
            </span>
            <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {ideas.length}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Save future ideas without distracting Month 1–6 execution
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full w-full rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
        </button>
      </div>

      {/* PROJECT 1 OR PROJECT 2 WORKBENCH */}
      {activeProject && activeRecord && (
        <div key={activeProject.id} className="animate-fade-slide-in space-y-5">
          {/* 1. Project Overview Strip */}
          <section className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Rocket className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {activeProject.title}
                  </h2>
                </div>
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Target Window: {activeProject.targetWindow}
                </p>
              </div>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {projectStats[activeProject.id].done} /{' '}
                {projectStats[activeProject.id].total} milestones (
                {projectStats[activeProject.id].pct}%)
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                <strong className="text-slate-900 dark:text-slate-100">
                  Real-World Problem:{' '}
                </strong>
                {activeProject.realWorldProblem}
              </p>

              {activeProject.guardrail && (
                <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
                  <span>
                    <strong>Guardrail: </strong>
                    {activeProject.guardrail}
                  </span>
                </div>
              )}

              {/* Live URL & Repo URL */}
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`${activeProject.id}-live-url`}
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Live Deployed URL
                  </label>
                  <div className="mt-1 flex items-center gap-1.5">
                    <input
                      id={`${activeProject.id}-live-url`}
                      type="url"
                      value={activeRecord.liveUrl}
                      onChange={(e) =>
                        updateProjectUrls(activeProject.id, {
                          liveUrl: e.target.value,
                        })
                      }
                      placeholder="https://..."
                      className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    {isValidHttpUrl(activeRecord.liveUrl) && (
                      <a
                        href={activeRecord.liveUrl.trim()}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open live deployed URL"
                        className="inline-flex shrink-0 items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${activeProject.id}-repo-url`}
                    className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    GitHub Repo URL
                  </label>
                  <div className="mt-1 flex items-center gap-1.5">
                    <input
                      id={`${activeProject.id}-repo-url`}
                      type="url"
                      value={activeRecord.repoUrl}
                      onChange={(e) =>
                        updateProjectUrls(activeProject.id, {
                          repoUrl: e.target.value,
                        })
                      }
                      placeholder="https://github.com/..."
                      className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                    {isValidHttpUrl(activeRecord.repoUrl) && (
                      <a
                        href={activeRecord.repoUrl.trim()}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open GitHub repository URL"
                        className="inline-flex shrink-0 items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Overall Level Progress Bar */}
              <div className="pt-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 ease-out"
                    style={{
                      width: `${projectStats[activeProject.id].pct}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* A) Structured Tech Stack Breakdown (Collapsible) */}
          <section className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() =>
                setTechStackOpen((prev) => ({
                  ...prev,
                  [activeProject.id]: !prev[activeProject.id],
                }))
              }
              aria-expanded={Boolean(techStackOpen[activeProject.id])}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
            >
              <div className="flex items-center gap-2.5">
                {techStackOpen[activeProject.id] ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
                <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Structured Tech Stack Breakdown
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {activeProject.structuredTechStack.length} categories
                </span>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {techStackOpen[activeProject.id] ? 'Hide' : 'Expand'}
              </span>
            </button>

            {techStackOpen[activeProject.id] && (
              <div className="border-t border-slate-200/80 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-950/30">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {activeProject.structuredTechStack.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-md border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                        {group.category}
                      </h3>
                      <div className="mt-3 space-y-2.5">
                        {group.items.map((item) => (
                          <div key={item.name} className="space-y-1">
                            <span className="inline-block rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                              {item.name}
                            </span>
                            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {item.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* B) Resume Impact Map (Problem Solved -> Tech Used -> XYZ Bullet) */}
          <section className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
              <button
                type="button"
                onClick={() =>
                  setImpactMapOpen((prev) => ({
                    ...prev,
                    [activeProject.id]: !prev[activeProject.id],
                  }))
                }
                aria-expanded={Boolean(impactMapOpen[activeProject.id])}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left transition-colors hover:opacity-85"
              >
                {impactMapOpen[activeProject.id] ? (
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                )}
                <Target className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Resume Impact Map (Problem Solved → Tech Used → XYZ Bullet)
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {activeProject.resumeImpactMap.length} bullets
                </span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopyImpactText(
                      `all-${activeProject.id}`,
                      activeProject.resumeImpactMap
                        .map((entry) => `• ${entry.bullet}`)
                        .join('\n'),
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
                >
                  {copiedImpactId === `all-${activeProject.id}` ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Copied All
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy All Bullets
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setImpactMapOpen((prev) => ({
                      ...prev,
                      [activeProject.id]: !prev[activeProject.id],
                    }))
                  }
                  className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  {impactMapOpen[activeProject.id] ? 'Hide' : 'Expand'}
                </button>
              </div>
            </div>

            {impactMapOpen[activeProject.id] && (
              <div className="space-y-3 border-t border-slate-200/80 bg-slate-50/50 p-5 dark:border-slate-800 dark:bg-slate-950/30">
                <p className="rounded-md border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300">
                  Replace bracketed placeholders like{' '}
                  <code className="font-mono font-semibold">[X%]</code> with
                  your real measured numbers once deployed.
                </p>

                {/* Desktop Table */}
                <div className="hidden overflow-hidden rounded-md border border-slate-200/80 bg-white md:block dark:border-slate-800 dark:bg-slate-900">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200/80 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                        <th className="w-1/4 px-4 py-2.5">
                          Issue / Problem Solved
                        </th>
                        <th className="w-1/4 px-4 py-2.5">
                          Tech / Concept Used
                        </th>
                        <th className="px-4 py-2.5">
                          Resume Bullet (XYZ Format)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                      {activeProject.resumeImpactMap.map((entry) => {
                        const isCopied = copiedImpactId === entry.id
                        return (
                          <tr
                            key={entry.id}
                            className="align-top transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/30"
                          >
                            <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                              {entry.issue}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex flex-wrap gap-1.5">
                                {entry.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="rounded border border-emerald-200/80 bg-emerald-50/70 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-300"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-start justify-between gap-3">
                                <p className="leading-relaxed text-slate-700 dark:text-slate-200">
                                  {entry.bullet}
                                </p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyImpactText(entry.id, entry.bullet)
                                  }
                                  className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                      Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" />
                                      Copy
                                    </>
                                  )}
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="space-y-2.5 md:hidden">
                  {activeProject.resumeImpactMap.map((entry) => {
                    const isCopied = copiedImpactId === entry.id
                    return (
                      <div
                        key={entry.id}
                        className="space-y-2 rounded-md border border-slate-200/80 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {entry.issue}
                          </h4>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyImpactText(entry.id, entry.bullet)
                            }
                            className="inline-flex shrink-0 items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {entry.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded border border-emerald-200/80 bg-emerald-50/70 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                          {entry.bullet}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </section>

          {/* 2. Database Schema Preview Card (Collapsible) */}
          <section className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() =>
                setSchemaOpen((prev) => ({
                  ...prev,
                  [activeProject.id]: !prev[activeProject.id],
                }))
              }
              aria-expanded={Boolean(schemaOpen[activeProject.id])}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
            >
              <div className="flex items-center gap-2.5">
                <Database className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {activeProject.schemaNote}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {activeProject.schemaTables.length} relational tables · click to{' '}
                    {schemaOpen[activeProject.id] ? 'collapse' : 'inspect'}
                  </p>
                </div>
              </div>
              {schemaOpen[activeProject.id] ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
            </button>

            {schemaOpen[activeProject.id] && (
              <div className="animate-fade-slide-in border-t border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                <div className="grid gap-2.5 md:grid-cols-2">
                  {activeProject.schemaTables.map((table) => (
                    <div
                      key={table.name}
                      className="rounded-md border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          {table.name}
                        </span>
                        {table.note && (
                          <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                            {table.note}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                        {table.columns}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 3. Level-by-Level Build Cards (Clean Interactive Accordions) */}
          <section className="space-y-4">
            {activeProject.levels.map((level) => {
              const doneCount = level.milestones.filter((m) =>
                activeRecord.completedMilestoneIds.includes(m.id),
              ).length
              const totalCount = level.milestones.length
              const isComplete = totalCount > 0 && doneCount === totalCount
              const statusLabel =
                doneCount === 0
                  ? 'Not Started'
                  : isComplete
                    ? 'Unlocked on Resume'
                    : 'In Progress'
              const isCollapsed = Boolean(collapsedLevels[level.id])

              return (
                <div
                  key={level.id}
                  className={`overflow-hidden rounded-lg border bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 ${
                    isComplete
                      ? 'border-emerald-200/90 dark:border-emerald-800/80'
                      : 'border-slate-200/80 hover:border-emerald-200/80 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  {/* Level Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedLevels((prev) => ({
                        ...prev,
                        [level.id]: !prev[level.id],
                      }))
                    }
                    aria-expanded={!isCollapsed}
                    className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      {isCollapsed ? (
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span
                        className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${getLevelBadgeClasses(
                          level.badgeTone,
                        )}`}
                      >
                        {level.badge}
                      </span>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {level.title}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        · {level.timeline}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isComplete
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : doneCount > 0
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {statusLabel}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {doneCount}/{totalCount}
                      </span>
                    </div>
                  </button>

                  {/* Level Body */}
                  {!isCollapsed && (
                    <div className="animate-fade-slide-in space-y-5 border-t border-slate-200/80 p-5 dark:border-slate-800">
                      {/* Tech Stack Chips */}
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Tech Stack
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {level.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* DSA & Core CS Concepts Applied */}
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          DSA & Core CS Concepts Applied
                        </p>
                        <div className="mt-2 grid gap-2.5 md:grid-cols-2">
                          {level.dsaAndCoreCs.map((item) => (
                            <div
                              key={item.topic}
                              className="rounded-md border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                            >
                              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                {item.topic}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                {item.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Checkable Build Milestones */}
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Build Milestones ({doneCount}/{totalCount})
                        </p>
                        <div className="mt-2 space-y-2">
                          {level.milestones.map((ms) => {
                            const checked =
                              activeRecord.completedMilestoneIds.includes(ms.id)
                            return (
                              <button
                                key={ms.id}
                                type="button"
                                onClick={() =>
                                  toggleMilestone(activeProject.id, ms.id)
                                }
                                aria-pressed={checked}
                                className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2.5 text-left transition-all duration-150 active:scale-[0.99] ${
                                  checked
                                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/80 dark:bg-emerald-950/30'
                                    : 'border-slate-200/80 bg-white hover:border-emerald-200 hover:bg-emerald-50/30 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-emerald-800'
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
                                  className={`text-xs leading-relaxed sm:text-sm ${
                                    checked
                                      ? 'text-slate-500 line-through dark:text-slate-400'
                                      : 'text-slate-700 dark:text-slate-200'
                                  }`}
                                >
                                  {ms.label}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Resume Bullets Unlocked at This Level */}
                      <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/40 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              Resume Bullets Unlocked at This Level
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              Add these to your resume ONLY after this level is deployed live.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyBullets(level.id, level.resumeBullets)
                            }
                            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
                          >
                            {copiedLevelId === level.id ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            <span>
                              {copiedLevelId === level.id
                                ? 'Copied!'
                                : 'Copy Bullets'}
                            </span>
                          </button>
                        </div>

                        <ul className="mt-3 space-y-2">
                          {level.resumeBullets.map((bullet, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </section>
        </div>
      )}

      {/* TAB 3: FUTURE IDEAS (PARKING LOT) */}
      {activeTab === 'ideas' && (
        <div key="ideas" className="animate-fade-slide-in space-y-5">
          <form
            onSubmit={handleAddIdea}
            className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Park a Future Project Idea
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Capture ideas here so you stay 100% locked on Tiffino and OpsPulse during Months 1–6.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="idea-title"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Project Idea Title
                </label>
                <input
                  id="idea-title"
                  type="text"
                  required
                  value={ideaTitle}
                  onChange={(e) => setIdeaTitle(e.target.value)}
                  placeholder="e.g., Distributed Rate Limiter Gateway"
                  className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="idea-stack"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Target Stack
                </label>
                <input
                  id="idea-stack"
                  type="text"
                  value={ideaStack}
                  onChange={(e) => setIdeaStack(e.target.value)}
                  placeholder="e.g., Java, Spring Boot, Kafka, Redis"
                  className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="mt-3">
              <label
                htmlFor="idea-problem"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Problem / Notes
              </label>
              <textarea
                id="idea-problem"
                rows={2}
                value={ideaProblem}
                onChange={(e) => setIdeaProblem(e.target.value)}
                placeholder="What real-world problem does it solve?"
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Parking Lot</span>
              </button>
            </div>
          </form>

          {ideas.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              No parked ideas yet. Stay focused on Tiffino and OpsPulse!
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {ideas.map((idea) => (
                <div
                  key={idea.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {idea.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => deleteIdea(idea.id)}
                        aria-label="Delete project idea"
                        className="rounded p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {idea.problem && (
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {idea.problem}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <span>{idea.stack || 'Stack TBD'}</span>
                    <span>Added {idea.createdAt}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

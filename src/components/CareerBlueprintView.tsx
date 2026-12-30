import { useState } from 'react'
import {
  Briefcase,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  GraduationCap,
  Layers,
  Map,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import {
  ACADEMIC_ELIGIBILITY_CARD,
  CAREER_BLUEPRINT_TABLE,
  CORE_CAREER_IDENTITY,
  ENTRY_TICKET_VS_DIFFERENTIATOR,
  MARKET_REALITY_DATA,
  RESUME_TECH_STACKS,
  TARGET_VS_MAIN_FOCUS,
} from '#/data/careerBlueprintData'
import { MACRO_EXECUTION_MAP } from '#/data/roadmapData'

type BlueprintSubTab = 'strategy' | 'stacks' | 'market'

export function CareerBlueprintView() {
  const [subTab, setSubTab] = useState<BlueprintSubTab>('strategy')
  const [selectedTrackId, setSelectedTrackId] = useState<
    'track-1' | 'track-2' | 'track-3' | 'track-4'
  >('track-1')
  const [copiedTrackId, setCopiedTrackId] = useState<string | null>(null)

  const activeTrack =
    RESUME_TECH_STACKS.find((t) => t.id === selectedTrackId) ??
    RESUME_TECH_STACKS[0]

  const handleCopyTrack = async () => {
    const lines = [
      `${activeTrack.title} (${activeTrack.subtitle})`,
      '',
      ...activeTrack.categories.map((c) => `${c.label}: ${c.items}`),
    ]
    if (activeTrack.prepChecklist) {
      lines.push('', activeTrack.prepChecklist.title)
      for (const item of activeTrack.prepChecklist.items) {
        lines.push(`- ${item.label}: ${item.detail}`)
      }
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopiedTrackId(activeTrack.id)
      window.setTimeout(() => setCopiedTrackId(null), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Career Knowledge Base · Page 1
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Career Blueprint & Tracks
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Core identity, 3-phase execution blueprint, 4 targeted resume tech stacks, and Indian market reality.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div
        role="tablist"
        aria-label="Career Blueprint sections"
        className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900/70"
      >
        {[
          {
            id: 'strategy' as const,
            label: '1. Master Blueprint & Strategy',
            icon: Compass,
          },
          {
            id: 'stacks' as const,
            label: '2. 4 Resume Tech Stacks',
            icon: Layers,
          },
          {
            id: 'market' as const,
            label: '3. Market Reality & 6-Month Map',
            icon: Map,
          },
        ].map((tab) => {
          const Icon = tab.icon
          const active = subTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:text-sm ${
                active
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-transparent text-slate-600 hover:bg-white/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* SUB-TAB 1 — MASTER BLUEPRINT & STRATEGY */}
      {subTab === 'strategy' && (
        <div className="space-y-6">
          {/* 1. Header Callout — Core Career Identity */}
          <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Core Career Identity
                </span>
                <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {CORE_CAREER_IDENTITY.targetIdentity}
                </h2>
              </div>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                80% Backend / 20% Cloud
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Specialization Split
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {CORE_CAREER_IDENTITY.primarySpecialization}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {CORE_CAREER_IDENTITY.differentiatorLayer}
                </p>
              </div>
              <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/50">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Long-Term Trajectory
                </p>
                <p className="mt-1 text-xs leading-relaxed font-medium text-slate-700 dark:text-slate-200">
                  {CORE_CAREER_IDENTITY.longTermTrajectory}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-md border border-slate-200 p-3.5 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Why Core Backend First Instead of Pure DevOps/SRE
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {CORE_CAREER_IDENTITY.whyBackendFirst}
              </p>
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
                {CORE_CAREER_IDENTITY.entryStrategyTitle}
              </h3>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {CORE_CAREER_IDENTITY.entryStrategySteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-md border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-900 text-[11px] font-semibold text-white dark:bg-slate-100 dark:text-slate-900">
                      {s.step}
                    </span>
                    <p className="mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {s.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. Master 3-Phase Career Blueprint Table */}
          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Master 3-Phase Career Blueprint
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="px-4 py-3">Phase</th>
                    <th className="px-4 py-3">Primary Goal</th>
                    <th className="px-4 py-3">What You Focus On</th>
                    <th className="px-4 py-3">Constants Running Underneath</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {CAREER_BLUEPRINT_TABLE.map((row) => (
                    <tr
                      key={row.phase}
                      className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-slate-900 dark:text-slate-100">
                        {row.phase}
                      </td>
                      <td className="px-4 py-3.5 font-medium whitespace-nowrap text-slate-800 dark:text-slate-200">
                        {row.primaryGoal}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {row.whatYouFocusOn}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {row.constantsRunningUnderneath}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Entry Ticket vs Differentiator (2 side-by-side cards) */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  The Entry Ticket (Non-Negotiable)
                </h2>
              </div>
              <ul className="mt-3 space-y-2">
                {ENTRY_TICKET_VS_DIFFERENTIATOR.entryTicket.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-slate-700 dark:text-slate-300" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  The Differentiator (What Gets You Hired & Paid Well)
                </h2>
              </div>
              <ul className="mt-3 space-y-2">
                {ENTRY_TICKET_VS_DIFFERENTIATOR.differentiator.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900 dark:bg-slate-200" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. Target vs Main Focus Table */}
          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Target vs Main Focus
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="px-4 py-3">Target</th>
                    <th className="px-4 py-3">Main Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {TARGET_VS_MAIN_FOCUS.map((row) => (
                    <tr key={row.target} className="align-top">
                      <td className="px-4 py-3 font-semibold whitespace-nowrap text-slate-900 dark:text-slate-100">
                        {row.target}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {row.mainFocus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Academic Eligibility & CGPA Action Card */}
          <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Academic Eligibility & CGPA Action Card
                </h2>
                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                  <span className="font-semibold">Goal: </span>
                  {ACADEMIC_ELIGIBILITY_CARD.goal}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  <span className="font-semibold">Cutoffs: </span>
                  {ACADEMIC_ELIGIBILITY_CARD.cutoffs}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2 — 4 RESUME TECH STACKS */}
      {subTab === 'stacks' && (
        <div className="space-y-5">
          {/* Track Switcher Pill Bar */}
          <div className="flex flex-wrap gap-2">
            {RESUME_TECH_STACKS.map((track) => {
              const active = track.id === selectedTrackId
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:text-sm ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/15'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {track.shortTitle}
                </button>
              )
            })}
          </div>

          {/* Active Track Card */}
          <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {activeTrack.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeTrack.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyTrack}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
              >
                {copiedTrackId === activeTrack.id ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>
                  {copiedTrackId === activeTrack.id
                    ? 'Copied!'
                    : 'Copy Stack Text'}
                </span>
              </button>
            </div>

            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {activeTrack.categories.map((cat) => (
                <div
                  key={cat.label}
                  className="grid gap-1.5 py-3 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                    {cat.label}
                  </dt>
                  <dd className="text-xs leading-relaxed text-slate-600 sm:col-span-2 sm:text-sm dark:text-slate-300">
                    {cat.items}
                  </dd>
                </div>
              ))}
            </div>

            {activeTrack.prepChecklist && (
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                <h3 className="text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                  {activeTrack.prepChecklist.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {activeTrack.prepChecklist.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>
                        <strong className="text-slate-900 dark:text-slate-100">
                          {item.label}:{' '}
                        </strong>
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      )}

      {/* SUB-TAB 3 — MARKET REALITY, TITLES & 6-MONTH MAP */}
      {subTab === 'market' && (
        <div className="space-y-6">
          {/* 1 & 2: Fresher Job Titles & High-Volume Hiring Lanes */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-slate-500" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Exact Fresher Job Titles to Search & Apply For
                </h2>
              </div>
              <ul className="mt-3 space-y-2">
                {MARKET_REALITY_DATA.fresherJobTitles.map((title) => (
                  <li
                    key={title}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-slate-500" />
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  High-Volume Hiring Lanes
                </h2>
              </div>
              <ul className="mt-3 space-y-2">
                {MARKET_REALITY_DATA.highVolumeLanes.map((lane) => (
                  <li
                    key={lane}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{lane}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 3. Salary Progression Math Card */}
          <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Salary Progression Math
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {MARKET_REALITY_DATA.salaryProgressionMath}
            </p>
          </section>

          {/* 4 & 5: Title Equivalencies + Basic Learning Order */}
          <section className="grid gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Indian IT Fresher Title Equivalencies
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Same base trainee seat under different labels
                </p>
              </div>
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="px-4 py-2.5">Company</th>
                    <th className="px-4 py-2.5">Title</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {MARKET_REALITY_DATA.titleEquivalencies.map((row) => (
                    <tr key={row.company}>
                      <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                        {row.company}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                        {row.title}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Basic Learning Order
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-relaxed sm:text-sm">
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Order for Main Stack:
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {MARKET_REALITY_DATA.basicLearningOrder.mainStackOrder}
                  </p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Running Alongside:
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {MARKET_REALITY_DATA.basicLearningOrder.runningAlongside}
                  </p>
                </div>
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    Later After Internship:
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {MARKET_REALITY_DATA.basicLearningOrder.laterAfterInternship}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 6. 6-Month Macro Execution Map Table */}
          <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                6-Month Macro Execution Map (Months 1–6)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="px-4 py-3">Month</th>
                    <th className="px-4 py-3">Primary Learning & Build Focus</th>
                    <th className="px-4 py-3">Java + DSA Milestone</th>
                    <th className="px-4 py-3">Core CS & Comm Focus</th>
                    <th className="px-4 py-3">Concrete Deliverable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {MACRO_EXECUTION_MAP.map((row) => (
                    <tr
                      key={row.month}
                      className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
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
          </section>
        </div>
      )}
    </div>
  )
}

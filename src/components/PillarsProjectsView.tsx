import { useState } from 'react'
import {
  AlertTriangle,
  Check,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Lock,
  Rocket,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import type { FlagshipOptionId } from '#/types/tracker'
import {
  BUILD_THEN_SCALE_LOOP,
  FLAGSHIP_CANDIDATES,
  HIRING_PILLARS,
  LOCKED_TWO_PROJECT_STRATEGY,
} from '#/data/hiringPlaybookData'

type PillarsSubTab = 'pillars' | 'projects'

interface PillarsProjectsViewProps {
  lockedFlagshipId: FlagshipOptionId | null
  onSelectFlagship: (id: FlagshipOptionId) => void
}

const PILLAR_ICONS = {
  'pillar-1': Code2,
  'pillar-2': Database,
  'pillar-3': Cpu,
  'pillar-4': GitBranch,
} as const

export function PillarsProjectsView({
  lockedFlagshipId,
  onSelectFlagship,
}: PillarsProjectsViewProps) {
  const [subTab, setSubTab] = useState<PillarsSubTab>('pillars')
  const [activePillarId, setActivePillarId] = useState<
    'pillar-1' | 'pillar-2' | 'pillar-3' | 'pillar-4'
  >('pillar-1')

  const activePillar =
    HIRING_PILLARS.find((p) => p.id === activePillarId) ?? HIRING_PILLARS[0]

  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200/80 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Career Knowledge Base · Page 4
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Pillars & Projects
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          The 4 mandatory hiring pillars, locked 2-project build strategy, and flagship project selector.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div
        role="tablist"
        aria-label="Pillars and Projects sections"
        className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200/80 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'pillars'}
          onClick={() => setSubTab('pillars')}
          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:text-sm ${
            subTab === 'pillars'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>4 Mandatory Hiring Pillars</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'projects'}
          onClick={() => setSubTab('projects')}
          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:text-sm ${
            subTab === 'projects'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
          }`}
        >
          <Wrench className="h-3.5 w-3.5" />
          <span>Project Blueprint & Flagship Options</span>
        </button>
      </div>

      {/* SUB-TAB 1 — The 4 Mandatory Hiring Pillars */}
      {subTab === 'pillars' && (
        <div key="pillars" className="animate-fade-slide-in space-y-5">
          {/* 4-Pill Switcher */}
          <div className="flex flex-wrap gap-2">
            {HIRING_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id]
              const active = pillar.id === activePillarId
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:text-sm ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/15'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{pillar.shortTitle}</span>
                </button>
              )
            })}
          </div>

          {/* Active Pillar Deep Dive */}
          <section
            key={activePillar.id}
            className="animate-fade-slide-in rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="border-b border-slate-200 pb-3.5 text-base font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
              {activePillar.title}
            </h2>

            <div className="mt-4 space-y-4">
              {activePillar.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="rounded-md border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <h3 className="text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
                    {sec.heading}
                  </h3>
                  <div className="mt-2 space-y-1.5">
                    {sec.content.map((line, i) => (
                      <p
                        key={i}
                        className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {activePillar.commonTrap && (
              <div className="mt-4 flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-900 dark:bg-amber-950/30">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                <p className="text-xs leading-relaxed text-amber-900 sm:text-sm dark:text-amber-200">
                  <strong>Common Trap: </strong>
                  {activePillar.commonTrap}
                </p>
              </div>
            )}
          </section>
        </div>
      )}

      {/* SUB-TAB 2 — Project Blueprint & Flagship Options */}
      {subTab === 'projects' && (
        <div key="projects" className="animate-fade-slide-in space-y-6">
          {/* Section A: Locked 2-Project Strategy */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section A — Locked 2-Project Strategy
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {LOCKED_TWO_PROJECT_STRATEGY.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {proj.title}
                    </h3>
                    <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {proj.timebox}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-slate-100">
                      Stack:{' '}
                    </strong>
                    {proj.stack}
                  </p>
                  <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-slate-100">
                      Guardrail:{' '}
                    </strong>
                    {proj.guardrail}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section B: 5-Step Build-Then-Scale Execution Loop */}
          <section className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section B — 5-Step Build-Then-Scale Execution Loop
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {BUILD_THEN_SCALE_LOOP.map((item) => (
                <div
                  key={item.step}
                  className="rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-xs font-semibold text-white">
                    {item.step}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section C: 3 Flagship Project Candidates */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Rocket className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                  Section C — 3 Flagship Project Candidates
                </h2>
              </div>
              {lockedFlagshipId && (
                <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <Lock className="h-3 w-3" />
                  Flagship Locked
                </span>
              )}
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {FLAGSHIP_CANDIDATES.map((cand) => {
                const isLocked = lockedFlagshipId === cand.id
                const badgeClasses =
                  cand.badgeTone === 'indigo'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : cand.badgeTone === 'emerald'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'

                return (
                  <div
                    key={cand.id}
                    className={`flex flex-col justify-between rounded-lg border bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 ${
                      isLocked
                        ? 'border-emerald-400 ring-1 ring-emerald-400/50 dark:border-emerald-500'
                        : 'border-slate-200/80 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${badgeClasses}`}
                      >
                        {cand.badge}
                      </span>
                      <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
                        {cand.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {cand.subtitle}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {cand.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectFlagship(cand.id)}
                      aria-pressed={isLocked}
                      className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                        isLocked
                          ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
                          : 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/15 hover:bg-emerald-700'
                      }`}
                    >
                      {isLocked ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Locked as My Flagship</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" />
                          <span>Lock as My Flagship</span>
                        </>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import {
  AlertTriangle,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Globe,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react'
import {
  CRITICAL_WARNINGS,
  CTO_TESTS_CARDS,
  HIDDEN_STARTUP_TRAPS,
  HIRING_WINDOWS_TIMELINE,
  INTERNSHIP_CRACKING_STEPS,
  KEYWORD_TACTICS,
  OFFICIAL_PORTALS,
  REWARDED_IN_2026,
  SELECTION_GATES,
  STACK_COMPARISON_TABLE,
  STARTUP_HIRING_BAR_PARTS,
  THREE_REAL_DIFFERENCES,
} from '#/data/hiringPlaybookData'

type HiringSubTab = 'cto-resume' | 'portals-windows' | 'startups-mncs'

interface HiringPlaybookViewProps {
  portalReadyIds: string[]
  onTogglePortalReady: (portalId: string) => void
}

export function HiringPlaybookView({
  portalReadyIds,
  onTogglePortalReady,
}: HiringPlaybookViewProps) {
  const [subTab, setSubTab] = useState<HiringSubTab>('cto-resume')

  const readyCount = OFFICIAL_PORTALS.filter((p) =>
    portalReadyIds.includes(p.id),
  ).length

  return (
    <div className="animate-fade-slide-in space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200/80 pb-5 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Career Knowledge Base · Page 3
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          Hiring Playbook & Portals
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Startup CTO bar, resume anti-fluff rules, mass-recruiter gates, official portals checklist, and early-career red flags.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div
        role="tablist"
        aria-label="Hiring Playbook sections"
        className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200/80 bg-slate-100/70 p-1 dark:border-slate-800 dark:bg-slate-900/70"
      >
        {[
          {
            id: 'cto-resume' as const,
            label: 'Startup CTO Bar & Resume Rules',
            icon: Briefcase,
          },
          {
            id: 'portals-windows' as const,
            label: 'Mass Recruiters & Official Portals',
            icon: Globe,
          },
          {
            id: 'startups-mncs' as const,
            label: 'Startups vs MNCs & Red Flags',
            icon: ShieldAlert,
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
                  : 'border-transparent text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* SUB-TAB 1 — Startup CTO Bar & Resume Rules */}
      {subTab === 'cto-resume' && (
        <div key="cto-resume" className="animate-fade-slide-in space-y-6">
          {/* Section A: What Startup CTOs Actually Test */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section A — What Startup CTOs Actually Test
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {CTO_TESTS_CARDS.map((card) => (
                <div
                  key={card.number}
                  className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-50 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {card.number}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section B: Two Critical Warnings */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section B — Two Critical Warnings
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {CRITICAL_WARNINGS.map((warn) => {
                const isAmber = warn.tone === 'amber'
                return (
                  <div
                    key={warn.id}
                    className={`rounded-lg border p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
                      isAmber
                        ? 'border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30'
                        : 'border-rose-200 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        className={`h-4 w-4 ${
                          isAmber
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      />
                      <h3
                        className={`text-sm font-semibold ${
                          isAmber
                            ? 'text-amber-900 dark:text-amber-200'
                            : 'text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        {warn.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                        isAmber
                          ? 'text-amber-900/90 dark:text-amber-200/90'
                          : 'text-rose-900/90 dark:text-rose-200/90'
                      }`}
                    >
                      {warn.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Section C: The 3-Part Startup Hiring Bar */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section C — The 3-Part Startup Hiring Bar
            </h2>
            <div className="space-y-4">
              {STARTUP_HIRING_BAR_PARTS.map((part) => (
                <div
                  key={part.part}
                  className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {part.part}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {part.title}
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {part.items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Section D: Smart Keyword Tactics Without Backfire */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section D — Smart Keyword Tactics Without Backfire
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {KEYWORD_TACTICS.map((tactic) => (
                <div
                  key={tactic.number}
                  className="rounded-lg border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                    {tactic.number}) {tactic.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {tactic.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section E: 4-Step Internship Cracking Playbook */}
          <section className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                Section E — 4-Step Internship Cracking Playbook
              </h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {INTERNSHIP_CRACKING_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-600 text-[11px] font-semibold text-white">
                      {s.step}
                    </span>
                    <h3 className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2 — Mass Recruiters, Official Portals & Contest Windows */}
      {subTab === 'portals-windows' && (
        <div key="portals-windows" className="animate-fade-slide-in space-y-6">
          {/* Section A: 2 Selection Gates */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section A — 2 Selection Gates
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {SELECTION_GATES.map((g) => (
                <div
                  key={g.gate}
                  className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {g.gate}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {g.title}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {g.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Section B: 5 Official Portals Checklist */}
          <section className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5 dark:border-slate-800">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Section B — 5 Official Portals Checklist (Zero Third-Party Fees)
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Click each portal once your profile is registered and verified.
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold ${
                  readyCount === OFFICIAL_PORTALS.length
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-emerald-200/80 bg-emerald-50/60 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {readyCount}/{OFFICIAL_PORTALS.length} Ready
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {OFFICIAL_PORTALS.map((portal, index) => {
                const checked = portalReadyIds.includes(portal.id)
                return (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => onTogglePortalReady(portal.id)}
                    aria-pressed={checked}
                    className={`flex w-full items-start justify-between gap-3 rounded-md border px-4 py-3 text-left transition-all duration-150 active:scale-[0.99] ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                        : 'border-slate-200 bg-slate-50/60 hover:border-emerald-200 hover:bg-emerald-50/30 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-emerald-800'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          checked
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3" />}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                          {index + 1}) {portal.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {portal.detail}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-medium ${
                        checked
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {checked ? 'Ready' : 'Pending'}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Section C: Key 2027–2028 Hiring Windows Timeline */}
          <section className="rounded-lg border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Section C — Key 2027–2028 Hiring Windows Timeline
              </h2>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HIRING_WINDOWS_TIMELINE.map((item) => (
                <div
                  key={item.event}
                  className="rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5 transition-all duration-200 hover:border-emerald-200/80 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <span className="inline-block rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {item.window}
                  </span>
                  <h3 className="mt-2 text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                    {item.event}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 3 — Startups vs MNCs, 2026 Reality & 5 Hidden Traps */}
      {subTab === 'startups-mncs' && (
        <div key="startups-mncs" className="animate-fade-slide-in space-y-6">
          {/* Section A: Stack Comparison Table */}
          <section className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Section A — Stack Comparison Table
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="px-4 py-3">Dimension</th>
                    <th className="px-4 py-3">
                      Option A: Java + Spring Boot + Cloud/AWS + Internship React
                    </th>
                    <th className="px-4 py-3">
                      Option B: TypeScript/Node + React/Next.js + Cloud
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {STACK_COMPARISON_TABLE.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-slate-100">
                        {row.dimension}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {row.optionA}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                        {row.optionB}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section B: 3 Real Differences Beyond the Language */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section B — 3 Real Differences Beyond the Language
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {THREE_REAL_DIFFERENCES.map((diff) => (
                <div
                  key={diff.number}
                  className="rounded-lg border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-50 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {diff.number}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {diff.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {diff.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section C: What Companies Reward in 2026 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
                Section C — What Companies Reward in 2026
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {REWARDED_IN_2026.map((card) => (
                <div
                  key={card.title}
                  className="rounded-lg border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section D: The 5 Hidden Traps of Early-Career Startups */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-slate-100">
              Section D — The 5 Hidden Traps of Early-Career Startups
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {HIDDEN_STARTUP_TRAPS.map((trap) => (
                <div
                  key={trap.number}
                  className={`rounded-lg border p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
                    trap.number <= 2
                      ? 'border-rose-200 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30'
                      : 'border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/30'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle
                      className={`h-4 w-4 ${
                        trap.number <= 2
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    />
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {trap.number}) {trap.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                    {trap.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import {
  AlertTriangle,
  Bot,
  Briefcase,
  Compass,
  FileCheck2,
  GitBranch,
  Globe,
  Layers,
  MessageSquare,
  ShieldAlert,
} from 'lucide-react'
import type { PlaybookSection, PlaybookSubTab } from '#/types/tracker'
import {
  DAILY_OPERATING_RHYTHM,
  DASHBOARD_WIDGETS_SPEC,
  DOCUMENT_HEADER,
  LOCKED_POSITIONING_SECTION,
  MASTER_BLUEPRINT_PHASES,
  PLAYBOOK_SECTIONS,
  TRACKER_DATA_BLUEPRINT,
} from '#/data/roadmapData'

const SUB_TABS: { id: PlaybookSubTab; label: string; icon: typeof Compass }[] = [
  { id: 'blueprint', label: 'Blueprint', icon: Compass },
  { id: 'cto-resume', label: 'CTO Bar & Resume Rules', icon: Briefcase },
  { id: 'no-ai-github', label: 'No-AI & GitHub Hygiene', icon: Bot },
  { id: 'outreach-portals', label: 'Outreach & Portals', icon: Globe },
  { id: 'red-flags', label: 'Red Flags', icon: ShieldAlert },
]

function RuleCard({
  section,
  icon: Icon,
  accent = 'slate',
}: {
  section: PlaybookSection
  icon: typeof Compass
  accent?: 'slate' | 'amber' | 'rose'
}) {
  const badgeClasses =
    accent === 'rose'
      ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900'
      : accent === 'amber'
        ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900'
        : 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-start gap-3">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border ${badgeClasses}`}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Section {section.code}
          </span>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {section.title}
          </h3>
        </div>
      </div>

      <ul className="space-y-3">
        {section.bullets.map((bullet, idx) => (
          <li
            key={idx}
            className="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
          >
            <div className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
              <div className="space-y-1.5">
                <p>
                  {bullet.label && (
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {bullet.label}:{' '}
                    </span>
                  )}
                  {bullet.text}
                </p>
                {bullet.subBullets && bullet.subBullets.length > 0 && (
                  <ul className="mt-1.5 space-y-1.5 border-l-2 border-slate-200 pl-3.5 dark:border-slate-700">
                    {bullet.subBullets.map((sub, subIdx) => (
                      <li
                        key={subIdx}
                        className="text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        {sub}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PlaybookView() {
  const [activeSubTab, setActiveSubTab] = useState<PlaybookSubTab>('blueprint')

  const getSection = (id: string) =>
    PLAYBOOK_SECTIONS.find((s) => s.id === id)!

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Single Source of Truth
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Playbook & Non-Negotiable Rules
            </h1>
          </div>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Owner: Arzoo Khan
          </span>
        </div>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {DOCUMENT_HEADER.subtitle}
        </p>
      </div>

      {/* Sub-tabs */}
      <div
        role="tablist"
        aria-label="Playbook sections"
        className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900/70"
      >
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon
          const active = activeSubTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-50 dark:ring-slate-700'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {activeSubTab === 'blueprint' && (
        <div className="space-y-6">
          {/* Document Intro Banner */}
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {DOCUMENT_HEADER.ownerLine}
            </p>
            <h2 className="mt-1.5 text-base font-semibold text-slate-900 dark:text-slate-100">
              Section 1: Master Career Blueprint & Strategic Positioning
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {DOCUMENT_HEADER.section1Intro}
            </p>
          </div>

          {/* 1.1 Master 3-Phase Career Blueprint Table */}
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                1.1 Master 3-Phase Career Blueprint
              </h3>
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
                  {MASTER_BLUEPRINT_PHASES.map((row) => (
                    <tr
                      key={row.phase}
                      className="align-top transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-slate-900 dark:text-slate-100">
                        {row.phase}
                      </td>
                      <td className="px-4 py-3.5 font-medium whitespace-nowrap text-slate-800 dark:text-slate-200">
                        {row.primaryGoal}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-slate-600 dark:text-slate-300">
                        {row.whatYouFocusOn}
                      </td>
                      <td className="px-4 py-3.5 leading-relaxed text-slate-600 dark:text-slate-300">
                        {row.constantsRunningUnderneath}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 1.2 Locked Positioning & Project Strategy */}
          <RuleCard section={LOCKED_POSITIONING_SECTION} icon={Layers} />

          {/* Daily 4-Hour Operating Rhythm */}
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4">
              <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Section 5 Operating Cadence
              </span>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Daily 4-Hour Operating Rhythm (Monday–Saturday; Sunday = Review, Refactor & Weekly Checkpoint)
              </h3>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {DAILY_OPERATING_RHYTHM.map((item) => (
                <div
                  key={item.block}
                  className="rounded-md border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {item.title}
                    </span>
                    <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6: Vercel Learning Tracker App — Dashboard & Data Blueprint */}
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4">
              <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                Section 6 Architecture Spec
              </span>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Vercel Learning Tracker App — Dashboard & Data Blueprint
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Use this exact structure when building and deploying your minimalist Learning Tracker web app on Vercel so every day of this document powers a live checklist, streak dashboard, and weekly progress report.
              </p>
            </div>

            <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
                    <th className="px-3.5 py-2.5">Entity / Field</th>
                    <th className="px-3.5 py-2.5">Type & Values</th>
                    <th className="px-3.5 py-2.5">Purpose in Vercel Dashboard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {TRACKER_DATA_BLUEPRINT.map((spec) => (
                    <tr key={spec.entity} className="align-top">
                      <td className="px-3.5 py-2.5 font-medium text-slate-900 dark:text-slate-100">
                        {spec.entity}
                      </td>
                      <td className="px-3.5 py-2.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                        {spec.typeAndValues}
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600 dark:text-slate-300">
                        {spec.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4">
              <h4 className="text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300">
                6.2 Dashboard Widgets & Weekly Report Metrics to Build
              </h4>
              <ul className="mt-2 space-y-1.5">
                {DASHBOARD_WIDGETS_SPEC.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'cto-resume' && (
        <div className="space-y-5">
          <RuleCard section={getSection('cto-bar')} icon={Briefcase} />
          <RuleCard section={getSection('golden-resume')} icon={FileCheck2} />
        </div>
      )}

      {activeSubTab === 'no-ai-github' && (
        <div className="space-y-5">
          <RuleCard
            section={getSection('ai-dependence')}
            icon={Bot}
            accent="amber"
          />
          <RuleCard section={getSection('github-standards')} icon={GitBranch} />
          <RuleCard section={getSection('spoken-comm')} icon={MessageSquare} />
        </div>
      )}

      {activeSubTab === 'outreach-portals' && (
        <div className="space-y-5">
          <RuleCard section={getSection('outreach-portals')} icon={Globe} />
        </div>
      )}

      {activeSubTab === 'red-flags' && (
        <div className="space-y-5">
          <RuleCard
            section={getSection('red-flags')}
            icon={AlertTriangle}
            accent="rose"
          />
        </div>
      )}
    </div>
  )
}

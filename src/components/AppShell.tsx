import { useRef, useState } from 'react'
import {
  BarChart3,
  BookOpen,
  CheckSquare,
  Compass,
  Download,
  FileText,
  FolderGit2,
  Layers,
  ListChecks,
  Map as MapIcon,
  Menu,
  Moon,
  Sun,
  Target,
  Terminal,
  Upload,
  Wrench,
  X,
} from 'lucide-react'
import type { NavTab } from '#/types/tracker'
import type { PendingReminderItem } from '#/utils/dayProgressHelpers'
import { NotificationBell } from '#/components/NotificationBell'

interface AppShellProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  darkMode: boolean
  onToggleDarkMode: () => void
  onExportJson: () => void
  onImportJson: (raw: string) => { ok: boolean; error?: string }
  projectsLiveCount: number
  pendingReminders: PendingReminderItem[]
  onSelectReminder: (item: PendingReminderItem) => void
  children: React.ReactNode
}

interface NavItem {
  id: NavTab
  label: string
  icon: typeof CheckSquare
  badge?: string
}

const DAILY_WORKSPACE_ITEMS: NavItem[] = [
  { id: 'tracker', label: 'Daily Tracker', icon: CheckSquare },
  { id: 'dashboard', label: 'Dashboard & Reports', icon: BarChart3 },
  { id: 'syllabus', label: 'Syllabus', icon: ListChecks },
  { id: 'roadmap', label: 'Roadmap', icon: MapIcon },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'resume', label: 'Resume Builder', icon: FileText },
]

const CAREER_KB_ITEMS: NavItem[] = [
  { id: 'blueprint', label: 'Career Blueprint & Tracks', icon: Compass },
  { id: 'ladder', label: 'Tech Stack Ladder', icon: Layers },
  { id: 'hiring', label: 'Hiring Playbook & Portals', icon: BookOpen },
  { id: 'pillars', label: 'Pillars & Projects', icon: Wrench },
]

const PERSONAL_ITEMS: NavItem[] = [
  { id: 'personal', label: 'Personal Goals', icon: Target },
]

export function AppShell({
  activeTab,
  onSelectTab,
  darkMode,
  onToggleDarkMode,
  onExportJson,
  onImportJson,
  projectsLiveCount,
  pendingReminders,
  onSelectReminder,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [importFeedback, setImportFeedback] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = onImportJson(reader.result)
        setImportFeedback(
          res.ok ? 'Backup imported successfully.' : (res.error ?? 'Import failed.'),
        )
        window.setTimeout(() => setImportFeedback(null), 3500)
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900">
              <Terminal className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                DevTrack
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Learning Tracker & Roadmap
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-4 p-3" aria-label="Main navigation">
          <div>
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              Daily Workspace
            </p>
            <div className="space-y-1">
              {DAILY_WORKSPACE_ITEMS.map((item) => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id)
                      setMobileOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-all duration-150 active:scale-[0.98] ${
                      active
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border border-transparent text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              Career Knowledge Base
            </p>
            <div className="space-y-1">
              {CAREER_KB_ITEMS.map((item) => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id)
                      setMobileOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-all duration-150 active:scale-[0.98] ${
                      active
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border border-transparent text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                          active
                            ? 'bg-white/15 text-white dark:bg-slate-900/15 dark:text-slate-900'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              Personal
            </p>
            <div className="space-y-1">
              {PERSONAL_ITEMS.map((item) => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.id)
                      setMobileOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium transition-all duration-150 active:scale-[0.98] ${
                      active
                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border border-transparent text-slate-600 hover:bg-emerald-50/70 hover:text-emerald-700 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>
      </div>

      {/* Sidebar Footer: Status + Backup + Theme */}
      <div className="space-y-3 border-t border-slate-200 p-3 dark:border-slate-800">
        <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
            <span>Phase 1 Active</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {projectsLiveCount}/2 Live
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            4h/day commitment · No-AI DSA
          </p>
        </div>

        {importFeedback && (
          <p className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {importFeedback}
          </p>
        )}

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="flex w-full items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          {darkMode ? (
            <Sun className="h-3.5 w-3.5" />
          ) : (
            <Moon className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50/80 text-[#0f172a] print:min-h-0 print:bg-white dark:bg-slate-950 dark:text-slate-100">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 print:hidden lg:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            DevTrack
          </span>
        </div>
        <div className="flex items-center gap-2">
          <NotificationBell
            reminders={pendingReminders}
            onSelectReminder={onSelectReminder}
          />
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Toggle dark mode"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Desktop Persistent Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-slate-200 bg-white print:hidden lg:block dark:border-slate-800 dark:bg-slate-900">
          {sidebarContent}
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {/* Desktop Top Utility Bar */}
          <div className="sticky top-0 z-20 hidden items-center justify-end gap-2 border-b border-slate-200/80 bg-white/90 px-6 py-2.5 backdrop-blur-xs print:hidden lg:flex dark:border-slate-800 dark:bg-slate-900/90">
            <NotificationBell
              reminders={pendingReminders}
              onSelectReminder={onSelectReminder}
            />
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Toggle dark mode"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>

          <div className="mx-auto max-w-6xl px-4 py-6 print:m-0 print:max-w-none print:p-0 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

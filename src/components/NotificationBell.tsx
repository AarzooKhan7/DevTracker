import { useEffect, useMemo, useRef, useState } from 'react'
import { Bell, CheckCircle2, ChevronRight } from 'lucide-react'
import type { PendingReminderItem } from '#/utils/dayProgressHelpers'

interface NotificationBellProps {
  reminders: PendingReminderItem[]
  onSelectReminder: (item: PendingReminderItem) => void
}

export function NotificationBell({
  reminders,
  onSelectReminder,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const hasOverdue = useMemo(
    () => reminders.some((r) => r.isOverdue),
    [reminders],
  )

  const grouped = useMemo(() => {
    const map = new Map<string, PendingReminderItem[]>()
    for (const item of reminders) {
      const list = map.get(item.sectionGroup) ?? []
      list.push(item)
      map.set(item.sectionGroup, list)
    }
    return Array.from(map.entries())
  }, [reminders])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Pending task reminders"
        aria-expanded={open}
        className="relative inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.96] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        <Bell className="h-4 w-4" />
        {reminders.length > 0 ? (
          <span
            className={`absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-semibold text-white shadow-xs ${
              hasOverdue ? 'animate-pulse' : ''
            }`}
          >
            {reminders.length > 99 ? '99+' : reminders.length}
          </span>
        ) : (
          <span
            className="absolute top-1 right-1 h-2 w-2 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Pending Reminders"
          className="animate-fade-slide-in absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg sm:w-96 dark:border-slate-700 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="border-b border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Pending Reminders
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  reminders.length > 0
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                }`}
              >
                {reminders.length} left
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Complete these tasks to unlock the next day.
            </p>
          </div>

          {/* Body */}
          {reminders.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <CheckCircle2 className="h-7 w-7 text-emerald-500" />
              <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                All caught up! Next day is unlocked and ready.
              </p>
            </div>
          ) : (
            <div className="max-h-96 divide-y divide-slate-200 overflow-y-auto dark:divide-slate-800">
              {grouped.map(([groupName, items]) => (
                <div key={groupName} className="p-2.5">
                  <p className="px-2 pb-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                    {groupName} ({items.length})
                  </p>
                  <div className="space-y-1">
                    {items.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => {
                          onSelectReminder(item)
                          setOpen(false)
                        }}
                        className="flex w-full items-start justify-between gap-2 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-emerald-50/70 dark:hover:bg-slate-800/70"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                              Day {item.dayNumber} · {item.dateLabel}
                            </span>
                            {item.isOverdue && (
                              <span className="rounded bg-amber-100 px-1 py-0.5 text-[9px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                                Overdue
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                            {item.title}
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">
                            Not completed yet — finish to unlock next day
                          </p>
                        </div>
                        <ChevronRight className="mt-2 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </button>
                    ))}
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

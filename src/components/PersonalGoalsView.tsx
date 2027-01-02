import { useMemo, useRef, useState } from 'react'
import {
  Check,
  Flame,
  ImagePlus,
  Pencil,
  Plus,
  Sparkles,
  Target,
  Trash2,
  X,
} from 'lucide-react'
import type { PersonalGoalItem } from '#/hooks/usePersonalGoalsStore'
import {
  getLocalDateKey,
  getPillarStreak,
  usePersonalGoalsStore,
} from '#/hooks/usePersonalGoalsStore'

const CURATED_QUOTES = [
  'Get busy living, or get busy dying.',
  'Funded by execution. Sustained by balance.',
  'Discipline > impulse spending. Build quietly.',
  'Consistent daily output compounds faster than bursts.',
]

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}

function GoalVisualHeader({
  goal,
  onSaveImageUrl,
}: {
  goal: PersonalGoalItem
  onSaveImageUrl: (url: string) => void
}) {
  const [editingImage, setEditingImage] = useState(false)
  const [urlDraft, setUrlDraft] = useState(goal.customImageUrl)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSaveImageUrl(reader.result)
        setUrlDraft(reader.result)
        setEditingImage(false)
      }
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const defaultPhotoSrc =
    goal.visualType === 'iphone'
      ? '/goals/iphone-17-white.webp'
      : goal.visualType === 'macbook'
        ? '/goals/macbook-air-m5.jpg'
        : ''

  const activeImageSrc = goal.customImageUrl.trim() || defaultPhotoSrc

  return (
    <div className="group relative h-52 w-full overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
      {activeImageSrc ? (
        <div className="flex h-full w-full items-center justify-center bg-slate-50/70 p-3 dark:bg-slate-900/60">
          <img
            src={activeImageSrc}
            alt={goal.title}
            className="h-full w-full rounded-xl bg-white object-contain p-4 shadow-xs transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : goal.visualType === 'vault' ? (
        /* Built-in Black / Emerald Vault Metric Card with Rising Sparkline */
        <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-emerald-300 uppercase">
              Reserve Vault
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Liquid Cash
            </span>
          </div>

          <div>
            <p className="text-3xl font-bold tracking-tight text-white">
              {formatInr(goal.targetAmount)}+
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-300/90">
              Safety &amp; Freedom Capital Target
            </p>
          </div>

          {/* Rising Bar Sparkline */}
          <div className="flex h-8 items-end gap-1.5">
            {[22, 34, 30, 48, 56, 65, 78, 88, 100].map((pct, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-xs bg-emerald-500/75 transition-all duration-300 group-hover:bg-emerald-400"
                style={{ height: `${pct}%` }}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Custom Goal Default Visual */
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-emerald-400">
          <Target className="h-10 w-10 opacity-85" />
          <span className="mt-2 text-xs font-medium tracking-wider text-slate-300 uppercase">
            2027 Milestone
          </span>
        </div>
      )}

      {/* Hover Action: Upload / Paste Custom Image URL */}
      <div className="absolute right-2.5 bottom-2.5 flex items-center gap-1.5 opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
        <button
          type="button"
          onClick={() => {
            setUrlDraft(goal.customImageUrl)
            setEditingImage((prev) => !prev)
          }}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-colors hover:bg-emerald-600"
        >
          <ImagePlus className="h-3.5 w-3.5" />
          Change Image / Paste URL
        </button>
      </div>

      {/* Inline Image URL / Upload Popover */}
      {editingImage && (
        <div className="absolute inset-0 z-20 flex flex-col justify-center gap-2.5 bg-slate-950/95 p-4 backdrop-blur-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white">
              Custom Product Image
            </span>
            <button
              type="button"
              onClick={() => setEditingImage(false)}
              className="rounded p-1 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <input
            type="text"
            placeholder="Paste image URL (https://...)"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            className="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onSaveImageUrl(urlDraft.trim())
                setEditingImage(false)
              }}
              className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700"
            >
              Save URL
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              Upload File
            </button>
            {goal.customImageUrl && (
              <button
                type="button"
                onClick={() => {
                  onSaveImageUrl('')
                  setUrlDraft('')
                  setEditingImage(false)
                }}
                className="ml-auto text-xs text-rose-400 hover:underline"
              >
                Reset Visual
              </button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      )}
    </div>
  )
}

export function PersonalGoalsView() {
  const {
    state,
    updateQuote,
    updateGoal,
    addSavedAmount,
    addGoal,
    deleteGoal,
    toggleBalancePillarToday,
  } = usePersonalGoalsStore()

  const [editingQuote, setEditingQuote] = useState(false)
  const [quoteDraft, setQuoteDraft] = useState(state.quote)
  const [customAddAmounts, setCustomAddAmounts] = useState<
    Record<string, string>
  >({})

  const [showAddModal, setShowAddModal] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')
  const [newTarget, setNewTarget] = useState('50000')
  const [newDate, setNewDate] = useState('Q4 2027')
  const [newImageUrl, setNewImageUrl] = useState('')
  const [newNote, setNewNote] = useState('')

  const todayKey = getLocalDateKey()

  const capitalTotals = useMemo(() => {
    const target = state.goals.reduce((acc, g) => acc + g.targetAmount, 0)
    const saved = state.goals.reduce((acc, g) => acc + g.savedAmount, 0)
    const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0
    return { target, saved, pct }
  }, [state.goals])

  const pillarsDoneToday = useMemo(
    () =>
      state.balancePillars.filter((p) => p.checkedDates.includes(todayKey))
        .length,
    [state.balancePillars, todayKey],
  )

  const handleCycleQuote = () => {
    const idx = CURATED_QUOTES.indexOf(state.quote)
    const next = CURATED_QUOTES[(idx + 1) % CURATED_QUOTES.length]
    updateQuote(next)
    setQuoteDraft(next)
  }

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    addGoal({
      title: newTitle,
      subtitle: newSubtitle,
      targetAmount: Number(newTarget) || 0,
      targetDate: newDate,
      customImageUrl: newImageUrl,
      note: newNote,
    })
    setNewTitle('')
    setNewSubtitle('')
    setNewTarget('50000')
    setNewDate('Q4 2027')
    setNewImageUrl('')
    setNewNote('')
    setShowAddModal(false)
  }

  return (
    <div className="animate-fade-slide-in space-y-7">
      {/* 1. HERO HEADER: 2027 PERSONAL VISION BOARD */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
              2027 Personal Vision Board
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Personal Goals — 2027
            </h1>
            <p className="mt-1 text-sm italic text-slate-500 dark:text-slate-400">
              &ldquo;Funded by execution. Sustained by balance.&rdquo;
            </p>
          </div>

          {/* Clickable / Editable Quote Pill */}
          <div className="flex items-center gap-1.5">
            {editingQuote ? (
              <div className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 dark:border-emerald-800/60 dark:bg-emerald-950/40">
                <input
                  type="text"
                  value={quoteDraft}
                  onChange={(e) => setQuoteDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      updateQuote(quoteDraft.trim() || state.quote)
                      setEditingQuote(false)
                    }
                  }}
                  className="w-56 bg-transparent text-xs font-medium text-emerald-800 focus:outline-none dark:text-emerald-200"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateQuote(quoteDraft.trim() || state.quote)
                    setEditingQuote(false)
                  }}
                  className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white"
                >
                  Save
                </button>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-medium text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                <button
                  type="button"
                  onClick={handleCycleQuote}
                  title="Click to cycle reminder quote"
                  className="inline-flex items-center gap-1.5 text-left transition-opacity hover:opacity-80"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>&ldquo;{state.quote}&rdquo;</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuoteDraft(state.quote)
                    setEditingQuote(true)
                  }}
                  aria-label="Edit reminder quote"
                  className="ml-1 rounded p-0.5 text-emerald-600 hover:bg-emerald-100 dark:text-emerald-400 dark:hover:bg-emerald-900/50"
                >
                  <Pencil className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Live Total Capital Progress Bar */}
        <div className="mt-6 rounded-lg border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
              Total Capital Progress
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-slate-900 dark:text-slate-50">
                {formatInr(capitalTotals.saved)}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                / {formatInr(capitalTotals.target)} ({capitalTotals.pct}%)
              </span>
            </div>
          </div>
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-500"
              style={{ width: `${capitalTotals.pct}%` }}
            />
          </div>
        </div>
      </section>

      {/* 2. THE 3 CORE VISION BOARD CARDS (+ ANY CUSTOM GOALS) */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {state.goals.map((goal) => {
          const pct =
            goal.targetAmount > 0
              ? Math.min(
                  100,
                  Math.round((goal.savedAmount / goal.targetAmount) * 100),
                )
              : 0
          const remaining = Math.max(0, goal.targetAmount - goal.savedAmount)
          const completed = goal.targetAmount > 0 && goal.savedAmount >= goal.targetAmount

          return (
            <article
              key={goal.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-all duration-200 hover:border-emerald-200/80 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800/70"
            >
              <GoalVisualHeader
                goal={goal}
                onSaveImageUrl={(url) =>
                  updateGoal(goal.id, { customImageUrl: url })
                }
              />

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                {/* Title & Subtitle */}
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                        {goal.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {goal.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={goal.targetDate}
                        onChange={(e) =>
                          updateGoal(goal.id, { targetDate: e.target.value })
                        }
                        aria-label={`${goal.title} target date`}
                        className="w-20 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-center text-[11px] font-medium text-slate-600 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      />
                      {!goal.isCore && (
                        <button
                          type="button"
                          onClick={() => deleteGoal(goal.id)}
                          aria-label={`Delete ${goal.title}`}
                          className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {formatInr(goal.savedAmount)} saved
                      </span>
                      <span
                        className={`font-semibold ${
                          completed
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-500 ease-out dark:bg-emerald-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {completed
                        ? 'Target funded — ready to execute.'
                        : `${formatInr(remaining)} remaining`}
                    </p>
                  </div>
                </div>

                {/* Editable Target & Saved Controls */}
                <div className="space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="block">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Target (₹)
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={goal.targetAmount}
                        onChange={(e) =>
                          updateGoal(goal.id, {
                            targetAmount: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50/70 px-2.5 py-1 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Saved (₹)
                      </span>
                      <input
                        type="number"
                        min={0}
                        value={goal.savedAmount}
                        onChange={(e) =>
                          updateGoal(goal.id, {
                            savedAmount: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50/70 px-2.5 py-1 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>
                  </div>

                  {/* Quick Add Buttons + Custom Amount */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => addSavedAmount(goal.id, 5000)}
                      className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
                    >
                      + ₹5,000
                    </button>
                    <button
                      type="button"
                      onClick={() => addSavedAmount(goal.id, 10000)}
                      className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
                    >
                      + ₹10,000
                    </button>
                    <div className="ml-auto flex items-center gap-1">
                      <input
                        type="number"
                        min={1}
                        placeholder="Custom ₹"
                        value={customAddAmounts[goal.id] ?? ''}
                        onChange={(e) =>
                          setCustomAddAmounts((prev) => ({
                            ...prev,
                            [goal.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault()
                            const amt = Number(customAddAmounts[goal.id] ?? 0)
                            if (amt > 0) {
                              addSavedAmount(goal.id, amt)
                              setCustomAddAmounts((prev) => ({
                                ...prev,
                                [goal.id]: '',
                              }))
                            }
                          }
                        }}
                        className="w-20 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const amt = Number(customAddAmounts[goal.id] ?? 0)
                          if (amt > 0) {
                            addSavedAmount(goal.id, amt)
                            setCustomAddAmounts((prev) => ({
                              ...prev,
                              [goal.id]: '',
                            }))
                          }
                        }}
                        className="rounded-md bg-emerald-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Motivation Note */}
                  <input
                    type="text"
                    value={goal.note}
                    placeholder="Add motivation note..."
                    onChange={(e) =>
                      updateGoal(goal.id, { note: e.target.value })
                    }
                    className="w-full rounded-md border border-slate-200/80 bg-slate-50/50 px-2.5 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:focus:bg-slate-800"
                  />
                </div>
              </div>
            </article>
          )
        })}
      </section>

      {/* 3. "THE CORE ART: BALANCE" DAILY COMPASS */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.05)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              The Art of Balance — Daily Non-Negotiables
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Hitting 2027 capital &amp; career targets requires balancing every pillar without burning out.
            </p>
          </div>
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            {pillarsDoneToday} / {state.balancePillars.length} done today
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {state.balancePillars.map((pillar) => {
            const checkedToday = pillar.checkedDates.includes(todayKey)
            const streak = getPillarStreak(pillar.checkedDates)
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => toggleBalancePillarToday(pillar.id)}
                className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-all duration-150 active:scale-[0.99] ${
                  checkedToday
                    ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-slate-200/80 bg-slate-50/50 hover:border-emerald-200 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-emerald-800/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-sm font-semibold ${
                      checkedToday
                        ? 'text-emerald-900 dark:text-emerald-100'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {pillar.title}
                  </span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      checkedToday
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                    }`}
                  >
                    {checkedToday && <Check className="h-3.5 w-3.5" />}
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>

                <div className="mt-3 flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <Flame
                    className={`h-3.5 w-3.5 ${
                      streak > 0
                        ? 'text-amber-500'
                        : 'text-slate-400 dark:text-slate-600'
                    }`}
                  />
                  <span>
                    {streak} {streak === 1 ? 'day' : 'days'} streak
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Bottom Right: + Add Goal / Vision Item */}
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => setShowAddModal((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98] dark:bg-emerald-500 dark:hover:bg-emerald-600"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Goal / Vision Item
          </button>
        </div>

        {showAddModal && (
          <form
            onSubmit={handleCreateGoal}
            className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-200">
                New Personal Goal
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Goal title (e.g., Studio Desk Setup)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="text"
                placeholder="Funding source / subtitle"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="number"
                min={0}
                placeholder="Target amount (₹)"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="text"
                placeholder="Target date (e.g., Q4 2027)"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="text"
                placeholder="Image URL (optional)"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <input
                type="text"
                placeholder="Motivation note"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-md bg-emerald-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
              >
                Save Goal
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}

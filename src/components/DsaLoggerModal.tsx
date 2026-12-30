import { useState } from 'react'
import { X } from 'lucide-react'
import type { DsaProblemLog } from '#/types/tracker'

const DSA_PATTERNS = [
  'Arrays & Hashing',
  'Two Pointers',
  'Sliding Window',
  'Binary Search',
  'Linked Lists',
  'Stacks & Queues',
  'Trees & BST',
  'Recursion & Backtracking',
  'Heaps / PriorityQueue',
  'Greedy',
  'Graphs',
  '1D/2D Dynamic Programming',
  'Java Collections / Warm-up',
]

interface DsaLoggerModalProps {
  dayNumber: number
  isOpen: boolean
  onClose: () => void
  onSave: (problem: Omit<DsaProblemLog, 'id'>) => void
}

export function DsaLoggerModal({
  dayNumber,
  isOpen,
  onClose,
  onSave,
}: DsaLoggerModalProps) {
  const [problemName, setProblemName] = useState('')
  const [pattern, setPattern] = useState(
    dayNumber <= 14
      ? 'Java Collections / Warm-up'
      : dayNumber <= 21
        ? 'Arrays & Hashing'
        : dayNumber <= 23
          ? 'Two Pointers'
          : 'Sliding Window',
  )
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium')
  const [timeTakenMins, setTimeTakenMins] = useState(25)
  const [solvedCold, setSolvedCold] = useState(true)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = problemName.trim()
    if (!trimmed) return

    onSave({
      dayNumber,
      problemName: trimmed,
      pattern,
      difficulty,
      timeTakenMins: Math.max(1, Number(timeTakenMins) || 20),
      solvedCold,
      needsRevision: !solvedCold,
      date: new Date().toISOString().slice(0, 10),
    })

    setProblemName('')
    setTimeTakenMins(25)
    setSolvedCold(true)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dsa-modal-title"
    >
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
          <div>
            <h3
              id="dsa-modal-title"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Log DSA Problem (Day {dayNumber})
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Problems not solved cold are automatically flagged for revision.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label
              htmlFor="dsa-problem-name"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Problem Name
            </label>
            <input
              id="dsa-problem-name"
              type="text"
              required
              autoFocus
              value={problemName}
              onChange={(e) => setProblemName(e.target.value)}
              placeholder="e.g., Group Anagrams"
              className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="dsa-pattern"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Pattern
              </label>
              <select
                id="dsa-pattern"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {DSA_PATTERNS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="dsa-difficulty"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Difficulty
              </label>
              <select
                id="dsa-difficulty"
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as 'Easy' | 'Medium' | 'Hard')
                }
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="dsa-time"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Time Taken (mins)
              </label>
              <input
                id="dsa-time"
                type="number"
                min={1}
                max={240}
                value={timeTakenMins}
                onChange={(e) => setTimeTakenMins(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={() => setSolvedCold((prev) => !prev)}
                aria-pressed={solvedCold}
                className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                  solvedCold
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-200'
                }`}
              >
                {solvedCold ? 'Solved Cold (No AI/Hints)' : 'Used Hints / Revision'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-emerald-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 active:scale-[0.98]"
            >
              Save Problem
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

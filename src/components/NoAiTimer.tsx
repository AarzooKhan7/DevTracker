import { useEffect, useRef, useState } from 'react'
import { Bell, Pause, Play, RotateCcw, ShieldCheck } from 'lucide-react'

const PRESET_MINUTES = [15, 20, 30, 45, 60]

interface NoAiTimerProps {
  durationMins: number
  onChangeDurationMins: (mins: number) => void
  noAiVerified: boolean
  onToggleVerified: (verified: boolean) => void
}

function playCompletionPing() {
  try {
    const AudioCtx = window.AudioContext
    const ctx = new AudioCtx()
    const now = ctx.currentTime

    // Two clean, gentle chimes
    ;[0, 0.22].forEach((offset) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(offset === 0 ? 784 : 1046.5, now + offset)
      gain.gain.setValueAtTime(0.001, now + offset)
      gain.gain.exponentialRampToValueAtTime(0.14, now + offset + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.25)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + offset)
      osc.stop(now + offset + 0.26)
    })
  } catch {
    // Ignore audio errors in restricted environments
  }
}

export function NoAiTimer({
  durationMins,
  onChangeDurationMins,
  noAiVerified,
  onToggleVerified,
}: NoAiTimerProps) {
  const totalSeconds = Math.max(1, durationMins) * 60
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [customInput, setCustomInput] = useState(String(durationMins))
  const pingedRef = useRef(false)

  // Sync secondsLeft when durationMins changes while not running
  useEffect(() => {
    setCustomInput(String(durationMins))
    if (!running) {
      setSecondsLeft(Math.max(1, durationMins) * 60)
      setFinished(false)
      pingedRef.current = false
    }
  }, [durationMins, running])

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          setFinished(true)
          if (!pingedRef.current) {
            pingedRef.current = true
            playCompletionPing()
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const secs = String(secondsLeft % 60).padStart(2, '0')
  const elapsedPct =
    totalSeconds > 0
      ? Math.min(
          100,
          Math.max(0, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100)),
        )
      : 0

  const handleReset = () => {
    setRunning(false)
    setFinished(false)
    pingedRef.current = false
    setSecondsLeft(totalSeconds)
  }

  const handleSelectPreset = (preset: number) => {
    if (running) return
    setFinished(false)
    pingedRef.current = false
    onChangeDurationMins(preset)
    setSecondsLeft(preset * 60)
  }

  const handleApplyCustom = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (running) return
    const parsed = Number(customInput)
    if (!Number.isFinite(parsed)) return
    const clamped = Math.max(1, Math.min(180, Math.round(parsed)))
    setCustomInput(String(clamped))
    setFinished(false)
    pingedRef.current = false
    onChangeDurationMins(clamped)
    setSecondsLeft(clamped * 60)
  }

  return (
    <div
      className={`rounded-md border p-3.5 transition-all duration-200 ${
        finished
          ? 'border-emerald-300 bg-emerald-50/70 shadow-xs dark:border-emerald-800 dark:bg-emerald-950/30'
          : 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/60'
      }`}
    >
      {/* Header & Main Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            {running && (
              <span
                className="h-2 w-2 animate-pulse rounded-full bg-emerald-600 dark:bg-emerald-400"
                aria-hidden="true"
              />
            )}
            <p className="text-[11px] font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-300">
              NO-AI STRUGGLE TIMER
            </p>
            <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
              {durationMins} min
            </span>
          </div>

          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {mins}:{secs}
            </span>
            {finished && (
              <span className="inline-flex animate-pulse items-center gap-1 rounded border border-emerald-200 bg-emerald-100 px-1.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                <Bell className="h-3 w-3" />
                Time&apos;s up!
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {!running ? (
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) {
                  setFinished(false)
                  pingedRef.current = false
                  setSecondsLeft(totalSeconds)
                }
                setRunning(true)
              }}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/20 active:scale-[0.98]"
            >
              <Play className="h-3 w-3" />
              <span>Start</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRunning(false)}
              className="inline-flex items-center gap-1 rounded-md bg-amber-500 px-2.5 py-1.5 text-xs font-medium text-white shadow-sm transition-all duration-150 hover:bg-amber-600 active:scale-[0.98]"
            >
              <Pause className="h-3 w-3" />
              <span>Pause</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset No-AI timer"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-800 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Sleek Countdown Progress Bar */}
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            finished
              ? 'bg-emerald-500 dark:bg-emerald-400'
              : 'bg-emerald-600 dark:bg-emerald-400'
          }`}
          style={{ width: `${elapsedPct}%` }}
        />
      </div>

      {/* Compact Duration Presets & Custom Input */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          {PRESET_MINUTES.map((preset) => {
            const active = durationMins === preset
            return (
              <button
                key={preset}
                type="button"
                disabled={running}
                onClick={() => handleSelectPreset(preset)}
                className={`rounded border px-2 py-0.5 text-[11px] font-medium transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${
                  active
                    ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {preset}m
              </button>
            )
          })}
        </div>

        <form
          onSubmit={handleApplyCustom}
          className="flex items-center gap-1"
        >
          <input
            type="number"
            min={1}
            max={180}
            disabled={running}
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            aria-label="Custom timer minutes"
            className="w-12 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-center text-[11px] text-slate-900 focus:border-emerald-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            min
          </span>
          <button
            type="submit"
            disabled={running}
            className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Set
          </button>
        </form>
      </div>

      {/* Verified Toggle */}
      <div className="mt-2.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onToggleVerified(!noAiVerified)}
          aria-pressed={noAiVerified}
          className={`flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.99] ${
            noAiVerified
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              : finished
                ? 'border-emerald-300 bg-emerald-50/60 text-emerald-800 ring-1 ring-emerald-300/60 dark:border-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-200'
                : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>No-AI Struggle Verified</span>
          </span>
          <span>
            {noAiVerified
              ? 'Verified'
              : finished
                ? 'Tap to Verify'
                : 'Mark Verified'}
          </span>
        </button>
      </div>
    </div>
  )
}

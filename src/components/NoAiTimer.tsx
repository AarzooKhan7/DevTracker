import { useEffect, useRef, useState } from 'react'
import { Bell, Pause, Play, RotateCcw, ShieldCheck } from 'lucide-react'

const TWENTY_MINUTES_SEC = 20 * 60

interface NoAiTimerProps {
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

export function NoAiTimer({ noAiVerified, onToggleVerified }: NoAiTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(TWENTY_MINUTES_SEC)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const pingedRef = useRef(false)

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

  const handleReset = () => {
    setRunning(false)
    setFinished(false)
    pingedRef.current = false
    setSecondsLeft(TWENTY_MINUTES_SEC)
  }

  return (
    <div
      className={`rounded-md border p-3 transition-colors ${
        finished
          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
          : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
            20-Min No-AI Struggle Timer
          </p>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-mono text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {mins}:{secs}
            </span>
            {finished && (
              <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-medium text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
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
                if (secondsLeft === 0) handleReset()
                setRunning(true)
              }}
              className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
            >
              <Play className="h-3 w-3" />
              <span>Start</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRunning(false)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Pause className="h-3 w-3" />
              <span>Pause</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset 20-minute timer"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="mt-2.5 border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onToggleVerified(!noAiVerified)}
          aria-pressed={noAiVerified}
          className={`flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
            noAiVerified
              ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>20-Min No-AI Verified</span>
          </span>
          <span>{noAiVerified ? 'Verified' : 'Mark Verified'}</span>
        </button>
      </div>
    </div>
  )
}

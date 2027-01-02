import { useCallback, useEffect, useState } from 'react'
import type {
  CustomDayTask,
  DayProgress,
  DsaProblemLog,
  FlagshipOptionId,
  TaskBlock,
  TrackerState,
} from '#/types/tracker'

import {
  SYLLABUS_STORAGE_KEY,
  SYLLABUS_UPDATED_EVENT,
} from '#/hooks/useSyllabusStore'
import {
  PROJECT_IDEAS_STORAGE_KEY,
  PROJECTS_STORAGE_KEY,
  PROJECTS_UPDATED_EVENT,
} from '#/hooks/useProjectsStore'
import {
  ROADMAP_CUSTOM_STORAGE_KEY,
  ROADMAP_CUSTOM_UPDATED_EVENT,
} from '#/hooks/useRoadmapCustomStore'
import {
  RESUME_STORAGE_KEY,
  RESUME_UPDATED_EVENT,
} from '#/hooks/useResumeStore'
import {
  PERSONAL_GOALS_STORAGE_KEY,
  PERSONAL_GOALS_UPDATED_EVENT,
} from '#/hooks/usePersonalGoalsStore'

const STORAGE_KEY = 'devtrack_learning_tracker_v1'

export function createDefaultDayProgress(): DayProgress {
  return {
    completedTaskIds: [],
    customTasks: [],
    noAiVerified: false,
    hoursLogged: 0,
    githubCommitUrl: '',
    commWalkthroughDone: false,
    notes: '',
  }
}

const DEFAULT_STATE: TrackerState = {
  days: {},
  dsaLog: [],
  completedSyllabusTopicIds: [],
  project1Live: false,
  project2Live: false,
  darkMode: false,
  timerDurationMins: 20,
  portalReadyIds: [],
  lockedFlagshipId: null,
  strictSequentialMode: true,
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function sanitizeState(raw: unknown): TrackerState {
  if (!isRecord(raw)) return DEFAULT_STATE

  const days: Record<number, DayProgress> = {}
  if (isRecord(raw.days)) {
    for (const [key, val] of Object.entries(raw.days)) {
      const dayNum = Number(key)
      if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > 365 || !isRecord(val)) {
        continue
      }
      days[dayNum] = {
        completedTaskIds: Array.isArray(val.completedTaskIds)
          ? val.completedTaskIds.filter((id): id is string => typeof id === 'string')
          : [],
        customTasks: Array.isArray(val.customTasks)
          ? val.customTasks
              .filter((t): t is Record<string, unknown> => isRecord(t))
              .map((t): CustomDayTask => {
                const rawBlock = t.block
                const block: TaskBlock =
                  rawBlock === 'JS_TS' ||
                  rawBlock === 'JAVA' ||
                  rawBlock === 'DSA' ||
                  rawBlock === 'CORE_CS' ||
                  rawBlock === 'PROOF'
                    ? rawBlock
                    : rawBlock === 'A'
                      ? 'DSA'
                      : rawBlock === 'C'
                        ? 'CORE_CS'
                        : 'JS_TS'
                return {
                  id: typeof t.id === 'string' ? t.id : `custom-${Date.now()}`,
                  title: typeof t.title === 'string' ? t.title : '',
                  block,
                }
              })
              .filter((t) => t.title.trim().length > 0)
          : [],
        noAiVerified: Boolean(val.noAiVerified),
        hoursLogged:
          typeof val.hoursLogged === 'number' && Number.isFinite(val.hoursLogged)
            ? Math.max(0, Math.min(24, val.hoursLogged))
            : 0,
        githubCommitUrl: typeof val.githubCommitUrl === 'string' ? val.githubCommitUrl : '',
        commWalkthroughDone: Boolean(val.commWalkthroughDone),
        notes: typeof val.notes === 'string' ? val.notes : '',
      }
    }
  }

  const dsaLog: DsaProblemLog[] = Array.isArray(raw.dsaLog)
    ? raw.dsaLog
        .filter((item): item is Record<string, unknown> => isRecord(item))
        .map((item) => ({
          id: typeof item.id === 'string' ? item.id : crypto.randomUUID(),
          dayNumber: typeof item.dayNumber === 'number' ? item.dayNumber : 1,
          problemName: typeof item.problemName === 'string' ? item.problemName : '',
          pattern: typeof item.pattern === 'string' ? item.pattern : '',
          difficulty:
            item.difficulty === 'Easy' ||
            item.difficulty === 'Medium' ||
            item.difficulty === 'Hard'
              ? item.difficulty
              : 'Medium',
          timeTakenMins: typeof item.timeTakenMins === 'number' ? item.timeTakenMins : 0,
          solvedCold: Boolean(item.solvedCold),
          needsRevision: Boolean(item.needsRevision),
          date:
            typeof item.date === 'string'
              ? item.date
              : new Date().toISOString().slice(0, 10),
        }))
    : []

  const completedSyllabusTopicIds = Array.isArray(raw.completedSyllabusTopicIds)
    ? raw.completedSyllabusTopicIds.filter((id): id is string => typeof id === 'string')
    : []

  const timerDurationMins =
    typeof raw.timerDurationMins === 'number' &&
    Number.isFinite(raw.timerDurationMins)
      ? Math.max(1, Math.min(180, Math.round(raw.timerDurationMins)))
      : 20

  const portalReadyIds = Array.isArray(raw.portalReadyIds)
    ? raw.portalReadyIds.filter((id): id is string => typeof id === 'string')
    : []

  const lockedFlagshipId: FlagshipOptionId | null =
    raw.lockedFlagshipId === 'option-1' ||
    raw.lockedFlagshipId === 'option-2' ||
    raw.lockedFlagshipId === 'option-3'
      ? raw.lockedFlagshipId
      : null

  const strictSequentialMode =
    typeof raw.strictSequentialMode === 'boolean'
      ? raw.strictSequentialMode
      : true

  return {
    days,
    dsaLog,
    completedSyllabusTopicIds,
    project1Live: Boolean(raw.project1Live),
    project2Live: Boolean(raw.project2Live),
    darkMode: Boolean(raw.darkMode),
    timerDurationMins,
    portalReadyIds,
    lockedFlagshipId,
    strictSequentialMode,
  }
}

export function useTrackerStore() {
  const [state, setState] = useState<TrackerState>(DEFAULT_STATE)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        setState(sanitizeState(parsed))
      }
    } catch {
      // Ignore malformed storage and start with defaults
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated])

  useEffect(() => {
    if (!hydrated) return
    document.documentElement.classList.toggle('dark', state.darkMode)
  }, [state.darkMode, hydrated])

  const getDayProgress = useCallback(
    (dayNumber: number): DayProgress => {
      return state.days[dayNumber] ?? createDefaultDayProgress()
    },
    [state.days],
  )

  const toggleDayTask = useCallback((dayNumber: number, taskId: string) => {
    setState((prev) => {
      const current = prev.days[dayNumber] ?? createDefaultDayProgress()
      const exists = current.completedTaskIds.includes(taskId)
      const nextIds = exists
        ? current.completedTaskIds.filter((id) => id !== taskId)
        : [...current.completedTaskIds, taskId]

      return {
        ...prev,
        days: {
          ...prev.days,
          [dayNumber]: {
            ...current,
            completedTaskIds: nextIds,
          },
        },
      }
    })
  }, [])

  const updateDayProgress = useCallback(
    (dayNumber: number, patch: Partial<DayProgress>) => {
      setState((prev) => {
        const current = prev.days[dayNumber] ?? createDefaultDayProgress()
        return {
          ...prev,
          days: {
            ...prev.days,
            [dayNumber]: {
              ...current,
              ...patch,
            },
          },
        }
      })
    },
    [],
  )

  const addDsaProblem = useCallback((problem: Omit<DsaProblemLog, 'id'>) => {
    const newEntry: DsaProblemLog = {
      ...problem,
      id:
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    }
    setState((prev) => ({
      ...prev,
      dsaLog: [newEntry, ...prev.dsaLog],
    }))
  }, [])

  const updateDsaProblem = useCallback(
    (id: string, patch: Partial<DsaProblemLog>) => {
      setState((prev) => ({
        ...prev,
        dsaLog: prev.dsaLog.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      }))
    },
    [],
  )

  const deleteDsaProblem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      dsaLog: prev.dsaLog.filter((item) => item.id !== id),
    }))
  }, [])

  const addCustomDayTask = useCallback(
    (dayNumber: number, title: string, block: TaskBlock) => {
      const trimmed = title.trim()
      if (!trimmed) return
      const newTask: CustomDayTask = {
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? `custom-${crypto.randomUUID()}`
            : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: trimmed,
        block,
      }
      setState((prev) => {
        const current = prev.days[dayNumber] ?? createDefaultDayProgress()
        return {
          ...prev,
          days: {
            ...prev.days,
            [dayNumber]: {
              ...current,
              customTasks: [...current.customTasks, newTask],
            },
          },
        }
      })
    },
    [],
  )

  const deleteCustomDayTask = useCallback((dayNumber: number, taskId: string) => {
    setState((prev) => {
      const current = prev.days[dayNumber] ?? createDefaultDayProgress()
      return {
        ...prev,
        days: {
          ...prev.days,
          [dayNumber]: {
            ...current,
            customTasks: current.customTasks.filter((t) => t.id !== taskId),
            completedTaskIds: current.completedTaskIds.filter((id) => id !== taskId),
          },
        },
      }
    })
  }, [])

  const toggleSyllabusTopic = useCallback((topicId: string) => {
    setState((prev) => {
      const exists = prev.completedSyllabusTopicIds.includes(topicId)
      return {
        ...prev,
        completedSyllabusTopicIds: exists
          ? prev.completedSyllabusTopicIds.filter((id) => id !== topicId)
          : [...prev.completedSyllabusTopicIds, topicId],
      }
    })
  }, [])

  const toggleProject1Live = useCallback(() => {
    setState((prev) => ({ ...prev, project1Live: !prev.project1Live }))
  }, [])

  const toggleProject2Live = useCallback(() => {
    setState((prev) => ({ ...prev, project2Live: !prev.project2Live }))
  }, [])

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }))
  }, [])

  const setTimerDurationMins = useCallback((mins: number) => {
    const clamped = Math.max(1, Math.min(180, Math.round(mins)))
    setState((prev) => ({ ...prev, timerDurationMins: clamped }))
  }, [])

  const togglePortalReady = useCallback((portalId: string) => {
    setState((prev) => {
      const exists = prev.portalReadyIds.includes(portalId)
      return {
        ...prev,
        portalReadyIds: exists
          ? prev.portalReadyIds.filter((id) => id !== portalId)
          : [...prev.portalReadyIds, portalId],
      }
    })
  }, [])

  const setLockedFlagship = useCallback((id: FlagshipOptionId | null) => {
    setState((prev) => ({
      ...prev,
      lockedFlagshipId: prev.lockedFlagshipId === id ? null : id,
    }))
  }, [])

  const toggleStrictSequentialMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      strictSequentialMode: !prev.strictSequentialMode,
    }))
  }, [])

  const exportProgressJson = useCallback(() => {
    let syllabusV2: Record<string, unknown> = {}
    try {
      const rawSyllabus = window.localStorage.getItem(SYLLABUS_STORAGE_KEY)
      if (rawSyllabus) {
        const parsed: unknown = JSON.parse(rawSyllabus)
        if (isRecord(parsed)) syllabusV2 = parsed
      }
    } catch {
      // Ignore malformed syllabus storage
    }

    let projectsV1: Record<string, unknown> = {}
    try {
      const rawProj = window.localStorage.getItem(PROJECTS_STORAGE_KEY)
      if (rawProj) {
        const parsed: unknown = JSON.parse(rawProj)
        if (isRecord(parsed)) projectsV1 = parsed
      }
    } catch {
      // Ignore malformed projects storage
    }

    let projectIdeasV1: unknown[] = []
    try {
      const rawIdeas = window.localStorage.getItem(PROJECT_IDEAS_STORAGE_KEY)
      if (rawIdeas) {
        const parsed: unknown = JSON.parse(rawIdeas)
        if (Array.isArray(parsed)) projectIdeasV1 = parsed
      }
    } catch {
      // Ignore malformed project ideas storage
    }

    let roadmapCustomV1: Record<string, unknown> = {}
    try {
      const rawCustom = window.localStorage.getItem(ROADMAP_CUSTOM_STORAGE_KEY)
      if (rawCustom) {
        const parsed: unknown = JSON.parse(rawCustom)
        if (isRecord(parsed)) roadmapCustomV1 = parsed
      }
    } catch {
      // Ignore malformed roadmap custom storage
    }

    let resumeV1: Record<string, unknown> | null = null
    try {
      const rawResume = window.localStorage.getItem(RESUME_STORAGE_KEY)
      if (rawResume) {
        const parsed: unknown = JSON.parse(rawResume)
        if (isRecord(parsed)) resumeV1 = parsed
      }
    } catch {
      // Ignore malformed resume storage
    }

    let personalGoalsV1: Record<string, unknown> | null = null
    try {
      const rawPersonal = window.localStorage.getItem(
        PERSONAL_GOALS_STORAGE_KEY,
      )
      if (rawPersonal) {
        const parsed: unknown = JSON.parse(rawPersonal)
        if (isRecord(parsed)) personalGoalsV1 = parsed
      }
    } catch {
      // Ignore malformed personal goals storage
    }

    const payload = {
      app: 'DevTrack — Learning Tracker & Roadmap',
      version: 6,
      exportedAt: new Date().toISOString(),
      data: state,
      syllabusV2,
      projectsV1,
      projectIdeasV1,
      roadmapCustomV1,
      resumeV1,
      personalGoalsV1,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `devtrack-backup-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }, [state])

  const importProgressJson = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed: unknown = JSON.parse(rawJson)
        const candidate =
          isRecord(parsed) && 'data' in parsed ? parsed.data : parsed
        if (!isRecord(candidate)) {
          return { ok: false, error: 'Invalid backup JSON structure.' }
        }
        setState(sanitizeState(candidate))
        if (isRecord(parsed) && isRecord(parsed.syllabusV2)) {
          try {
            window.localStorage.setItem(
              SYLLABUS_STORAGE_KEY,
              JSON.stringify(parsed.syllabusV2),
            )
            window.dispatchEvent(new Event(SYLLABUS_UPDATED_EVENT))
          } catch {
            // Ignore storage quota errors
          }
        }
        if (isRecord(parsed) && isRecord(parsed.projectsV1)) {
          try {
            window.localStorage.setItem(
              PROJECTS_STORAGE_KEY,
              JSON.stringify(parsed.projectsV1),
            )
            window.dispatchEvent(new Event(PROJECTS_UPDATED_EVENT))
          } catch {
            // Ignore storage quota errors
          }
        }
        if (isRecord(parsed) && Array.isArray(parsed.projectIdeasV1)) {
          try {
            window.localStorage.setItem(
              PROJECT_IDEAS_STORAGE_KEY,
              JSON.stringify(parsed.projectIdeasV1),
            )
            window.dispatchEvent(new Event(PROJECTS_UPDATED_EVENT))
          } catch {
            // Ignore storage quota errors
          }
        }
        if (isRecord(parsed) && isRecord(parsed.roadmapCustomV1)) {
          try {
            window.localStorage.setItem(
              ROADMAP_CUSTOM_STORAGE_KEY,
              JSON.stringify(parsed.roadmapCustomV1),
            )
            window.dispatchEvent(new Event(ROADMAP_CUSTOM_UPDATED_EVENT))
          } catch {
            // Ignore storage quota errors
          }
        }
        if (isRecord(parsed) && isRecord(parsed.resumeV1)) {
          try {
            window.localStorage.setItem(
              RESUME_STORAGE_KEY,
              JSON.stringify(parsed.resumeV1),
            )
            window.dispatchEvent(new Event(RESUME_UPDATED_EVENT))
          } catch {
            // Ignore storage quota errors
          }
        }
        if (isRecord(parsed) && isRecord(parsed.personalGoalsV1)) {
          try {
            window.localStorage.setItem(
              PERSONAL_GOALS_STORAGE_KEY,
              JSON.stringify(parsed.personalGoalsV1),
            )
            window.dispatchEvent(new Event(PERSONAL_GOALS_UPDATED_EVENT))
          } catch {
            // Ignore storage quota errors
          }
        }
        return { ok: true }
      } catch {
        return { ok: false, error: 'Could not parse JSON file.' }
      }
    },
    [],
  )

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      darkMode: prev.darkMode,
    }))
  }, [])

  return {
    state,
    hydrated,
    getDayProgress,
    toggleDayTask,
    updateDayProgress,
    addCustomDayTask,
    deleteCustomDayTask,
    addDsaProblem,
    updateDsaProblem,
    deleteDsaProblem,
    toggleSyllabusTopic,
    toggleProject1Live,
    toggleProject2Live,
    toggleDarkMode,
    setTimerDurationMins,
    togglePortalReady,
    setLockedFlagship,
    toggleStrictSequentialMode,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  }
}

import { useCallback, useEffect, useState } from 'react'

export const SYLLABUS_STORAGE_KEY = 'devtrack_syllabus_v2'
export const SYLLABUS_UPDATED_EVENT = 'devtrack:syllabus-updated'

export type SyllabusProgressMap = Record<string, string[]>

function sanitizeSyllabusMap(raw: unknown): SyllabusProgressMap {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return {}
  }
  const result: SyllabusProgressMap = {}
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (Array.isArray(val)) {
      result[key] = val.filter((item): item is string => typeof item === 'string')
    }
  }
  return result
}

export function useSyllabusStore() {
  const [progress, setProgress] = useState<SyllabusProgressMap>({})
  const [hydrated, setHydrated] = useState(false)

  const loadFromStorage = useCallback(() => {
    try {
      const saved = window.localStorage.getItem(SYLLABUS_STORAGE_KEY)
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        setProgress(sanitizeSyllabusMap(parsed))
      } else {
        setProgress({})
      }
    } catch {
      setProgress({})
    }
  }, [])

  useEffect(() => {
    loadFromStorage()
    setHydrated(true)

    const handleSync = () => loadFromStorage()
    window.addEventListener(SYLLABUS_UPDATED_EVENT, handleSync)
    return () => window.removeEventListener(SYLLABUS_UPDATED_EVENT, handleSync)
  }, [loadFromStorage])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(SYLLABUS_STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, hydrated])

  const toggleTopic = useCallback((stackId: string, topicId: string) => {
    setProgress((prev) => {
      const current = prev[stackId] ?? []
      const exists = current.includes(topicId)
      const next = exists
        ? current.filter((id) => id !== topicId)
        : [...current, topicId]
      return {
        ...prev,
        [stackId]: next,
      }
    })
  }, [])

  const markStackComplete = useCallback(
    (stackId: string, allTopicIds: string[]) => {
      setProgress((prev) => ({
        ...prev,
        [stackId]: allTopicIds,
      }))
    },
    [],
  )

  const resetStack = useCallback((stackId: string) => {
    setProgress((prev) => ({
      ...prev,
      [stackId]: [],
    }))
  }, [])

  return {
    progress,
    hydrated,
    toggleTopic,
    markStackComplete,
    resetStack,
  }
}

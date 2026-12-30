import { useCallback, useEffect, useState } from 'react'

export const ROADMAP_CUSTOM_STORAGE_KEY = 'devtrack_roadmap_custom_v1'
export const ROADMAP_CUSTOM_UPDATED_EVENT = 'devtrack:roadmap-custom-updated'

export type RoadmapCustomCategory =
  | 'JS/TS'
  | 'React/Next'
  | 'Node/DB'
  | 'Cloud/AI'
  | 'Java/DSA'
  | 'Project'
  | 'Extra'

export interface RoadmapCustomTopic {
  id: string
  title: string
  category: RoadmapCustomCategory
  completed: boolean
  createdAt: string
}

export type RoadmapCustomMap = Record<number, RoadmapCustomTopic[]>

const VALID_CATEGORIES = new Set<string>([
  'JS/TS',
  'React/Next',
  'Node/DB',
  'Cloud/AI',
  'Java/DSA',
  'Project',
  'Extra',
])

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function sanitizeRoadmapCustomMap(raw: unknown): RoadmapCustomMap {
  if (!isRecord(raw)) return {}
  const result: RoadmapCustomMap = {}
  for (const [key, val] of Object.entries(raw)) {
    const monthNum = Number(key)
    if (!Number.isInteger(monthNum) || monthNum < 1 || monthNum > 12) continue
    if (!Array.isArray(val)) continue
    result[monthNum] = val
      .filter((item): item is Record<string, unknown> => isRecord(item))
      .map((item) => ({
        id:
          typeof item.id === 'string'
            ? item.id
            : `rm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: typeof item.title === 'string' ? item.title : '',
        category: (typeof item.category === 'string' &&
        VALID_CATEGORIES.has(item.category)
          ? item.category
          : 'Extra') as RoadmapCustomCategory,
        completed: Boolean(item.completed),
        createdAt:
          typeof item.createdAt === 'string'
            ? item.createdAt
            : new Date().toISOString().slice(0, 10),
      }))
      .filter((item) => item.title.trim().length > 0)
  }
  return result
}

export function useRoadmapCustomStore() {
  const [customByMonth, setCustomByMonth] = useState<RoadmapCustomMap>({})
  const [hydrated, setHydrated] = useState(false)

  const loadFromStorage = useCallback(() => {
    try {
      const saved = window.localStorage.getItem(ROADMAP_CUSTOM_STORAGE_KEY)
      setCustomByMonth(
        saved ? sanitizeRoadmapCustomMap(JSON.parse(saved)) : {},
      )
    } catch {
      setCustomByMonth({})
    }
  }, [])

  useEffect(() => {
    loadFromStorage()
    setHydrated(true)

    const handleSync = () => loadFromStorage()
    window.addEventListener(ROADMAP_CUSTOM_UPDATED_EVENT, handleSync)
    return () =>
      window.removeEventListener(ROADMAP_CUSTOM_UPDATED_EVENT, handleSync)
  }, [loadFromStorage])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(
        ROADMAP_CUSTOM_STORAGE_KEY,
        JSON.stringify(customByMonth),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [customByMonth, hydrated])

  const addCustomTopic = useCallback(
    (
      monthNumber: number,
      title: string,
      category: RoadmapCustomCategory,
    ) => {
      const trimmed = title.trim()
      if (!trimmed) return
      const newTopic: RoadmapCustomTopic = {
        id:
          typeof crypto !== 'undefined' &&
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `rm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: trimmed,
        category,
        completed: false,
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setCustomByMonth((prev) => ({
        ...prev,
        [monthNumber]: [...(prev[monthNumber] ?? []), newTopic],
      }))
    },
    [],
  )

  const toggleCustomTopic = useCallback(
    (monthNumber: number, topicId: string) => {
      setCustomByMonth((prev) => ({
        ...prev,
        [monthNumber]: (prev[monthNumber] ?? []).map((t) =>
          t.id === topicId ? { ...t, completed: !t.completed } : t,
        ),
      }))
    },
    [],
  )

  const deleteCustomTopic = useCallback(
    (monthNumber: number, topicId: string) => {
      setCustomByMonth((prev) => ({
        ...prev,
        [monthNumber]: (prev[monthNumber] ?? []).filter(
          (t) => t.id !== topicId,
        ),
      }))
    },
    [],
  )

  return {
    customByMonth,
    addCustomTopic,
    toggleCustomTopic,
    deleteCustomTopic,
  }
}

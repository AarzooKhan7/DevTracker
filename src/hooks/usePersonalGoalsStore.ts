import { useCallback, useEffect, useState } from 'react'

export const PERSONAL_GOALS_STORAGE_KEY = 'devtrack_personal_goals_v1'
export const PERSONAL_GOALS_UPDATED_EVENT = 'devtrack:personal-goals-updated'

export type PersonalGoalVisualType = 'iphone' | 'macbook' | 'vault' | 'custom'

export interface PersonalGoalItem {
  id: string
  title: string
  subtitle: string
  targetAmount: number
  savedAmount: number
  targetDate: string
  note: string
  customImageUrl: string
  visualType: PersonalGoalVisualType
  isCore?: boolean
}

export interface BalancePillarItem {
  id: string
  title: string
  description: string
  checkedDates: string[]
}

export interface PersonalGoalsState {
  quote: string
  goals: PersonalGoalItem[]
  balancePillars: BalancePillarItem[]
}

export const DEFAULT_PERSONAL_GOALS_STATE: PersonalGoalsState = {
  quote: 'Get busy living, or get busy dying.',
  goals: [
    {
      id: 'iphone-17-white',
      title: 'iPhone 17 — White',
      subtitle: 'Funded by Instagram Page Business',
      targetAmount: 85000,
      savedAmount: 0,
      targetDate: 'Q2 2027',
      note: 'Upgrade daily content & business workflow from pure profit.',
      customImageUrl: '',
      visualType: 'iphone',
      isCore: true,
    },
    {
      id: 'macbook-m5',
      title: 'MacBook Air M5',
      subtitle: 'Funded by Instagram Page Business',
      targetAmount: 150000,
      savedAmount: 0,
      targetDate: 'Q3 2027',
      note: 'Primary machine for full-stack shipping, AI workflows & scale.',
      customImageUrl: '',
      visualType: 'macbook',
      isCore: true,
    },
    {
      id: 'bank-reserve',
      title: 'Bank Balance Reserve',
      subtitle: 'Liquid Safety & Freedom Reserve',
      targetAmount: 400000,
      savedAmount: 0,
      targetDate: 'Dec 2027',
      note: 'Discipline > impulse spending. Keep ₹4L+ untouched.',
      customImageUrl: '',
      visualType: 'vault',
      isCore: true,
    },
  ],
  balancePillars: [
    {
      id: 'ig-business',
      title: 'Instagram Business & Sales',
      description: 'Orders, ad creatives & customer follow-ups',
      checkedDates: [],
    },
    {
      id: 'career-dsa',
      title: 'Full-Stack Career & DSA',
      description: '6-month stack, projects & internship prep',
      checkedDates: [],
    },
    {
      id: 'health-gym',
      title: 'Health & Gym',
      description: 'Strength training, nutrition & daily walk',
      checkedDates: [],
    },
    {
      id: 'college-rest',
      title: 'College & Rest',
      description: 'Stay on top of academics, sleep & reset',
      checkedDates: [],
    },
  ],
}

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function cloneDefaultState(): PersonalGoalsState {
  return {
    quote: DEFAULT_PERSONAL_GOALS_STATE.quote,
    goals: DEFAULT_PERSONAL_GOALS_STATE.goals.map((g) => ({ ...g })),
    balancePillars: DEFAULT_PERSONAL_GOALS_STATE.balancePillars.map((b) => ({
      ...b,
      checkedDates: [...b.checkedDates],
    })),
  }
}

export function sanitizePersonalGoalsState(raw: unknown): PersonalGoalsState {
  if (!isRecord(raw)) return cloneDefaultState()
  const def = DEFAULT_PERSONAL_GOALS_STATE

  const quote =
    typeof raw.quote === 'string' && raw.quote.trim()
      ? raw.quote
      : def.quote

  const validTypes = new Set<PersonalGoalVisualType>([
    'iphone',
    'macbook',
    'vault',
    'custom',
  ])

  const goals: PersonalGoalItem[] = Array.isArray(raw.goals)
    ? raw.goals
        .filter((item): item is Record<string, unknown> => isRecord(item))
        .map((item, idx) => {
          const vType =
            typeof item.visualType === 'string' &&
            validTypes.has(item.visualType as PersonalGoalVisualType)
              ? (item.visualType as PersonalGoalVisualType)
              : 'custom'
          const rawTitle =
            typeof item.title === 'string' ? item.title : 'Personal Goal'
          const title =
            item.id === 'macbook-m5' && rawTitle === 'MacBook M5'
              ? 'MacBook Air M5'
              : rawTitle
          return {
            id:
              typeof item.id === 'string' && item.id.trim()
                ? item.id
                : `goal-${idx}`,
            title,
            subtitle: typeof item.subtitle === 'string' ? item.subtitle : '',
            targetAmount:
              typeof item.targetAmount === 'number' &&
              Number.isFinite(item.targetAmount)
                ? Math.max(0, item.targetAmount)
                : 0,
            savedAmount:
              typeof item.savedAmount === 'number' &&
              Number.isFinite(item.savedAmount)
                ? Math.max(0, item.savedAmount)
                : 0,
            targetDate:
              typeof item.targetDate === 'string' ? item.targetDate : '2027',
            note: typeof item.note === 'string' ? item.note : '',
            customImageUrl:
              typeof item.customImageUrl === 'string' ? item.customImageUrl : '',
            visualType: vType,
            isCore: Boolean(item.isCore),
          }
        })
    : def.goals.map((g) => ({ ...g }))

  const balancePillars: BalancePillarItem[] = Array.isArray(raw.balancePillars)
    ? raw.balancePillars
        .filter((item): item is Record<string, unknown> => isRecord(item))
        .map((item, idx) => ({
          id:
            typeof item.id === 'string' && item.id.trim()
              ? item.id
              : `pillar-${idx}`,
          title: typeof item.title === 'string' ? item.title : 'Balance Pillar',
          description:
            typeof item.description === 'string' ? item.description : '',
          checkedDates: Array.isArray(item.checkedDates)
            ? item.checkedDates.filter(
                (d): d is string => typeof d === 'string',
              )
            : [],
        }))
    : def.balancePillars.map((b) => ({
        ...b,
        checkedDates: [...b.checkedDates],
      }))

  return {
    quote,
    goals: goals.length > 0 ? goals : def.goals.map((g) => ({ ...g })),
    balancePillars:
      balancePillars.length > 0
        ? balancePillars
        : def.balancePillars.map((b) => ({
            ...b,
            checkedDates: [...b.checkedDates],
          })),
  }
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getPillarStreak(checkedDates: string[]): number {
  if (checkedDates.length === 0) return 0
  const dateSet = new Set(checkedDates)
  const today = new Date()
  const todayKey = getLocalDateKey(today)

  const cursor = new Date(today)
  if (!dateSet.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1)
  }

  let streak = 0
  while (dateSet.has(getLocalDateKey(cursor))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function usePersonalGoalsStore() {
  const [state, setState] = useState<PersonalGoalsState>(() =>
    cloneDefaultState(),
  )
  const [hydrated, setHydrated] = useState(false)

  const loadFromStorage = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(PERSONAL_GOALS_STORAGE_KEY)
      if (raw) {
        setState(sanitizePersonalGoalsState(JSON.parse(raw)))
      } else {
        setState(cloneDefaultState())
      }
    } catch {
      setState(cloneDefaultState())
    }
  }, [])

  useEffect(() => {
    loadFromStorage()
    setHydrated(true)

    const onStorage = (e: StorageEvent) => {
      if (e.key === PERSONAL_GOALS_STORAGE_KEY) loadFromStorage()
    }
    const onUpdated = () => loadFromStorage()

    window.addEventListener('storage', onStorage)
    window.addEventListener(PERSONAL_GOALS_UPDATED_EVENT, onUpdated)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(PERSONAL_GOALS_UPDATED_EVENT, onUpdated)
    }
  }, [loadFromStorage])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(
        PERSONAL_GOALS_STORAGE_KEY,
        JSON.stringify(state),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated])

  const updateQuote = useCallback((quote: string) => {
    setState((prev) => ({ ...prev, quote }))
  }, [])

  const updateGoal = useCallback(
    (goalId: string, patch: Partial<PersonalGoalItem>) => {
      setState((prev) => ({
        ...prev,
        goals: prev.goals.map((g) =>
          g.id === goalId ? { ...g, ...patch } : g,
        ),
      }))
    },
    [],
  )

  const addSavedAmount = useCallback((goalId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) =>
        g.id === goalId
          ? { ...g, savedAmount: Math.max(0, g.savedAmount + delta) }
          : g,
      ),
    }))
  }, [])

  const addGoal = useCallback(
    (input: {
      title: string
      subtitle: string
      targetAmount: number
      targetDate: string
      customImageUrl: string
      note: string
    }) => {
      setState((prev) => ({
        ...prev,
        goals: [
          ...prev.goals,
          {
            id: `goal-${Date.now()}`,
            title: input.title.trim(),
            subtitle: input.subtitle.trim() || 'Personal Milestone',
            targetAmount: Math.max(0, input.targetAmount),
            savedAmount: 0,
            targetDate: input.targetDate.trim() || '2027',
            note: input.note.trim(),
            customImageUrl: input.customImageUrl.trim(),
            visualType: 'custom',
            isCore: false,
          },
        ],
      }))
    },
    [],
  )

  const deleteGoal = useCallback((goalId: string) => {
    setState((prev) => ({
      ...prev,
      goals: prev.goals.filter((g) => g.id !== goalId || g.isCore),
    }))
  }, [])

  const toggleBalancePillarToday = useCallback((pillarId: string) => {
    const todayKey = getLocalDateKey()
    setState((prev) => ({
      ...prev,
      balancePillars: prev.balancePillars.map((p) => {
        if (p.id !== pillarId) return p
        const exists = p.checkedDates.includes(todayKey)
        return {
          ...p,
          checkedDates: exists
            ? p.checkedDates.filter((d) => d !== todayKey)
            : [...p.checkedDates, todayKey],
        }
      }),
    }))
  }, [])

  return {
    state,
    updateQuote,
    updateGoal,
    addSavedAmount,
    addGoal,
    deleteGoal,
    toggleBalancePillarToday,
  }
}

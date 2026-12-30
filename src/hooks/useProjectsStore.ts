import { useCallback, useEffect, useState } from 'react'

export const PROJECTS_STORAGE_KEY = 'devtrack_projects_v1'
export const PROJECT_IDEAS_STORAGE_KEY = 'devtrack_project_ideas_v1'
export const PROJECTS_UPDATED_EVENT = 'devtrack:projects-updated'

export interface ProjectProgressRecord {
  liveUrl: string
  repoUrl: string
  completedMilestoneIds: string[]
}

export type ProjectsProgressMap = Record<string, ProjectProgressRecord>

export interface FutureProjectIdea {
  id: string
  title: string
  problem: string
  stack: string
  createdAt: string
}

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function createDefaultProjectProgress(): ProjectProgressRecord {
  return {
    liveUrl: '',
    repoUrl: '',
    completedMilestoneIds: [],
  }
}

function sanitizeProjectsMap(raw: unknown): ProjectsProgressMap {
  if (!isRecord(raw)) return {}
  const result: ProjectsProgressMap = {}
  for (const [key, val] of Object.entries(raw)) {
    if (!isRecord(val)) continue
    result[key] = {
      liveUrl: typeof val.liveUrl === 'string' ? val.liveUrl : '',
      repoUrl: typeof val.repoUrl === 'string' ? val.repoUrl : '',
      completedMilestoneIds: Array.isArray(val.completedMilestoneIds)
        ? val.completedMilestoneIds.filter(
            (id): id is string => typeof id === 'string',
          )
        : [],
    }
  }
  return result
}

function sanitizeIdeasList(raw: unknown): FutureProjectIdea[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((item): item is Record<string, unknown> => isRecord(item))
    .map((item) => ({
      id:
        typeof item.id === 'string'
          ? item.id
          : `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: typeof item.title === 'string' ? item.title : '',
      problem: typeof item.problem === 'string' ? item.problem : '',
      stack: typeof item.stack === 'string' ? item.stack : '',
      createdAt:
        typeof item.createdAt === 'string'
          ? item.createdAt
          : new Date().toISOString().slice(0, 10),
    }))
    .filter((item) => item.title.trim().length > 0)
}

export function useProjectsStore() {
  const [projectsProgress, setProjectsProgress] =
    useState<ProjectsProgressMap>({})
  const [ideas, setIdeas] = useState<FutureProjectIdea[]>([])
  const [hydrated, setHydrated] = useState(false)

  const loadFromStorage = useCallback(() => {
    try {
      const rawProj = window.localStorage.getItem(PROJECTS_STORAGE_KEY)
      setProjectsProgress(
        rawProj ? sanitizeProjectsMap(JSON.parse(rawProj)) : {},
      )
    } catch {
      setProjectsProgress({})
    }

    try {
      const rawIdeas = window.localStorage.getItem(PROJECT_IDEAS_STORAGE_KEY)
      setIdeas(rawIdeas ? sanitizeIdeasList(JSON.parse(rawIdeas)) : [])
    } catch {
      setIdeas([])
    }
  }, [])

  useEffect(() => {
    loadFromStorage()
    setHydrated(true)

    const handleSync = () => loadFromStorage()
    window.addEventListener(PROJECTS_UPDATED_EVENT, handleSync)
    return () => window.removeEventListener(PROJECTS_UPDATED_EVENT, handleSync)
  }, [loadFromStorage])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(
        PROJECTS_STORAGE_KEY,
        JSON.stringify(projectsProgress),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [projectsProgress, hydrated])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(
        PROJECT_IDEAS_STORAGE_KEY,
        JSON.stringify(ideas),
      )
    } catch {
      // Ignore storage quota errors
    }
  }, [ideas, hydrated])

  const getProjectRecord = useCallback(
    (projectId: string): ProjectProgressRecord => {
      return projectsProgress[projectId] ?? createDefaultProjectProgress()
    },
    [projectsProgress],
  )

  const updateProjectUrls = useCallback(
    (
      projectId: string,
      patch: Partial<Pick<ProjectProgressRecord, 'liveUrl' | 'repoUrl'>>,
    ) => {
      setProjectsProgress((prev) => {
        const current = prev[projectId] ?? createDefaultProjectProgress()
        return {
          ...prev,
          [projectId]: {
            ...current,
            ...patch,
          },
        }
      })
    },
    [],
  )

  const toggleMilestone = useCallback(
    (projectId: string, milestoneId: string) => {
      setProjectsProgress((prev) => {
        const current = prev[projectId] ?? createDefaultProjectProgress()
        const exists = current.completedMilestoneIds.includes(milestoneId)
        const nextIds = exists
          ? current.completedMilestoneIds.filter((id) => id !== milestoneId)
          : [...current.completedMilestoneIds, milestoneId]
        return {
          ...prev,
          [projectId]: {
            ...current,
            completedMilestoneIds: nextIds,
          },
        }
      })
    },
    [],
  )

  const addIdea = useCallback(
    (title: string, problem: string, stack: string) => {
      const trimmedTitle = title.trim()
      if (!trimmedTitle) return
      const newIdea: FutureProjectIdea = {
        id:
          typeof crypto !== 'undefined' &&
          typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `idea-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: trimmedTitle,
        problem: problem.trim(),
        stack: stack.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setIdeas((prev) => [newIdea, ...prev])
    },
    [],
  )

  const deleteIdea = useCallback((id: string) => {
    setIdeas((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return {
    projectsProgress,
    ideas,
    getProjectRecord,
    updateProjectUrls,
    toggleMilestone,
    addIdea,
    deleteIdea,
  }
}

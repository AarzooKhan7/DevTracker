import { useCallback, useEffect, useState } from 'react'
import type { ResumeData } from '#/data/defaultResumeData'
import { DEFAULT_RESUME_DATA } from '#/data/defaultResumeData'

export const RESUME_STORAGE_KEY = 'devtrack_resume_v1'
export const RESUME_UPDATED_EVENT = 'devtrack:resume-updated'

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function cloneDefaultResume(): ResumeData {
  return {
    header: { ...DEFAULT_RESUME_DATA.header },
    summary: DEFAULT_RESUME_DATA.summary,
    skills: DEFAULT_RESUME_DATA.skills.map((s) => ({
      ...s,
      skills: [...s.skills],
    })),
    projects: DEFAULT_RESUME_DATA.projects.map((p) => ({
      ...p,
      bullets: [...p.bullets],
    })),
    education: DEFAULT_RESUME_DATA.education.map((e) => ({ ...e })),
    achievements: [...DEFAULT_RESUME_DATA.achievements],
  }
}

export function sanitizeResumeData(raw: unknown): ResumeData {
  if (!isRecord(raw)) return cloneDefaultResume()
  const def = DEFAULT_RESUME_DATA

  const rawHeader = isRecord(raw.header) ? raw.header : {}
  const header = {
    name:
      typeof rawHeader.name === 'string' ? rawHeader.name : def.header.name,
    title:
      typeof rawHeader.title === 'string' ? rawHeader.title : def.header.title,
    location:
      typeof rawHeader.location === 'string'
        ? rawHeader.location
        : def.header.location,
    phone:
      typeof rawHeader.phone === 'string' ? rawHeader.phone : def.header.phone,
    email:
      typeof rawHeader.email === 'string' ? rawHeader.email : def.header.email,
    linkedin:
      typeof rawHeader.linkedin === 'string'
        ? rawHeader.linkedin
        : def.header.linkedin,
    github:
      typeof rawHeader.github === 'string'
        ? rawHeader.github
        : def.header.github,
    portfolio:
      typeof rawHeader.portfolio === 'string'
        ? rawHeader.portfolio
        : def.header.portfolio,
  }

  const summary = typeof raw.summary === 'string' ? raw.summary : def.summary

  const skills = Array.isArray(raw.skills)
    ? raw.skills
        .filter((item): item is Record<string, unknown> => isRecord(item))
        .map((item, idx) => ({
          id:
            typeof item.id === 'string' && item.id.trim()
              ? item.id
              : `skill-cat-${idx}`,
          category:
            typeof item.category === 'string' ? item.category : 'Category',
          skills: Array.isArray(item.skills)
            ? item.skills.filter((s): s is string => typeof s === 'string')
            : [],
        }))
    : def.skills.map((s) => ({ ...s, skills: [...s.skills] }))

  const projects = Array.isArray(raw.projects)
    ? raw.projects
        .filter((item): item is Record<string, unknown> => isRecord(item))
        .map((item, idx) => ({
          id:
            typeof item.id === 'string' && item.id.trim()
              ? item.id
              : `proj-${idx}`,
          title: typeof item.title === 'string' ? item.title : '',
          techStack: typeof item.techStack === 'string' ? item.techStack : '',
          linkLabel: typeof item.linkLabel === 'string' ? item.linkLabel : '',
          linkUrl: typeof item.linkUrl === 'string' ? item.linkUrl : '',
          bullets: Array.isArray(item.bullets)
            ? item.bullets.filter((b): b is string => typeof b === 'string')
            : [],
        }))
    : def.projects.map((p) => ({ ...p, bullets: [...p.bullets] }))

  const education = Array.isArray(raw.education)
    ? raw.education
        .filter((item): item is Record<string, unknown> => isRecord(item))
        .map((item, idx) => ({
          id:
            typeof item.id === 'string' && item.id.trim()
              ? item.id
              : `edu-${idx}`,
          institution:
            typeof item.institution === 'string' ? item.institution : '',
          degree: typeof item.degree === 'string' ? item.degree : '',
          year: typeof item.year === 'string' ? item.year : '',
          score: typeof item.score === 'string' ? item.score : '',
        }))
    : def.education.map((e) => ({ ...e }))

  const achievements = Array.isArray(raw.achievements)
    ? raw.achievements.filter((a): a is string => typeof a === 'string')
    : [...def.achievements]

  return {
    header,
    summary,
    skills,
    projects,
    education,
    achievements,
  }
}

export function useResumeStore() {
  const [resume, setResumeState] = useState<ResumeData>(() =>
    cloneDefaultResume(),
  )
  const [hydrated, setHydrated] = useState(false)

  const loadFromStorage = useCallback(() => {
    try {
      const raw = window.localStorage.getItem(RESUME_STORAGE_KEY)
      if (raw) {
        setResumeState(sanitizeResumeData(JSON.parse(raw)))
      } else {
        setResumeState(cloneDefaultResume())
      }
    } catch {
      setResumeState(cloneDefaultResume())
    }
  }, [])

  useEffect(() => {
    loadFromStorage()
    setHydrated(true)

    const onStorage = (e: StorageEvent) => {
      if (e.key === RESUME_STORAGE_KEY) {
        loadFromStorage()
      }
    }
    const onUpdated = () => {
      loadFromStorage()
    }

    window.addEventListener('storage', onStorage)
    window.addEventListener(RESUME_UPDATED_EVENT, onUpdated)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(RESUME_UPDATED_EVENT, onUpdated)
    }
  }, [loadFromStorage])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(resume))
    } catch {
      // Ignore storage quota errors
    }
  }, [resume, hydrated])

  const updateResume = useCallback(
    (updater: (prev: ResumeData) => ResumeData) => {
      setResumeState((prev) => updater(prev))
    },
    [],
  )

  const resetToDefault = useCallback(() => {
    setResumeState(cloneDefaultResume())
  }, [])

  return {
    resume,
    hydrated,
    updateResume,
    resetToDefault,
  }
}

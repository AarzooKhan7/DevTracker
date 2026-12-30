import { useState } from 'react'
import {
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileText,
  GraduationCap,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  User,
  Wrench,
  X,
} from 'lucide-react'
import type { ResumeData } from '#/data/defaultResumeData'
import type { SuggestionTrack } from '#/data/skillSuggestionsData'
import { getSkillSuggestionsForCategory } from '#/data/skillSuggestionsData'
import { useResumeStore } from '#/hooks/useResumeStore'

type EditorSectionKey =
  | 'header'
  | 'summary'
  | 'skills'
  | 'projects'
  | 'education'
  | 'achievements'

function normalizeHref(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  return `https://${trimmed}`
}

function formatResumePlainText(resume: ResumeData): string {
  const { header, summary, skills, projects, education, achievements } = resume
  const lines: string[] = []

  lines.push(header.name.toUpperCase())
  if (header.title.trim()) lines.push(header.title.trim())

  const contactParts = [
    header.location,
    header.phone,
    header.email,
    header.linkedin,
    header.github,
    header.portfolio,
  ]
    .map((v) => v.trim())
    .filter(Boolean)
  if (contactParts.length > 0) {
    lines.push(contactParts.join(' | '))
  }

  if (summary.trim()) {
    lines.push('', 'SUMMARY', summary.trim())
  }

  if (skills.length > 0) {
    lines.push('', 'TECHNICAL SKILLS')
    for (const cat of skills) {
      if (cat.skills.length > 0) {
        lines.push(`${cat.category}: ${cat.skills.join(', ')}`)
      }
    }
  }

  if (projects.length > 0) {
    lines.push('', 'PROJECTS')
    for (const proj of projects) {
      const linkPart = proj.linkUrl.trim()
        ? ` | ${proj.linkLabel.trim() || 'Link'}: ${proj.linkUrl.trim()}`
        : ''
      lines.push(`${proj.title}${linkPart}`)
      if (proj.techStack.trim()) {
        lines.push(`Tech Stack: ${proj.techStack.trim()}`)
      }
      for (const bullet of proj.bullets) {
        if (bullet.trim()) lines.push(`• ${bullet.trim()}`)
      }
    }
  }

  if (education.length > 0) {
    lines.push('', 'EDUCATION')
    for (const edu of education) {
      const parts = [edu.institution, edu.degree, edu.year, edu.score]
        .map((p) => p.trim())
        .filter(Boolean)
      if (parts.length > 0) lines.push(parts.join(' — '))
    }
  }

  if (achievements.length > 0) {
    lines.push('', 'ACHIEVEMENTS & ACTIVITIES')
    for (const item of achievements) {
      if (item.trim()) lines.push(`• ${item.trim()}`)
    }
  }

  return lines.join('\n')
}

export function ResumeBuilderView() {
  const { resume, updateResume, resetToDefault } = useResumeStore()

  const [openSections, setOpenSections] = useState<
    Record<EditorSectionKey, boolean>
  >({
    header: true,
    summary: false,
    skills: false,
    projects: false,
    education: false,
    achievements: false,
  })

  const [copiedPlain, setCopiedPlain] = useState(false)
  const [resetDone, setResetDone] = useState(false)
  const [newSkillInputs, setNewSkillInputs] = useState<Record<string, string>>(
    {},
  )
  const [newCategoryName, setNewCategoryName] = useState('')
  const [openSuggestions, setOpenSuggestions] = useState<
    Record<string, boolean>
  >({})
  const [suggestionFilter, setSuggestionFilter] = useState<
    Record<string, 'all' | SuggestionTrack>
  >({})

  const toggleSection = (key: EditorSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handlePrintPdf = () => {
    window.print()
  }

  const handleCopyPlainText = async () => {
    try {
      await navigator.clipboard.writeText(formatResumePlainText(resume))
      setCopiedPlain(true)
      window.setTimeout(() => setCopiedPlain(false), 2000)
    } catch {
      // Ignore clipboard errors
    }
  }

  const handleReset = () => {
    resetToDefault()
    setResetDone(true)
    window.setTimeout(() => setResetDone(false), 2000)
  }

  const handleAddSkill = (categoryId: string) => {
    const raw = newSkillInputs[categoryId] ?? ''
    const trimmed = raw.trim()
    if (!trimmed) return
    updateResume((prev) => ({
      ...prev,
      skills: prev.skills.map((cat) =>
        cat.id === categoryId && !cat.skills.includes(trimmed)
          ? { ...cat, skills: [...cat.skills, trimmed] }
          : cat,
      ),
    }))
    setNewSkillInputs((prev) => ({ ...prev, [categoryId]: '' }))
  }

  const handleAddSuggestedSkill = (categoryId: string, skillName: string) => {
    const trimmed = skillName.trim()
    if (!trimmed) return
    updateResume((prev) => ({
      ...prev,
      skills: prev.skills.map((cat) => {
        if (cat.id !== categoryId) return cat
        const exists = cat.skills.some(
          (s) => s.trim().toLowerCase() === trimmed.toLowerCase(),
        )
        return exists ? cat : { ...cat, skills: [...cat.skills, trimmed] }
      }),
    }))
  }

  const handleRemoveSkill = (categoryId: string, skillIndex: number) => {
    updateResume((prev) => ({
      ...prev,
      skills: prev.skills.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              skills: cat.skills.filter((_, idx) => idx !== skillIndex),
            }
          : cat,
      ),
    }))
  }

  const handleAddSkillCategory = () => {
    const trimmed = newCategoryName.trim()
    if (!trimmed) return
    updateResume((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: `cat-${Date.now()}`,
          category: trimmed,
          skills: [],
        },
      ],
    }))
    setNewCategoryName('')
  }

  const handleRemoveSkillCategory = (categoryId: string) => {
    updateResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((cat) => cat.id !== categoryId),
    }))
  }

  const handleAddProject = () => {
    updateResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          title: 'New Project Title',
          techStack: 'TypeScript, React, Node.js, PostgreSQL',
          linkLabel: 'GitHub',
          linkUrl: 'https://github.com/AarzooKhan7',
          bullets: ['Built ... achieving ... by doing ...'],
        },
      ],
    }))
  }

  const handleAddEducation = () => {
    updateResume((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          institution: 'Institution Name',
          degree: 'Degree / Stream',
          year: '2024–2028',
          score: '',
        },
      ],
    }))
  }

  const handleAddAchievement = () => {
    updateResume((prev) => ({
      ...prev,
      achievements: [...prev.achievements, ''],
    }))
  }

  const contactLine1 = [
    resume.header.location.trim()
      ? { label: resume.header.location.trim(), href: '' }
      : null,
    resume.header.phone.trim()
      ? { label: resume.header.phone.trim(), href: '' }
      : null,
    resume.header.email.trim()
      ? {
          label: resume.header.email.trim(),
          href: `mailto:${resume.header.email.trim()}`,
        }
      : null,
  ].filter((item): item is { label: string; href: string } => item !== null)

  const contactLine2 = [
    resume.header.linkedin.trim()
      ? {
          label: resume.header.linkedin.trim(),
          href: normalizeHref(resume.header.linkedin),
        }
      : null,
    resume.header.github.trim()
      ? {
          label: resume.header.github.trim(),
          href: normalizeHref(resume.header.github),
        }
      : null,
    resume.header.portfolio.trim()
      ? {
          label: resume.header.portfolio.trim(),
          href: normalizeHref(resume.header.portfolio),
        }
      : null,
  ].filter((item): item is { label: string; href: string } => item !== null)

  return (
    <div className="animate-fade-slide-in space-y-6 print:space-y-0">
      {/* Top Sticky Action Bar (Hidden on Print) */}
      <div className="sticky top-0 z-10 -mx-4 border-b border-slate-200/80 bg-slate-50/95 px-4 py-3.5 backdrop-blur-xs print:hidden sm:-mx-6 sm:px-6 lg:top-12 lg:-mx-8 lg:px-8 dark:border-slate-800 dark:bg-slate-950/95">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                Resume Builder
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ATS-Friendly Single-Page A4 · Auto-saved locally
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm shadow-emerald-600/15 transition-all duration-150 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/20 active:scale-[0.98]"
            >
              <Printer className="h-3.5 w-3.5" />
              Export PDF
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
            >
              {resetDone ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Restored
                </>
              ) : (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset to Final
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-150 hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-emerald-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-700 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300"
            >
              {copiedPlain ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied Plain Text
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Plain Text
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* SECTION A (TOP): LIVE A4 RESUME PREVIEW */}
      <section aria-label="Live A4 Resume Preview">
        <div
          className="mx-auto w-full max-w-[210mm] rounded-md border border-slate-200 bg-white px-7 py-6 text-slate-950 shadow-sm print:m-0 print:max-w-none print:rounded-none print:border-0 print:p-0 print:text-black print:shadow-none"
          style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
        >
          {/* Header */}
          <header className="text-center">
            <h2 className="text-[18px] font-bold tracking-wide text-black uppercase">
              {resume.header.name || 'YOUR NAME'}
            </h2>
            {resume.header.title.trim() && (
              <p className="mt-0.5 text-[10.5px] font-semibold text-slate-900">
                {resume.header.title}
              </p>
            )}
            {contactLine1.length > 0 && (
              <p className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[9.5px] text-slate-800">
                {contactLine1.map((item, idx) => (
                  <span
                    key={`c1-${item.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && <span aria-hidden="true">|</span>}
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-900 underline-offset-2 hover:underline print:no-underline"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </span>
                ))}
              </p>
            )}
            {contactLine2.length > 0 && (
              <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[9.5px] text-slate-800">
                {contactLine2.map((item, idx) => (
                  <span
                    key={`c2-${item.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {idx > 0 && <span aria-hidden="true">|</span>}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-900 underline-offset-2 hover:underline print:no-underline"
                    >
                      {item.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </header>

          {/* Summary */}
          {resume.summary.trim() && (
            <div className="mt-2.5">
              <h3 className="border-b border-slate-900 pb-0.5 text-[10.5px] font-bold tracking-wider text-black uppercase">
                SUMMARY
              </h3>
              <p className="mt-1 text-[9.8px] leading-[1.35] text-slate-900">
                {resume.summary}
              </p>
            </div>
          )}

          {/* Technical Skills */}
          {resume.skills.some((s) => s.skills.length > 0) && (
            <div className="mt-2.5">
              <h3 className="border-b border-slate-900 pb-0.5 text-[10.5px] font-bold tracking-wider text-black uppercase">
                TECHNICAL SKILLS
              </h3>
              <div className="mt-1 space-y-0.5 text-[9.7px] leading-[1.32] text-slate-900">
                {resume.skills
                  .filter((cat) => cat.skills.length > 0)
                  .map((cat) => (
                    <p key={cat.id}>
                      <span className="font-bold text-black">
                        {cat.category}:{' '}
                      </span>
                      <span>{cat.skills.join(', ')}</span>
                    </p>
                  ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {resume.projects.length > 0 && (
            <div className="mt-2.5">
              <h3 className="border-b border-slate-900 pb-0.5 text-[10.5px] font-bold tracking-wider text-black uppercase">
                PROJECTS
              </h3>
              <div className="mt-1 space-y-2">
                {resume.projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid">
                    <p className="text-[10.2px] text-black">
                      <span className="font-bold">{proj.title}</span>
                      {proj.linkUrl.trim() && (
                        <>
                          {' '}
                          <span aria-hidden="true">|</span>{' '}
                          <a
                            href={normalizeHref(proj.linkUrl)}
                            target="_blank"
                            rel="noreferrer"
                            className="font-normal text-slate-900 underline-offset-2 hover:underline print:no-underline"
                          >
                            {proj.linkLabel.trim() || 'GitHub'}
                          </a>
                        </>
                      )}
                    </p>
                    {proj.techStack.trim() && (
                      <p className="text-[9.3px] italic text-slate-800">
                        {proj.techStack}
                      </p>
                    )}
                    {proj.bullets.some((b) => b.trim()) && (
                      <ul className="mt-0.5 space-y-0.5 text-[9.6px] leading-[1.32] text-slate-900">
                        {proj.bullets
                          .filter((b) => b.trim())
                          .map((bullet, idx) => (
                            <li
                              key={`${proj.id}-b-${idx}`}
                              className="flex items-start gap-1.5"
                            >
                              <span aria-hidden="true" className="select-none">
                                •
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education.length > 0 && (
            <div className="mt-2.5">
              <h3 className="border-b border-slate-900 pb-0.5 text-[10.5px] font-bold tracking-wider text-black uppercase">
                EDUCATION
              </h3>
              <div className="mt-1 space-y-1 text-[9.7px] leading-[1.3]">
                {resume.education.map((edu) => (
                  <p key={edu.id} className="break-inside-avoid text-slate-900">
                    <span className="font-bold text-black">
                      {edu.institution}
                    </span>
                    {edu.degree.trim() && <span> — {edu.degree}</span>}
                    {edu.year.trim() && <span> | {edu.year}</span>}
                    {edu.score.trim() && <span> | {edu.score}</span>}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Achievements & Activities */}
          {resume.achievements.some((a) => a.trim()) && (
            <div className="mt-2.5">
              <h3 className="border-b border-slate-900 pb-0.5 text-[10.5px] font-bold tracking-wider text-black uppercase">
                ACHIEVEMENTS & ACTIVITIES
              </h3>
              <ul className="mt-1 space-y-0.5 text-[9.6px] leading-[1.32] text-slate-900">
                {resume.achievements
                  .filter((a) => a.trim())
                  .map((item, idx) => (
                    <li
                      key={`ach-${idx}`}
                      className="flex items-start gap-1.5"
                    >
                      <span aria-hidden="true" className="select-none">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* SECTION B (BELOW PREVIEW): STRUCTURED INPUT EDITORS (Hidden on Print) */}
      <section className="mx-auto max-w-[210mm] space-y-3 print:hidden">
        <div className="flex items-center justify-between pt-2">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Edit Resume Content
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Changes update the A4 preview live & save automatically
          </span>
        </div>

        {/* 1. Header & Contact */}
        <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleSection('header')}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
          >
            <div className="flex items-center gap-2.5">
              {openSections.header ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
              <User className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                1. Header & Contact
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {openSections.header ? 'Hide' : 'Edit'}
            </span>
          </button>

          {openSections.header && (
            <div className="grid gap-3 border-t border-slate-200/80 p-5 sm:grid-cols-2 dark:border-slate-800">
              {(
                [
                  { key: 'name', label: 'Name' },
                  { key: 'title', label: 'Target Title' },
                  { key: 'location', label: 'Location' },
                  { key: 'phone', label: 'Phone' },
                  { key: 'email', label: 'Email' },
                  { key: 'linkedin', label: 'LinkedIn' },
                  { key: 'github', label: 'GitHub' },
                  { key: 'portfolio', label: 'Portfolio' },
                ] as const
              ).map((field) => (
                <label
                  key={field.key}
                  className={
                    field.key === 'title' ? 'block sm:col-span-2' : 'block'
                  }
                >
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {field.label}
                  </span>
                  <input
                    type="text"
                    value={resume.header[field.key]}
                    onChange={(e) =>
                      updateResume((prev) => ({
                        ...prev,
                        header: {
                          ...prev.header,
                          [field.key]: e.target.value,
                        },
                      }))
                    }
                    className="mt-1 w-full rounded-md border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-sm text-slate-900 focus:border-emerald-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
                  />
                </label>
              ))}
            </div>
          )}
        </div>

        {/* 2. Professional Summary */}
        <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleSection('summary')}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
          >
            <div className="flex items-center gap-2.5">
              {openSections.summary ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
              <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                2. Professional Summary
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {resume.summary.length} chars
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {openSections.summary ? 'Hide' : 'Edit'}
            </span>
          </button>

          {openSections.summary && (
            <div className="border-t border-slate-200/80 p-5 dark:border-slate-800">
              <textarea
                rows={4}
                value={resume.summary}
                onChange={(e) =>
                  updateResume((prev) => ({
                    ...prev,
                    summary: e.target.value,
                  }))
                }
                className="w-full rounded-md border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-emerald-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
              />
              <p className="mt-1.5 text-right text-xs text-slate-500 dark:text-slate-400">
                {resume.summary.length} characters
              </p>
            </div>
          )}
        </div>

        {/* 3. Technical Skills */}
        <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleSection('skills')}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
          >
            <div className="flex items-center gap-2.5">
              {openSections.skills ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
              <Wrench className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                3. Technical Skills (Add / Remove Tech Chips)
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {resume.skills.length} categories
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {openSections.skills ? 'Hide' : 'Edit'}
            </span>
          </button>

          {openSections.skills && (
            <div className="space-y-4 border-t border-slate-200/80 p-5 dark:border-slate-800">
              {resume.skills.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-md border border-slate-200/80 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-950/30"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={cat.category}
                      onChange={(e) =>
                        updateResume((prev) => ({
                          ...prev,
                          skills: prev.skills.map((c) =>
                            c.id === cat.id
                              ? { ...c, category: e.target.value }
                              : c,
                          ),
                        }))
                      }
                      className="rounded border border-transparent bg-transparent px-1 py-0.5 text-xs font-semibold text-slate-900 hover:border-slate-200 focus:border-emerald-400 focus:bg-white focus:outline-none dark:text-slate-100 dark:hover:border-slate-700 dark:focus:bg-slate-800"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveSkillCategory(cat.id)}
                      aria-label={`Remove ${cat.category} category`}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {cat.skills.map((skill, idx) => (
                      <span
                        key={`${cat.id}-${skill}-${idx}`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(cat.id, idx)}
                          aria-label={`Remove ${skill}`}
                          className="rounded text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 flex gap-2">
                    <input
                      type="text"
                      placeholder="+ Add tech..."
                      value={newSkillInputs[cat.id] ?? ''}
                      onChange={(e) =>
                        setNewSkillInputs((prev) => ({
                          ...prev,
                          [cat.id]: e.target.value,
                        }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          handleAddSkill(cat.id)
                        }
                      }}
                      className="flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddSkill(cat.id)}
                      className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-emerald-700"
                    >
                      <Plus className="h-3 w-3" />
                      Add
                    </button>
                  </div>

                  {/* Smart Career DB Suggestions */}
                  {(() => {
                    const allSuggestions = getSkillSuggestionsForCategory(
                      cat.id,
                      cat.category,
                    )
                    if (allSuggestions.length === 0) return null

                    const existingSet = new Set(
                      cat.skills.map((s) => s.trim().toLowerCase()),
                    )
                    const remainingCount = allSuggestions.filter(
                      (s) => !existingSet.has(s.name.trim().toLowerCase()),
                    ).length
                    const isSugOpen = Boolean(openSuggestions[cat.id])
                    const activeTrack = suggestionFilter[cat.id] ?? 'all'
                    const filteredSuggestions =
                      activeTrack === 'all'
                        ? allSuggestions
                        : allSuggestions.filter((s) => s.track === activeTrack)

                    return (
                      <div className="mt-2.5 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSuggestions((prev) => ({
                              ...prev,
                              [cat.id]: !prev[cat.id],
                            }))
                          }
                          aria-expanded={isSugOpen}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 transition-colors hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
                        >
                          {isSugOpen ? (
                            <ChevronDown className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5" />
                          )}
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>
                            Suggest from Career DB (Startup · MNC · GCC)
                          </span>
                          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {remainingCount} new
                          </span>
                        </button>

                        {isSugOpen && (
                          <div className="mt-2.5 space-y-2.5 rounded-md border border-slate-200/80 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                            {/* Track Filter Pills */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              {(
                                [
                                  { id: 'all', label: 'All Tracks' },
                                  { id: 'startup', label: 'Startup' },
                                  { id: 'mnc', label: 'MNC / GCC' },
                                  { id: 'ai-scale', label: 'AI & Scale' },
                                ] as const
                              ).map((pill) => {
                                const selected = activeTrack === pill.id
                                return (
                                  <button
                                    key={pill.id}
                                    type="button"
                                    onClick={() =>
                                      setSuggestionFilter((prev) => ({
                                        ...prev,
                                        [cat.id]: pill.id,
                                      }))
                                    }
                                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                                      selected
                                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                    }`}
                                  >
                                    {pill.id === 'startup' && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    )}
                                    {pill.id === 'mnc' && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    )}
                                    {pill.id === 'ai-scale' && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                                    )}
                                    {pill.label}
                                  </button>
                                )
                              })}
                            </div>

                            {/* Clickable Suggestion Chips */}
                            <div className="flex flex-wrap gap-1.5">
                              {filteredSuggestions.map((sug) => {
                                const alreadyAdded = existingSet.has(
                                  sug.name.trim().toLowerCase(),
                                )
                                const trackStyle =
                                  sug.track === 'startup'
                                    ? 'border-emerald-200/90 bg-emerald-50/60 text-emerald-800 hover:border-emerald-300 hover:bg-emerald-100/70 dark:border-emerald-800/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                                    : sug.track === 'mnc'
                                      ? 'border-emerald-200/90 bg-emerald-50/60 text-emerald-800 hover:border-emerald-300 hover:bg-emerald-100/70 dark:border-emerald-800/80 dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                                      : 'border-amber-200/90 bg-amber-50/60 text-amber-800 hover:border-amber-300 hover:bg-amber-100/70 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/60'
                                const dotColor =
                                  sug.track === 'startup'
                                    ? 'bg-emerald-500'
                                    : sug.track === 'mnc'
                                      ? 'bg-emerald-500'
                                      : 'bg-amber-500'

                                return (
                                  <button
                                    key={`${cat.id}-sug-${sug.name}`}
                                    type="button"
                                    disabled={alreadyAdded}
                                    onClick={() =>
                                      handleAddSuggestedSkill(cat.id, sug.name)
                                    }
                                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-all duration-150 ${
                                      alreadyAdded
                                        ? 'cursor-default border-slate-200 bg-slate-100/80 text-slate-400 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-500'
                                        : `${trackStyle} active:scale-[0.98]`
                                    }`}
                                  >
                                    {alreadyAdded ? (
                                      <Check className="h-3 w-3 text-emerald-500" />
                                    ) : (
                                      <span
                                        className={`h-1.5 w-1.5 rounded-full ${dotColor}`}
                                      />
                                    )}
                                    <span>
                                      {alreadyAdded
                                        ? `${sug.name} ✓ Added`
                                        : `+ ${sug.name}`}
                                    </span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })()}
                </div>
              ))}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <input
                  type="text"
                  placeholder="New skill category name (e.g., Mobile / Security)"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddSkillCategory()
                    }
                  }}
                  className="flex-1 rounded-md border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={handleAddSkillCategory}
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add New Skill Category
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 4. Projects */}
        <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleSection('projects')}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
          >
            <div className="flex items-center gap-2.5">
              {openSections.projects ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
              <Briefcase className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                4. Projects (Add / Edit / Remove)
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {resume.projects.length} projects
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {openSections.projects ? 'Hide' : 'Edit'}
            </span>
          </button>

          {openSections.projects && (
            <div className="space-y-4 border-t border-slate-200/80 p-5 dark:border-slate-800">
              {resume.projects.map((proj, pIdx) => (
                <div
                  key={proj.id}
                  className="space-y-3 rounded-md border border-slate-200/80 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-950/30"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                      Project {pIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateResume((prev) => ({
                          ...prev,
                          projects: prev.projects.filter(
                            (p) => p.id !== proj.id,
                          ),
                        }))
                      }
                      aria-label="Delete project"
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block sm:col-span-2">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        Title
                      </span>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          updateResume((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, title: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        Tech Stack
                      </span>
                      <input
                        type="text"
                        value={proj.techStack}
                        onChange={(e) =>
                          updateResume((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, techStack: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        GitHub / Live Link Label
                      </span>
                      <input
                        type="text"
                        value={proj.linkLabel}
                        onChange={(e) =>
                          updateResume((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, linkLabel: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        Link URL
                      </span>
                      <input
                        type="text"
                        value={proj.linkUrl}
                        onChange={(e) =>
                          updateResume((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id
                                ? { ...p, linkUrl: e.target.value }
                                : p,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                      Impact Bullets
                    </span>
                    {proj.bullets.map((bullet, bIdx) => (
                      <div key={`${proj.id}-eb-${bIdx}`} className="flex gap-2">
                        <textarea
                          rows={2}
                          value={bullet}
                          onChange={(e) =>
                            updateResume((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id
                                  ? {
                                      ...p,
                                      bullets: p.bullets.map((b, i) =>
                                        i === bIdx ? e.target.value : b,
                                      ),
                                    }
                                  : p,
                              ),
                            }))
                          }
                          className="flex-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs leading-relaxed text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateResume((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id
                                  ? {
                                      ...p,
                                      bullets: p.bullets.filter(
                                        (_, i) => i !== bIdx,
                                      ),
                                    }
                                  : p,
                              ),
                            }))
                          }
                          aria-label="Delete bullet"
                          className="self-start rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        updateResume((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id
                              ? { ...p, bullets: [...p.bullets, ''] }
                              : p,
                          ),
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-emerald-200 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Plus className="h-3 w-3" />
                      Add Bullet
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddProject}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Project
              </button>
            </div>
          )}
        </div>

        {/* 5. Education */}
        <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleSection('education')}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
          >
            <div className="flex items-center gap-2.5">
              {openSections.education ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
              <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                5. Education (Add / Edit / Remove)
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {resume.education.length} entries
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {openSections.education ? 'Hide' : 'Edit'}
            </span>
          </button>

          {openSections.education && (
            <div className="space-y-3 border-t border-slate-200/80 p-5 dark:border-slate-800">
              {resume.education.map((edu) => (
                <div
                  key={edu.id}
                  className="grid gap-2.5 rounded-md border border-slate-200/80 bg-slate-50/50 p-3.5 sm:grid-cols-12 dark:border-slate-800 dark:bg-slate-950/30"
                >
                  <label className="block sm:col-span-5">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Institution
                    </span>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) =>
                        updateResume((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id
                              ? { ...item, institution: e.target.value }
                              : item,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </label>
                  <label className="block sm:col-span-3">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Degree / Stream
                    </span>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) =>
                        updateResume((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id
                              ? { ...item, degree: e.target.value }
                              : item,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Year
                    </span>
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) =>
                        updateResume((prev) => ({
                          ...prev,
                          education: prev.education.map((item) =>
                            item.id === edu.id
                              ? { ...item, year: e.target.value }
                              : item,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </label>
                  <div className="flex items-end gap-1.5 sm:col-span-2">
                    <label className="block flex-1">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        Score (Opt.)
                      </span>
                      <input
                        type="text"
                        value={edu.score}
                        onChange={(e) =>
                          updateResume((prev) => ({
                            ...prev,
                            education: prev.education.map((item) =>
                              item.id === edu.id
                                ? { ...item, score: e.target.value }
                                : item,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-900 focus:border-emerald-400 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateResume((prev) => ({
                          ...prev,
                          education: prev.education.filter(
                            (item) => item.id !== edu.id,
                          ),
                        }))
                      }
                      aria-label="Delete education entry"
                      className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddEducation}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Education
              </button>
            </div>
          )}
        </div>

        {/* 6. Achievements & Activities */}
        <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleSection('achievements')}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
          >
            <div className="flex items-center gap-2.5">
              {openSections.achievements ? (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400" />
              )}
              <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                6. Achievements & Activities (Add / Edit / Remove)
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {resume.achievements.length} items
              </span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {openSections.achievements ? 'Hide' : 'Edit'}
            </span>
          </button>

          {openSections.achievements && (
            <div className="space-y-2.5 border-t border-slate-200/80 p-5 dark:border-slate-800">
              {resume.achievements.map((item, idx) => (
                <div key={`edit-ach-${idx}`} className="flex gap-2">
                  <textarea
                    rows={2}
                    value={item}
                    onChange={(e) =>
                      updateResume((prev) => ({
                        ...prev,
                        achievements: prev.achievements.map((a, i) =>
                          i === idx ? e.target.value : a,
                        ),
                      }))
                    }
                    className="flex-1 rounded-md border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs leading-relaxed text-slate-900 focus:border-emerald-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateResume((prev) => ({
                        ...prev,
                        achievements: prev.achievements.filter(
                          (_, i) => i !== idx,
                        ),
                      }))
                    }
                    aria-label="Delete achievement"
                    className="self-start rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddAchievement}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Achievement
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

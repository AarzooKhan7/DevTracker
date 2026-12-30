# DevTrack — Learning Tracker & Career OS

A minimalist, 100% client-side engineering learning tracker, 6-month execution roadmap, project workbench, and ATS-friendly resume builder. Designed with a clean Linear/Notion-inspired Slate & Emerald Green aesthetic, full dark mode, and automatic `localStorage` persistence—requiring zero backend or database setup.

---

## Key Features

### Daily Workspace
- **Daily Tracker (`Jan 2027 – Jun 2027`)**
  - Month-by-month progression calibrated to **3 hours/day (Mon–Sat)** with **Sunday Buffer Days**.
  - **Single Source of Truth**: Every syllabus task is referenced directly from `STACK_SYLLABI` and syncs two-way in real time with the **Syllabus** and **Roadmap** pages.
  - **Strict Sequential Locking**: Prevents skipping ahead until all required tasks on the current active day are completed (with an optional read-only override in settings).
  - **Customizable No-AI Struggle Timer**: Built-in countdown timer (`15m`, `20m`, `30m`, `45m`, `60m`, or custom minutes) with Web Audio completion chime and a **No-AI Struggle Verified** toggle.
  - **Inline DSA Problem Logger**: Track problem name, pattern, difficulty, time taken, and cold-solve status (automatically flags non-cold solves for revision).
  - **Daily Accountability**: Study hours stepper, GitHub commit/PR URL tracking, 10-minute English walkthrough toggle, quick notes, and custom sub-tasks.
- **Dashboard & Reports**
  - Top KPI strip: Study Streak, Total Hours Logged, Month Completion %, DSA Tracker (Solved / Cold-Solve Rate / Revision Queue), and Live Projects Shipped.
  - 28-day consistency heatmap, weekly hours bar chart, domain mastery bars, and a **DSA Revision Queue** with 1-click *Mark Revised Cold*.
  - Auto-generated **Weekly Report Card** with **Copy Markdown Report** and **Print / Save PDF**.
- **Master Tech Stack Syllabus**
  - Categorized across all 4 career tracks (*Internship Startup → Product Startups → Mass Recruiters → MNCs & GCCs*) with live search, source filters (`W3Schools` / `Official Docs`), and shared stack sync.
- **6-Month Roadmap**
  - Visual **"You Are Here"** sequential milestone bar across Months 1–6, collapsible monthly breakdowns, and custom topic additions per month.
- **Projects Workbench**
  - Structured build plans for **Tiffino** (Core Full-Stack) and **OpsPulse** (Flagship Multi-Tenant D2C Control Tower), including collapsible DB schemas, **Structured Tech Stack Breakdown**, **Resume Impact Map (Google XYZ Format)** with 1-click copy, level-by-level milestones, and a **Future Ideas** parking lot.
- **Resume Builder (ATS-Friendly Single-Page A4)**
  - Live single-column A4 resume preview (`Arial, Helvetica, sans-serif`) with `@media print` CSS isolating only the resume sheet for clean selectable-text PDF export.
  - Structured editors for Header & Contact, Summary, Technical Skills (including **Career DB Smart Suggestions** tagged by Startup, MNC/GCC, and AI & Scale tracks), Projects, Education, and Achievements.
  - **Export PDF**, **Copy Plain Text**, and **Reset to Final**.

### Career Knowledge Base
- **Career Blueprint & Tracks**: 3-phase career strategy, 4 resume tech stacks, market reality, and CGPA eligibility targets.
- **Tech Stack Ladder**: Layered roadmap from core foundations to production scale.
- **Hiring Playbook & Portals**: Startup CTO hiring bar, resume rules, mass recruiter tracks, official portals checklist, and red-flag avoidance.
- **Pillars & Projects**: Core engineering pillars and flagship project guardrails.

### Productivity & Data Safety
- **Top-Bar Notification Bell**: Shows pending tasks on the current active day and jumps directly to the relevant section when clicked.
- **Full JSON Backup**: Export and import all progress across all `localStorage` stores in a single `.json` file.

---

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) + [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build & Server**: [Vite 8](https://vite.dev/) + [Nitro](https://nitro.build/)
- **Tooling**: ESLint (`@tanstack/eslint-config`) + Prettier

---

## Project Structure

```text
src/
├── components/
│   ├── AppShell.tsx               # Persistent sidebar, mobile drawer, top bar, print shell
│   ├── DailyTrackerView.tsx       # Sequential daily workspace, blocks & accountability
│   ├── DashboardView.tsx          # KPIs, heatmap, weekly reports, DSA revision queue
│   ├── MasterSyllabusView.tsx     # 4-track syllabus checklists with shared stack sync
│   ├── RoadmapView.tsx            # 6-month sequential milestone bar & custom topics
│   ├── ProjectsView.tsx           # Tiffino & OpsPulse workbench + XYZ Impact Map
│   ├── ResumeBuilderView.tsx      # Live A4 preview, @media print PDF export & editors
│   ├── NoAiTimer.tsx              # Customizable No-AI struggle countdown timer
│   ├── DsaLoggerModal.tsx         # Modal for logging DSA problems
│   ├── NotificationBell.tsx       # Pending task reminder dropdown
│   ├── CareerBlueprintView.tsx    # Master blueprint, 4 stacks & 6-month map
│   ├── TechStackLadderView.tsx    # Layered tech stack progression
│   ├── HiringPlaybookView.tsx     # CTO bar, mass recruiters & official portals
│   └── PillarsProjectsView.tsx    # Core pillars & project guardrails
├── data/
│   ├── roadmapData.ts             # 6-month daily schedule referencing STACK_SYLLABI IDs
│   ├── syllabusData.ts            # Master stack dictionary & 4-track mappings
│   ├── roadmapTimelineData.ts     # 6-month macro roadmap metadata
│   ├── projectsData.ts            # Tiffino & OpsPulse specs, stacks & XYZ impact map
│   ├── defaultResumeData.ts       # Pre-loaded ATS resume data
│   ├── skillSuggestionsData.ts    # Curated Startup / MNC / AI & Scale skill chips
│   ├── careerBlueprintData.ts     # Career blueprint & strategy data
│   └── hiringPlaybookData.ts      # Hiring playbook & portals data
├── hooks/
│   ├── useTrackerStore.ts         # Core daily state, DSA log, dark mode & JSON backup
│   ├── useSyllabusStore.ts        # Syllabus topic completion store
│   ├── useRoadmapCustomStore.ts   # Custom roadmap topics store
│   ├── useProjectsStore.ts        # Project milestones, URLs & future ideas store
│   └── useResumeStore.ts          # Resume Builder state store
├── routes/
│   ├── __root.tsx                 # Root HTML shell & theme initialization
│   └── index.tsx                  # Main application entry & view switching
├── types/
│   └── tracker.ts                 # Shared TypeScript interfaces
├── utils/
│   └── dayProgressHelpers.ts      # Sequential locking & pending reminder helpers
└── styles.css                     # Tailwind CSS v4, animations & A4 print styles
```

---

## LocalStorage Persistence

All user data is stored locally in the browser and included in the **Export / Import JSON** backup:

| Key | Purpose |
| --- | --- |
| `devtrack_learning_tracker_v1` | Daily progress, study hours, commit URLs, notes, DSA log, timer duration, dark mode |
| `devtrack_syllabus_v2` | Checked syllabus topic IDs synced across all tracks, Daily Tracker, and Roadmap |
| `devtrack_roadmap_custom_v1` | Custom topics added per month inside the Roadmap page |
| `devtrack_projects_v1` | Project milestone checkboxes, live URLs, and repo URLs |
| `devtrack_project_ideas_v1` | Future project ideas parking lot |
| `devtrack_resume_v1` | Live Resume Builder data |

---

## Getting Started

### Prerequisites
- Node.js `18+` (or `20+` recommended)
- `npm`

### Installation & Local Development

```bash
# Install dependencies
npm install

# Start the development server on http://localhost:3000
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port `3000` |
| `npm run build` | Build client, SSR, and Nitro production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run check` | Check formatting with Prettier |
| `npm run format` | Format files with Prettier and auto-fix ESLint issues |

---

## Deployment

The project includes `vercel.json` and builds cleanly with `npm run build` for zero-config deployment on **Vercel**.

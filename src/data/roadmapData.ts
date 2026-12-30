import type {
  BlueprintPhase,
  CoreDataFieldSpec,
  DailyRhythmBlock,
  DayRoadmapItem,
  MacroMonth,
  PlaybookSection,
  PracticeTask,
  SyllabusDomain,
  SyllabusRefStackId,
  SyllabusTaskRef,
  WeekMeta,
} from '#/types/tracker'

export const DOCUMENT_HEADER = {
  title: 'LEARNING TRACKER AND ROADMAP',
  subtitle:
    'Full-Stack Internship (₹20–25k/mo) → Full-Time Engineering (₹7–8+ LPA) → MNC/GCC Scale Blueprint',
  ownerLine:
    'Owner: Arzoo Khan | Execution Start: January 2027 (Daily 3-Hour Commitment, Mon–Sat + Sunday Buffer) | Single Source of Truth',
  section1Intro:
    'This document consolidates the complete career strategy, hiring rules, full-stack technical syllabus, and Month-1 day-by-day execution plan synthesized across all strategy and resume planning documents. Research is officially closed—from Day 1 onward, every hour goes into building verifiable engineering proof.',
}

export const MASTER_BLUEPRINT_PHASES: BlueprintPhase[] = [
  {
    phase: 'Months 1–6',
    primaryGoal: '₹20–25k/mo Paid Internship',
    whatYouFocusOn:
      'Core TypeScript + React/Next.js + Node/Express + PostgreSQL/Prisma + Redis + Docker + AWS + Applied AI (1 Simple Project + 1 Flagship Project)',
    constantsRunningUnderneath:
      'Java DSA (daily) + Core CS + English & Communication + CGPA Protection (6.5–7.0+ target, 0 backlogs)',
  },
  {
    phase: 'Month 7 → Graduation',
    primaryGoal: '₹7–8+ LPA Full-Time Role',
    whatYouFocusOn:
      'Path A (Product Startups): Deep TypeScript, Next.js, Node, Cloud, LLD & system depth. Path B (MNCs & Mass Recruiters — TCS Digital/Prime, Infosys DSE/SP, Capgemini Exceller, Cognizant GenC Next, HCLTech, Siemens): Add Core Java Internals + Spring Boot + 4–6 week Aptitude/Reasoning/Voice sprint before drives.',
    constantsRunningUnderneath:
      'Cloud & DevOps + Databases/SQL + Applied AI + React + DSA & Core CS',
  },
  {
    phase: '1–2 Years Post-Grad',
    primaryGoal: '₹14–18+ LPA Switch',
    whatYouFocusOn:
      'Position as Full-Stack Java Developer (Spring Boot + React + Microservices + Cloud + AI) or Senior Product Full-Stack Engineer.',
    constantsRunningUnderneath:
      'Deep Distributed Scale: Apache Kafka, Kubernetes (K8s), Terraform, Observability & HLD',
  },
]

export const LOCKED_POSITIONING_SECTION: PlaybookSection = {
  id: 'locked-positioning',
  code: '1.2',
  title: 'Locked Positioning & Project Strategy',
  bullets: [
    {
      label: 'Stage 1 Identity (Months 1–6)',
      text: 'Full-Stack Developer (TypeScript, React/Next.js, Node.js, PostgreSQL, Docker, AWS). Do NOT touch Spring Boot, Kafka, Kubernetes, or Aptitude until Month 7.',
    },
    {
      label: 'Locked Build Strategy (1 Simple + 1 Flagship)',
      text: 'Two sequential, verifiable production builds:',
      subBullets: [
        'Project 1 (Simple Core Build — Hard Time Box: 3–4 Weeks Max in Month 2): Clean TypeScript + React/Next.js + Node/Express + PostgreSQL/Prisma + JWT/RBAC + Zod validation, deployed live. No Redis, Docker, or AI—purpose is raw backend/DB fluency without AI crutches and an early live link.',
        'Project 2 (Flagship Scalable System — 8–10 Weeks in Months 3–4): Full production architecture adding Redis (caching, TTL locks, rate limiting), WebSockets or Razorpay webhooks, Docker + Docker Compose, GitHub Actions CI/CD, AWS (EC2/RDS/S3/IAM), Vitest/Playwright tests, and Applied AI (RAG with pgvector, streaming SSE, Zod structured JSON outputs, optional MCP server). Designed statelessly so a module can later be extracted into Spring Boot in Month 7+.',
      ],
    },
    {
      label: 'Academic Eligibility Floor',
      text: 'Protect semester exam weeks to target 8.5–9.0 SGPA and pull overall CGPA toward 7.0+ with zero active backlogs (60% clears TCS/Infosys/Cognizant; 65% unlocks Accenture/Deloitte; 70% unlocks HCLTech Polaris ₹10L, EPAM ₹8.48L, and strong German public university admits). Never mismatch CGPA-to-percentage formulas across official portals.',
    },
  ],
}

export const PLAYBOOK_SECTIONS: PlaybookSection[] = []
export const SYLLABUS_DOMAINS: SyllabusDomain[] = []

export const MACRO_EXECUTION_MAP: MacroMonth[] = [
  {
    month: 'Month 1 (Jan 2027)',
    primaryLearningAndBuildFocus:
      'JavaScript (Basics → Objects/Closures → Async/Promises → DOM/Fetch/Debugging)',
    javaDsaMilestone:
      'Java (Basics → OOP → Collections → Lambdas/File Handling) + DSA (Sorting, Searching, Linked Lists, Stacks, Queues, Hash Tables, Trees, BST, AVL)',
    coreCsAndCommFocus:
      'Git & GitHub + Core CS (DBMS, OS, CN, OOP) + daily 10-min English walkthrough',
    concreteDeliverable:
      'Month-1 JS DOM/Fetch capstone + Java DSA implementations + ~20–25 cold LeetCode problems',
  },
  {
    month: 'Month 2 (Feb 2027)',
    primaryLearningAndBuildFocus:
      'TypeScript, React, Tailwind/Shadcn, Next.js App Router, Node/Express, PostgreSQL, Prisma ORM, JWT + RBAC → BUILD & SHIP PROJECT 1',
    javaDsaMilestone:
      '30–35 problems (Binary Search, Linked Lists, Stacks & Queues); total ~55–60 solved',
    coreCsAndCommFocus:
      'DBMS ACID, normalization, auth/cookies vs JWT, debugging logs without AI',
    concreteDeliverable:
      'Project 1 live URL + architectural README; export 1-Page V1 Resume; optimize LinkedIn',
  },
  {
    month: 'Month 3 (Mar 2027)',
    primaryLearningAndBuildFocus:
      'Vitest API/unit tests, Docker + Docker Compose, GitHub Actions CI/CD, Linux CLI & Nginx, AWS (EC2/RDS/S3/IAM), Redis → PROJECT 2 CORE & INFRA',
    javaDsaMilestone:
      '30 problems (Trees, BST, Recursion, Backtracking); weekly LeetCode contests; total ~90 solved',
    coreCsAndCommFocus:
      'Operating Systems + Advanced SQL (CTEs, Window Functions, EXPLAIN ANALYZE)',
    concreteDeliverable:
      'Project 2 containerized & deployed live on AWS with CI/CD pipeline + Redis caching/rate limiting verified',
  },
  {
    month: 'Month 4 (Apr 2027)',
    primaryLearningAndBuildFocus:
      'WebSockets / SSE, Webhooks & Razorpay, Applied GenAI (Vercel AI SDK, Zod structured JSON, pgvector RAG, optional MCP server), Playwright E2E → FINISH PROJECT 2',
    javaDsaMilestone: '30 problems (Heaps, Greedy, Graphs); total ~120 solved',
    coreCsAndCommFocus:
      'Computer Networks (TCP/TLS/DNS) + OOP/SOLID & LLD basics + semester exam protection',
    concreteDeliverable:
      'Project 2 (Flagship) 100% live + 60-sec Loom demo + updated 1-Page V2 Resume',
  },
  {
    month: 'Month 5 (May 2027)',
    primaryLearningAndBuildFocus:
      'Codebase polish, live debugging drills without AI, 24–72h mock take-home sprints, high-volume internship outreach',
    javaDsaMilestone:
      '25–30 problems (Graphs + 1D DP basics + revision of missed Mediums); total ~145–150 solved',
    coreCsAndCommFocus:
      'Full mock technical interviews (project trade-off defense + live SQL + Core CS Q&A)',
    concreteDeliverable:
      '15–20 targeted applications/week + 10–15 personalized founder/eng cold DMs & emails/week',
  },
  {
    month: 'Month 6 (Jun 2027)',
    primaryLearningAndBuildFocus:
      'Active startup interview loops, take-home assignments, live code-review rounds, offer evaluation & negotiation',
    javaDsaMilestone:
      'Timed 60-min OA mocks (2 Mediums cold) + Blind 75 / weak-pattern revision',
    coreCsAndCommFocus:
      'Refine communication, negotiate stipend/mentorship quality (check for real senior code reviews)',
    concreteDeliverable:
      'Lock ₹20–25k/month Full-Stack Internship; prepare clean handoff into Month 7 (Spring Boot + Full-Time Track)',
  },
]

export const DAILY_OPERATING_RHYTHM: DailyRhythmBlock[] = [
  {
    block: 'A',
    title: 'Section 1 — JavaScript',
    duration: '1 hr 00 min',
    description:
      'Synced directly to JavaScript topics: basics, objects, arrays, closures, async/Promises, DOM & Fetch.',
  },
  {
    block: 'B',
    title: 'Section 2 & 3 — Java (45m) + DSA (45m)',
    duration: '1 hr 30 min',
    description:
      'Core Java & Collections (45m) + DSA algorithms & LeetCode practice using the 20-min No-AI rule (45m).',
  },
  {
    block: 'C',
    title: 'Section 4 — Core CS, Git & Comm',
    duration: '30 min',
    description:
      'Git/GitHub + Core CS fundamentals + 10-min spoken English walkthrough. Sundays are Catch-Up/Review Buffer Days.',
  },
]

export const WEEK_METADATA: WeekMeta[] = [
  {
    weekNumber: 1,
    title: 'WEEK 1 (Jan 1 – Jan 3, 2027): Launch & First Buffer',
    goal: 'Set up JDK, Git & JS environment, learn core syntax/variables/arrays, and use Sunday Jan 3 as your first review buffer.',
    dayStart: 1,
    dayEnd: 3,
  },
  {
    weekNumber: 2,
    title: 'WEEK 2 (Jan 4 – Jan 10, 2027): Control Flow, Arrays & Basic Sorting',
    goal: 'Master JS strings/arrays/loops/maps, Java methods & recursion, Bubble/Selection/Insertion/Quick Sort, and Git branching.',
    dayStart: 4,
    dayEnd: 10,
  },
  {
    weekNumber: 3,
    title: 'WEEK 3 (Jan 11 – Jan 17, 2027): Scope, Closures, Java OOP & Searching',
    goal: 'Master JS scope/prototypes/closures/classes, Java OOP (Encapsulation, Inheritance, Interfaces), Merge/Binary Search & Linked Lists.',
    dayStart: 11,
    dayEnd: 17,
  },
  {
    weekNumber: 4,
    title: 'WEEK 4 (Jan 18 – Jan 24, 2027): Async JS, Java Collections & Linear DSA',
    goal: 'Master JS Event Loop/Promises/Async-Await, Java ArrayList/HashMap/HashSet, and Stacks, Queues & Hash Tables.',
    dayStart: 18,
    dayEnd: 24,
  },
  {
    weekNumber: 5,
    title: 'WEEK 5 (Jan 25 – Jan 31, 2027): DOM, Fetch API, Java Wrap-Up & Trees/BST',
    goal: 'Finish JavaScript (DOM, Web Storage, Fetch, Debugging), Java (Exceptions, Threads, Lambdas, File Handling), and DSA Trees/BST/AVL.',
    dayStart: 25,
    dayEnd: 31,
  },
]

export interface MonthMeta {
  monthNumber: number
  shortLabel: string
  title: string
  subtitle: string
  dayStart: number
  dayEnd: number
}

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

function formatCalendarDate(year: number, monthIndex0: number, day: number) {
  const dt = new Date(Date.UTC(year, monthIndex0, day))
  const wd = WEEKDAY_NAMES[dt.getUTCDay()]
  const mn = MONTH_SHORT_NAMES[monthIndex0]
  const iso = `${year}-${String(monthIndex0 + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  return {
    dateIso: iso,
    dateLabel: `${wd}, ${mn} ${day}`,
    isSunday: dt.getUTCDay() === 0,
  }
}

function makeRangeRefs(
  stackId: SyllabusRefStackId,
  startIdx: number,
  endIdx: number,
): SyllabusTaskRef[] {
  const refs: SyllabusTaskRef[] = []
  for (let i = startIdx; i <= endIdx; i++) {
    refs.push({ stackId, topicIndex: i })
  }
  return refs
}

function distributeRefs(
  refs: SyllabusTaskRef[],
  studyDayCount: number,
): SyllabusTaskRef[][] {
  const buckets: SyllabusTaskRef[][] = Array.from(
    { length: studyDayCount },
    () => [],
  )
  if (studyDayCount === 0 || refs.length === 0) return buckets
  refs.forEach((ref, idx) => {
    const bucketIdx = Math.min(
      studyDayCount - 1,
      Math.floor((idx * studyDayCount) / refs.length),
    )
    buckets[bucketIdx].push(ref)
  })
  return buckets
}

interface MonthGeneratorConfig {
  monthNumber: number
  year: number
  monthIndex0: number
  daysInMonth: number
  startDayNumber: number
  weekGoal: string
  jsTsRefs: SyllabusTaskRef[]
  javaRefs: SyllabusTaskRef[]
  dsaRefs: SyllabusTaskRef[]
  coreCsRefs: SyllabusTaskRef[]
  fallbackPractice: {
    jsTs: string
    java: string
    dsa: string
    coreCs: string
    proof: string
  }
}

function generateMonthSchedule(cfg: MonthGeneratorConfig): {
  days: DayRoadmapItem[]
  weeks: WeekMeta[]
} {
  const calendarDays = Array.from({ length: cfg.daysInMonth }, (_, i) => {
    const info = formatCalendarDate(cfg.year, cfg.monthIndex0, i + 1)
    return {
      dayOfMonth: i + 1,
      dayNumber: cfg.startDayNumber + i,
      ...info,
    }
  })

  const studyIndices = calendarDays
    .map((d, idx) => (!d.isSunday ? idx : -1))
    .filter((idx) => idx !== -1)

  const jsBuckets = distributeRefs(cfg.jsTsRefs, studyIndices.length)
  const javaBuckets = distributeRefs(cfg.javaRefs, studyIndices.length)
  const dsaBuckets = distributeRefs(cfg.dsaRefs, studyIndices.length)
  const csBuckets = distributeRefs(cfg.coreCsRefs, studyIndices.length)

  // Group calendar days into Monday-Sunday (or partial first) weeks
  const weeks: WeekMeta[] = []
  let currentWeekNum = 1
  let weekStartDayNum = calendarDays[0].dayNumber

  const dayToWeekNum = new Map<number, number>()
  calendarDays.forEach((d, idx) => {
    dayToWeekNum.set(d.dayNumber, currentWeekNum)
    if (d.isSunday || idx === calendarDays.length - 1) {
      const startDate = calendarDays.find(
        (c) => c.dayNumber === weekStartDayNum,
      )!
      weeks.push({
        weekNumber: currentWeekNum,
        title: `WEEK ${currentWeekNum} (${startDate.dateLabel} – ${d.dateLabel}, ${cfg.year})`,
        goal: cfg.weekGoal,
        dayStart: weekStartDayNum,
        dayEnd: d.dayNumber,
      })
      if (idx < calendarDays.length - 1) {
        currentWeekNum += 1
        weekStartDayNum = calendarDays[idx + 1].dayNumber
      }
    }
  })

  let studyCursor = 0
  const days: DayRoadmapItem[] = calendarDays.map((cal) => {
    const wkNum = dayToWeekNum.get(cal.dayNumber) ?? 1
    const wkMeta = weeks.find((w) => w.weekNumber === wkNum) ?? weeks[0]

    if (cal.isSunday) {
      return {
        dayNumber: cal.dayNumber,
        monthNumber: cfg.monthNumber,
        dateIso: cal.dateIso,
        dateLabel: cal.dateLabel,
        isBufferDay: true,
        weekNumber: wkNum,
        weekTitle: wkMeta.title,
        weekGoal: wkMeta.goal,
        syllabusRefs: { JS_TS: [], JAVA: [], DSA: [], CORE_CS: [] },
        practiceTasks: {
          JS_TS: [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-buf-js`,
              label: `Buffer: Review & catch up on this week's ${cfg.fallbackPractice.jsTs}`,
            },
          ],
          JAVA: [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-buf-java`,
              label: `Buffer: Consolidate ${cfg.fallbackPractice.java}`,
            },
          ],
          DSA: [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-buf-dsa`,
              label: `Buffer: Timed 40-min cold re-solve of missed ${cfg.fallbackPractice.dsa}`,
            },
          ],
          CORE_CS: [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-buf-cs`,
              label: `Buffer: 2-min English walkthrough & weekly GitHub checkpoint`,
            },
          ],
          PROOF: [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-buf-p`,
              label: `Sunday Buffer Complete — Week ${wkNum} clean & verified`,
            },
          ],
        },
        dailyProof: `Sunday Buffer Complete — Week ${wkNum} clean & verified`,
      }
    }

    const sIdx = studyCursor++
    const jsForDay = jsBuckets[sIdx] ?? []
    const javaForDay = javaBuckets[sIdx] ?? []
    const dsaForDay = dsaBuckets[sIdx] ?? []
    const csForDay = csBuckets[sIdx] ?? []

    const jsPractice: PracticeTask[] =
      jsForDay.length === 0
        ? [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-js`,
              label: cfg.fallbackPractice.jsTs,
            },
          ]
        : []
    const javaPractice: PracticeTask[] =
      javaForDay.length === 0
        ? [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-java`,
              label: cfg.fallbackPractice.java,
            },
          ]
        : []
    const dsaPractice: PracticeTask[] =
      dsaForDay.length === 0
        ? [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-dsa`,
              label: cfg.fallbackPractice.dsa,
            },
          ]
        : []
    const csPractice: PracticeTask[] =
      csForDay.length === 0
        ? [
            {
              id: `m${cfg.monthNumber}-d${cal.dayNumber}-cs`,
              label: cfg.fallbackPractice.coreCs,
            },
          ]
        : []

    return {
      dayNumber: cal.dayNumber,
      monthNumber: cfg.monthNumber,
      dateIso: cal.dateIso,
      dateLabel: cal.dateLabel,
      weekNumber: wkNum,
      weekTitle: wkMeta.title,
      weekGoal: wkMeta.goal,
      syllabusRefs: {
        JS_TS: jsForDay,
        JAVA: javaForDay,
        DSA: dsaForDay,
        CORE_CS: csForDay,
      },
      practiceTasks: {
        JS_TS: jsPractice,
        JAVA: javaPractice,
        DSA: dsaPractice,
        CORE_CS: csPractice,
        PROOF: [
          {
            id: `m${cfg.monthNumber}-d${cal.dayNumber}-proof`,
            label: `${cfg.fallbackPractice.proof} (${cal.dateLabel})`,
          },
        ],
      },
      dailyProof: `${cfg.fallbackPractice.proof} (${cal.dateLabel})`,
    }
  })

  return { days, weeks }
}

const MONTH_2 = generateMonthSchedule({
  monthNumber: 2,
  year: 2027,
  monthIndex0: 1,
  daysInMonth: 28,
  startDayNumber: 32,
  weekGoal:
    'Complete TypeScript, wrap up Core Java, master Hash Tables & Trees/BST/AVL, and complete React.js.',
  jsTsRefs: [
    ...makeRangeRefs('typescript', 1, 19),
    ...makeRangeRefs('react', 1, 22),
  ],
  javaRefs: makeRangeRefs('java', 29, 34),
  dsaRefs: makeRangeRefs('dsa', 17, 26),
  coreCsRefs: [],
  fallbackPractice: {
    jsTs: 'TypeScript + React hands-on component practice',
    java: 'Project 1 UI & TypeScript component drills',
    dsa: 'Solve 1–2 LeetCode Hashing/Tree problems (20-min No-AI)',
    coreCs: '10-min English code walkthrough + clean Git commit',
    proof: 'Push Month 2 daily TS/React & DSA commit',
  },
})

const MONTH_3 = generateMonthSchedule({
  monthNumber: 3,
  year: 2027,
  monthIndex0: 2,
  daysInMonth: 31,
  startDayNumber: 60,
  weekGoal:
    'Master Tailwind, Shadcn, Zod, RHF, TanStack Query, Zustand, Next.js App Router, and DSA Graphs & DP.',
  jsTsRefs: [
    ...makeRangeRefs('frontend-startup-ui', 1, 8),
    ...makeRangeRefs('nextjs', 1, 12),
  ],
  javaRefs: [],
  dsaRefs: makeRangeRefs('dsa', 27, 34),
  coreCsRefs: [],
  fallbackPractice: {
    jsTs: 'Next.js App Router + TanStack Query UI build drill',
    java: 'Project 1 (Simple Core Build) frontend & validation wiring',
    dsa: 'Solve 1–2 Graph / DP LeetCode Mediums cold',
    coreCs: '10-min English SSR/CSR & architecture walkthrough',
    proof: 'Push Month 3 Next.js & DSA progress commit',
  },
})

const MONTH_4 = generateMonthSchedule({
  monthNumber: 4,
  year: 2027,
  monthIndex0: 3,
  daysInMonth: 30,
  startDayNumber: 91,
  weekGoal:
    'Master Node.js, Express APIs, Auth/RBAC/WebSockets/Razorpay, PostgreSQL, and Prisma/Drizzle.',
  jsTsRefs: [
    ...makeRangeRefs('nodejs', 1, 9),
    ...makeRangeRefs('express-apis', 1, 15),
  ],
  javaRefs: [
    ...makeRangeRefs('postgresql', 1, 14),
    ...makeRangeRefs('prisma-drizzle', 1, 6),
  ],
  dsaRefs: [],
  coreCsRefs: [],
  fallbackPractice: {
    jsTs: 'Node/Express REST API & middleware build',
    java: 'PostgreSQL raw SQL + Prisma schema & query drill',
    dsa: 'Timed 45-min NeetCode 150 Medium drill (20-min No-AI)',
    coreCs: '10-min English API/SQL trade-off walkthrough',
    proof: 'Push Month 4 Backend & PostgreSQL commit',
  },
})

const MONTH_5 = generateMonthSchedule({
  monthNumber: 5,
  year: 2027,
  monthIndex0: 4,
  daysInMonth: 31,
  startDayNumber: 121,
  weekGoal:
    'Master Redis, Linux CLI, Docker, AWS Core, GitHub Actions CI/CD, and Vitest/Playwright testing.',
  jsTsRefs: [
    ...makeRangeRefs('redis', 1, 6),
    ...makeRangeRefs('testing-js', 1, 5),
  ],
  javaRefs: [
    ...makeRangeRefs('bash-linux', 1, 8),
    ...makeRangeRefs('docker', 1, 6),
    ...makeRangeRefs('aws-core', 1, 8),
    ...makeRangeRefs('cicd', 1, 6),
  ],
  dsaRefs: [],
  coreCsRefs: [],
  fallbackPractice: {
    jsTs: 'Project 2 Flagship: Redis caching/locks & Vitest/Playwright tests',
    java: 'Dockerize & deploy Project 2 on AWS with CI/CD',
    dsa: 'Timed 45-min DSA mixed-pattern Medium drill',
    coreCs: '10-min English infra & debugging walkthrough',
    proof: 'Push Month 5 DevOps, Redis & AWS milestone commit',
  },
})

const MONTH_6 = generateMonthSchedule({
  monthNumber: 6,
  year: 2027,
  monthIndex0: 5,
  daysInMonth: 30,
  startDayNumber: 152,
  weekGoal:
    'Integrate Applied GenAI (RAG/pgvector/SSE/MCP), review SQL/MySQL/MongoDB, and run Internship Outreach.',
  jsTsRefs: makeRangeRefs('applied-ai', 1, 10),
  javaRefs: [
    ...makeRangeRefs('sql', 1, 14),
    ...makeRangeRefs('mysql', 1, 6),
    ...makeRangeRefs('mongodb', 1, 10),
  ],
  dsaRefs: [],
  coreCsRefs: [],
  fallbackPractice: {
    jsTs: 'Project 2 Flagship: Applied AI polish, Loom demo & outreach',
    java: 'SQL/NoSQL interview query drills & schema review',
    dsa: '60-min OA mock (2 Mediums cold) + Blind 75 revision',
    coreCs: 'Mock interview defense + cold founder outreach DMs',
    proof: 'Ship Flagship update & log daily outreach/mock progress',
  },
})

export const MONTH_METADATA: MonthMeta[] = [
  {
    monthNumber: 1,
    shortLabel: 'Jan 2027',
    title: 'Month 1 — January 2027',
    subtitle: 'JS, Java Core, DSA Foundations, Git & Core CS',
    dayStart: 1,
    dayEnd: 31,
  },
  {
    monthNumber: 2,
    shortLabel: 'Feb 2027',
    title: 'Month 2 — February 2027',
    subtitle: 'TypeScript, React.js, Java Wrap-Up & Hashing/Trees',
    dayStart: 32,
    dayEnd: 59,
  },
  {
    monthNumber: 3,
    shortLabel: 'Mar 2027',
    title: 'Month 3 — March 2027',
    subtitle: 'Tailwind/Shadcn/TanStack/Zustand, Next.js & Graphs/DP',
    dayStart: 60,
    dayEnd: 90,
  },
  {
    monthNumber: 4,
    shortLabel: 'Apr 2027',
    title: 'Month 4 — April 2027',
    subtitle: 'Node.js, Express APIs/Auth, PostgreSQL & Prisma',
    dayStart: 91,
    dayEnd: 120,
  },
  {
    monthNumber: 5,
    shortLabel: 'May 2027',
    title: 'Month 5 — May 2027',
    subtitle: 'Redis, Linux, Docker, AWS, CI/CD & Testing',
    dayStart: 121,
    dayEnd: 151,
  },
  {
    monthNumber: 6,
    shortLabel: 'Jun 2027',
    title: 'Month 6 — June 2027',
    subtitle: 'Applied GenAI/RAG/MCP, SQL/DB Review & Outreach',
    dayStart: 152,
    dayEnd: 181,
  },
]

export const WEEK_METADATA_BY_MONTH: Record<number, WeekMeta[]> = {
  1: WEEK_METADATA,
  2: MONTH_2.weeks,
  3: MONTH_3.weeks,
  4: MONTH_4.weeks,
  5: MONTH_5.weeks,
  6: MONTH_6.weeks,
}

const RAW_MONTH_1_DAYS: Omit<DayRoadmapItem, 'monthNumber'>[] = [
  // ================= WEEK 1: Jan 1 – Jan 3, 2027 =================
  {
    dayNumber: 1,
    dateIso: '2027-01-01',
    dateLabel: 'Fri, Jan 1',
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 1 },
        { stackId: 'javascript', topicIndex: 2 },
        { stackId: 'javascript', topicIndex: 3 },
      ],
      JAVA: [
        { stackId: 'java', topicIndex: 1 },
        { stackId: 'java', topicIndex: 2 },
        { stackId: 'java', topicIndex: 3 },
      ],
      DSA: [
        { stackId: 'dsa', topicIndex: 1 },
        { stackId: 'dsa', topicIndex: 2, note: 'Paper trace' },
      ],
      CORE_CS: [
        { stackId: 'git', topicIndex: 1 },
        { stackId: 'git', topicIndex: 2 },
      ],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan1-p1',
          label: 'Initialize month1-foundations repo & push Day 1 JS/Java exercises',
        },
      ],
    },
    dailyProof: 'Initialize month1-foundations repo & push Day 1 JS/Java exercises',
  },
  {
    dayNumber: 2,
    dateIso: '2027-01-02',
    dateLabel: 'Sat, Jan 2',
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 4 },
        { stackId: 'javascript', topicIndex: 5 },
        { stackId: 'javascript', topicIndex: 6 },
      ],
      JAVA: [
        { stackId: 'java', topicIndex: 4 },
        { stackId: 'java', topicIndex: 5 },
      ],
      DSA: [{ stackId: 'dsa', topicIndex: 3 }],
      CORE_CS: [
        { stackId: 'git', topicIndex: 3 },
        { stackId: 'core-cs', topicIndex: 5, note: 'DNS & URL basics' },
      ],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan2-dsa-drill',
          label: 'Write array min/max & linear scan in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan2-p1',
          label: 'Push Day 2 JS function drills & Java array scan with clean commit',
        },
      ],
    },
    dailyProof: 'Push Day 2 JS function drills & Java array scan with clean commit',
  },
  {
    dayNumber: 3,
    dateIso: '2027-01-03',
    dateLabel: 'Sun, Jan 3',
    isBufferDay: true,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan3-js-buf',
          label: 'Buffer: Catch up on any unfinished Jan 1–2 JS syntax or function drills',
        },
      ],
      JAVA: [
        {
          id: 'jan3-java-buf',
          label: 'Buffer: Verify JDK 17/21 & IDE setup works cleanly without errors',
        },
      ],
      DSA: [
        {
          id: 'jan3-dsa-buf',
          label: 'Buffer: Re-trace Fibonacci (loop vs recursion) & array min/max on paper',
        },
      ],
      CORE_CS: [
        {
          id: 'jan3-cs-buf',
          label: 'Buffer: Review Git staging/commit flow & log Week 1 notes',
        },
      ],
      PROOF: [
        {
          id: 'jan3-p1',
          label: 'Sunday Buffer Complete — Week 1 clean & zero backlog',
        },
      ],
    },
    dailyProof: 'Sunday Buffer Complete — Week 1 clean & zero backlog',
  },

  // ================= WEEK 2: Jan 4 – Jan 10, 2027 =================
  {
    dayNumber: 4,
    dateIso: '2027-01-04',
    dateLabel: 'Mon, Jan 4',
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 7 },
        { stackId: 'javascript', topicIndex: 8 },
      ],
      JAVA: [
        { stackId: 'java', topicIndex: 6 },
        { stackId: 'java', topicIndex: 7 },
      ],
      DSA: [{ stackId: 'dsa', topicIndex: 4 }],
      CORE_CS: [{ stackId: 'git', topicIndex: 4 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan4-dsa-drill',
          label: 'Implement Bubble Sort with early-exit flag in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan4-p1',
          label: 'Push JS Object exercises + Bubble Sort in Java on a feature branch',
        },
      ],
    },
    dailyProof: 'Push JS Object exercises + Bubble Sort in Java on a feature branch',
  },
  {
    dayNumber: 5,
    dateIso: '2027-01-05',
    dateLabel: 'Tue, Jan 5',
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 9 },
        { stackId: 'javascript', topicIndex: 10 },
      ],
      JAVA: [{ stackId: 'java', topicIndex: 8 }],
      DSA: [{ stackId: 'dsa', topicIndex: 5 }],
      CORE_CS: [{ stackId: 'git', topicIndex: 5 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan5-dsa-drill',
          label: 'Implement Selection Sort in Java + trace swaps',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan5-p1',
          label: 'Push JS string utilities + Selection Sort in Java to GitHub',
        },
      ],
    },
    dailyProof: 'Push JS string utilities + Selection Sort in Java to GitHub',
  },
  {
    dayNumber: 6,
    dateIso: '2027-01-06',
    dateLabel: 'Wed, Jan 6',
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 11 },
        { stackId: 'javascript', topicIndex: 12 },
      ],
      JAVA: [{ stackId: 'java', topicIndex: 9 }],
      DSA: [{ stackId: 'dsa', topicIndex: 6 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 4, note: 'Stack vs Heap' }],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan6-js-drill',
          label: 'Solve 5 map/filter/reduce transformation drills in JS',
        },
      ],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan6-p1',
          label: 'Commit 5 JS array drills + Insertion Sort in Java',
        },
      ],
    },
    dailyProof: 'Commit 5 JS array drills + Insertion Sort in Java',
  },
  {
    dayNumber: 7,
    dateIso: '2027-01-07',
    dateLabel: 'Thu, Jan 7',
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 13 },
        { stackId: 'javascript', topicIndex: 14 },
        { stackId: 'javascript', topicIndex: 15 },
      ],
      JAVA: [{ stackId: 'java', topicIndex: 10 }],
      DSA: [{ stackId: 'dsa', topicIndex: 7 }],
      CORE_CS: [{ stackId: 'git', topicIndex: 6 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan7-dsa-drill',
          label: 'Implement Quick Sort partitioning in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan7-p1',
          label: 'Push Quick Sort in Java + 2D array traversal exercises',
        },
      ],
    },
    dailyProof: 'Push Quick Sort in Java + 2D array traversal exercises',
  },
  {
    dayNumber: 8,
    dateIso: '2027-01-08',
    dateLabel: 'Fri, Jan 8',
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 16 },
        { stackId: 'javascript', topicIndex: 17 },
      ],
      JAVA: [{ stackId: 'java', topicIndex: 11 }],
      DSA: [
        { stackId: 'dsa', topicIndex: 8 },
        { stackId: 'dsa', topicIndex: 9 },
      ],
      CORE_CS: [{ stackId: 'git', topicIndex: 7 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan8-dsa-drill',
          label: 'Solve 2 Easy Array problems cold using 20-min No-AI timer',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan8-p1',
          label: 'Practice JS Map/Set frequency counting + log 2 Easy DSA problems',
        },
      ],
    },
    dailyProof: 'Practice JS Map/Set frequency counting + log 2 Easy DSA problems',
  },
  {
    dayNumber: 9,
    dateIso: '2027-01-09',
    dateLabel: 'Sat, Jan 9',
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 18 },
        { stackId: 'javascript', topicIndex: 19 },
        { stackId: 'javascript', topicIndex: 20 },
      ],
      JAVA: [{ stackId: 'java', topicIndex: 12 }],
      DSA: [{ stackId: 'dsa', topicIndex: 10 }],
      CORE_CS: [{ stackId: 'git', topicIndex: 8 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan9-dsa-drill',
          label: 'Implement Merge Sort in Java + trace O(n log n) recursion tree',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan9-p1',
          label: 'Push Merge Sort in Java + .gitignore & SSH setup verified',
        },
      ],
    },
    dailyProof: 'Push Merge Sort in Java + .gitignore & SSH setup verified',
  },
  {
    dayNumber: 10,
    dateIso: '2027-01-10',
    dateLabel: 'Sun, Jan 10',
    isBufferDay: true,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan10-js-buf',
          label: 'Buffer: Build a mini JS expense/data processor using map/filter/reduce & Map/Set',
        },
      ],
      JAVA: [
        {
          id: 'jan10-java-buf',
          label: 'Buffer: Solve 3 basic Java recursion/array warm-ups',
        },
      ],
      DSA: [
        {
          id: 'jan10-dsa-buf',
          label: 'Buffer: Timed 40-min cold test — Bubble, Insertion & Merge Sort from scratch',
        },
      ],
      CORE_CS: [
        {
          id: 'jan10-cs-buf',
          label: 'Buffer: Record 2-min English walkthrough of Week 2 sorting trade-offs',
        },
      ],
      PROOF: [
        {
          id: 'jan10-p1',
          label: 'Week 2 Checkpoint Committed & Tagged on GitHub',
        },
      ],
    },
    dailyProof: 'Week 2 Checkpoint Committed & Tagged on GitHub',
  },

  // ================= WEEK 3: Jan 11 – Jan 17, 2027 =================
  {
    dayNumber: 11,
    dateIso: '2027-01-11',
    dateLabel: 'Mon, Jan 11',
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 21 },
        { stackId: 'javascript', topicIndex: 22 },
      ],
      JAVA: [
        { stackId: 'java', topicIndex: 13 },
        { stackId: 'java', topicIndex: 14 },
      ],
      DSA: [
        { stackId: 'dsa', topicIndex: 11 },
        { stackId: 'dsa', topicIndex: 12 },
      ],
      CORE_CS: [{ stackId: 'git', topicIndex: 9 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan11-dsa-drill',
          label: 'Implement iterative & recursive Binary Search in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan11-p1',
          label: 'Push 5 scope/hoisting/this cases + Binary Search in Java',
        },
      ],
    },
    dailyProof: 'Push 5 scope/hoisting/this cases + Binary Search in Java',
  },
  {
    dayNumber: 12,
    dateIso: '2027-01-12',
    dateLabel: 'Tue, Jan 12',
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 23 }],
      JAVA: [
        { stackId: 'java', topicIndex: 15 },
        { stackId: 'java', topicIndex: 16 },
        { stackId: 'java', topicIndex: 17 },
      ],
      DSA: [
        {
          stackId: 'dsa',
          topicIndex: 34,
          note: '2 Binary Search Qs (20-min No-AI)',
        },
      ],
      CORE_CS: [{ stackId: 'git', topicIndex: 10 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan12-p1',
          label: 'Log 2 Binary Search LeetCode problems + Java Encapsulation demo',
        },
      ],
    },
    dailyProof: 'Log 2 Binary Search LeetCode problems + Java Encapsulation demo',
  },
  {
    dayNumber: 13,
    dateIso: '2027-01-13',
    dateLabel: 'Wed, Jan 13',
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 24 }],
      JAVA: [
        { stackId: 'java', topicIndex: 18 },
        { stackId: 'java', topicIndex: 19 },
      ],
      DSA: [{ stackId: 'dsa', topicIndex: 13 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 7, note: 'OOP Pillars & SOLID' }],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan13-js-drill',
          label: 'Build 4 JS closure & bind() exercises',
        },
      ],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan13-p1',
          label: 'Commit JS closure drills + Java Inheritance/Polymorphism examples',
        },
      ],
    },
    dailyProof: 'Commit JS closure drills + Java Inheritance/Polymorphism examples',
  },
  {
    dayNumber: 14,
    dateIso: '2027-01-14',
    dateLabel: 'Thu, Jan 14',
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [
        { stackId: 'javascript', topicIndex: 25 },
        { stackId: 'javascript', topicIndex: 26 },
        { stackId: 'javascript', topicIndex: 27 },
      ],
      JAVA: [
        { stackId: 'java', topicIndex: 20 },
        { stackId: 'java', topicIndex: 21 },
      ],
      DSA: [{ stackId: 'dsa', topicIndex: 14 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 8 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan14-dsa-drill',
          label: 'Build Singly Linked List (insert, delete, reverse) in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan14-p1',
          label: 'Push modular JS class utilities + Linked List CRUD in Java',
        },
      ],
    },
    dailyProof: 'Push modular JS class utilities + Linked List CRUD in Java',
  },
  {
    dayNumber: 15,
    dateIso: '2027-01-15',
    dateLabel: 'Fri, Jan 15',
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 28 }],
      JAVA: [
        { stackId: 'java', topicIndex: 22 },
        { stackId: 'java', topicIndex: 23 },
      ],
      DSA: [
        {
          stackId: 'dsa',
          topicIndex: 34,
          note: '2 Linked List Qs (Reverse, Cycle)',
        },
      ],
      CORE_CS: [
        {
          stackId: 'core-cs',
          topicIndex: 6,
          note: 'HTTP Methods & Status Codes',
        },
      ],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan15-p1',
          label: 'Log 2 Linked List LeetCode problems + Java Enum/Scanner demo',
        },
      ],
    },
    dailyProof: 'Log 2 Linked List LeetCode problems + Java Enum/Scanner demo',
  },
  {
    dayNumber: 16,
    dateIso: '2027-01-16',
    dateLabel: 'Sat, Jan 16',
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 29 }],
      JAVA: [{ stackId: 'java', topicIndex: 24 }],
      DSA: [{ stackId: 'dsa', topicIndex: 15 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 2 }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan16-dsa-drill',
          label: 'Implement Stack in Java + solve Valid Parentheses',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan16-p1',
          label: 'Push Event Loop trace puzzle + Stack implementation in Java',
        },
      ],
    },
    dailyProof: 'Push Event Loop trace puzzle + Stack implementation in Java',
  },
  {
    dayNumber: 17,
    dateIso: '2027-01-17',
    dateLabel: 'Sun, Jan 17',
    isBufferDay: true,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan17-js-buf',
          label: 'Buffer: Review Closures, Classes, Prototypes & Event Loop',
        },
      ],
      JAVA: [
        {
          id: 'jan17-java-buf',
          label: 'Buffer: Build a mini OOP console Student/Order manager with ArrayList',
        },
      ],
      DSA: [
        {
          id: 'jan17-dsa-buf',
          label: 'Buffer: Timed 40-min cold test — 1 Binary Search + 1 Linked List Q',
        },
      ],
      CORE_CS: [
        {
          id: 'jan17-cs-buf',
          label: 'Buffer: Record 2-min English walkthrough of Closures & OOP design',
        },
      ],
      PROOF: [
        {
          id: 'jan17-p1',
          label: 'Week 3 Checkpoint Committed & Verified',
        },
      ],
    },
    dailyProof: 'Week 3 Checkpoint Committed & Verified',
  },

  // ================= WEEK 4: Jan 18 – Jan 24, 2027 =================
  {
    dayNumber: 18,
    dateIso: '2027-01-18',
    dateLabel: 'Mon, Jan 18',
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 30 }],
      JAVA: [{ stackId: 'java', topicIndex: 25 }],
      DSA: [{ stackId: 'dsa', topicIndex: 16 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 3 }],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan18-js-drill',
          label: 'Write custom retryFetch() Promise utility with Promise.all',
        },
      ],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan18-p1',
          label: 'Push retryFetch() utility + Queue implementation in Java',
        },
      ],
    },
    dailyProof: 'Push retryFetch() utility + Queue implementation in Java',
  },
  {
    dayNumber: 19,
    dateIso: '2027-01-19',
    dateLabel: 'Tue, Jan 19',
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 31 }],
      JAVA: [{ stackId: 'java', topicIndex: 26 }],
      DSA: [{ stackId: 'dsa', topicIndex: 17 }],
      CORE_CS: [
        {
          stackId: 'core-cs',
          topicIndex: 6,
          note: 'REST vs WebSockets vs SSE',
        },
      ],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan19-js-drill',
          label: 'Build async/await API aggregator with clean try/catch handling',
        },
      ],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan19-p1',
          label: 'Commit async/await aggregator + Java HashMap frequency drills',
        },
      ],
    },
    dailyProof: 'Commit async/await aggregator + Java HashMap frequency drills',
  },
  {
    dayNumber: 20,
    dateIso: '2027-01-20',
    dateLabel: 'Wed, Jan 20',
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 32 }],
      JAVA: [{ stackId: 'java', topicIndex: 27 }],
      DSA: [
        { stackId: 'dsa', topicIndex: 18 },
        { stackId: 'dsa', topicIndex: 19 },
      ],
      CORE_CS: [
        { stackId: 'core-cs', topicIndex: 5, note: 'TCP 3-Way Handshake' },
      ],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan20-dsa-drill',
          label: 'Solve Two Sum & Group Anagrams in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan20-p1',
          label: 'Build vanilla JS DOM filter widget + log 2 Hashing problems',
        },
      ],
    },
    dailyProof: 'Build vanilla JS DOM filter widget + log 2 Hashing problems',
  },
  {
    dayNumber: 21,
    dateIso: '2027-01-21',
    dateLabel: 'Thu, Jan 21',
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 33 }],
      JAVA: [{ stackId: 'java', topicIndex: 28 }],
      DSA: [
        {
          stackId: 'dsa',
          topicIndex: 34,
          note: '2 Medium Hashing Qs (20-min No-AI)',
        },
      ],
      CORE_CS: [
        { stackId: 'core-cs', topicIndex: 6, note: 'CORS & Cookies vs Storage' },
      ],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan21-p1',
          label: 'Push event-delegated DOM UI + PriorityQueue & ArrayDeque drills',
        },
      ],
    },
    dailyProof: 'Push event-delegated DOM UI + PriorityQueue & ArrayDeque drills',
  },
  {
    dayNumber: 22,
    dateIso: '2027-01-22',
    dateLabel: 'Fri, Jan 22',
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 34 }],
      JAVA: [{ stackId: 'java', topicIndex: 29 }],
      DSA: [{ stackId: 'dsa', topicIndex: 20 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 1, note: 'ACID & Normalization' }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan22-dsa-drill',
          label: 'Implement Binary Tree Node & Invert Binary Tree in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan22-p1',
          label: 'Push BOM timer/cookie demo + Binary Tree node class in Java',
        },
      ],
    },
    dailyProof: 'Push BOM timer/cookie demo + Binary Tree node class in Java',
  },
  {
    dayNumber: 23,
    dateIso: '2027-01-23',
    dateLabel: 'Sat, Jan 23',
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 35 }],
      JAVA: [{ stackId: 'java', topicIndex: 30 }],
      DSA: [{ stackId: 'dsa', topicIndex: 21 }],
      CORE_CS: [{ stackId: 'core-cs', topicIndex: 1, note: 'Indexing & Isolation' }],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan23-dsa-drill',
          label: 'Implement Pre/In/Post-order traversals + Max Depth in Java',
        },
      ],
      CORE_CS: [],
      PROOF: [
        {
          id: 'jan23-p1',
          label: 'Persist DOM app state in localStorage + push Tree traversals',
        },
      ],
    },
    dailyProof: 'Persist DOM app state in localStorage + push Tree traversals',
  },
  {
    dayNumber: 24,
    dateIso: '2027-01-24',
    dateLabel: 'Sun, Jan 24',
    isBufferDay: true,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan24-js-buf',
          label: 'Buffer: Review Promises, async/await, DOM & localStorage',
        },
      ],
      JAVA: [
        {
          id: 'jan24-java-buf',
          label: 'Buffer: Review HashMap, HashSet, PriorityQueue & Exceptions',
        },
      ],
      DSA: [
        {
          id: 'jan24-dsa-buf',
          label: 'Buffer: Timed 45-min cold test — 1 Stack/Queue + 1 HashMap Medium',
        },
      ],
      CORE_CS: [
        {
          id: 'jan24-cs-buf',
          label: 'Buffer: Record 2-min English walkthrough of HashMap collisions & Tree traversals',
        },
      ],
      PROOF: [
        {
          id: 'jan24-p1',
          label: 'Week 4 Checkpoint Committed & Verified',
        },
      ],
    },
    dailyProof: 'Week 4 Checkpoint Committed & Verified',
  },

  // ================= WEEK 5: Jan 25 – Jan 31, 2027 =================
  {
    dayNumber: 25,
    dateIso: '2027-01-25',
    dateLabel: 'Mon, Jan 25',
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 36 }],
      JAVA: [{ stackId: 'java', topicIndex: 31 }],
      DSA: [{ stackId: 'dsa', topicIndex: 22 }],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan25-js-drill',
          label: 'Build debounced live search using Fetch API + AbortController',
        },
      ],
      JAVA: [],
      DSA: [],
      CORE_CS: [
        {
          id: 'jan25-cs-comm',
          label: '10-min English explanation of AbortController & Level-Order BFS',
        },
      ],
      PROOF: [
        {
          id: 'jan25-p1',
          label: 'Push Fetch API debounced search + Level-Order BFS in Java',
        },
      ],
    },
    dailyProof: 'Push Fetch API debounced search + Level-Order BFS in Java',
  },
  {
    dayNumber: 26,
    dateIso: '2027-01-26',
    dateLabel: 'Tue, Jan 26',
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [{ stackId: 'javascript', topicIndex: 37 }],
      JAVA: [{ stackId: 'java', topicIndex: 32 }],
      DSA: [{ stackId: 'dsa', topicIndex: 23 }],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [],
      JAVA: [],
      DSA: [
        {
          id: 'jan26-dsa-drill',
          label: 'Implement BST Search, Insert, Delete & Validate BST in Java',
        },
      ],
      CORE_CS: [
        {
          id: 'jan26-cs-comm',
          label: '10-min English explanation of DevTools Network Tab & BST O(log N)',
        },
      ],
      PROOF: [
        {
          id: 'jan26-p1',
          label: 'Push BST CRUD in Java + complete JS DevTools debugging notes',
        },
      ],
    },
    dailyProof: 'Push BST CRUD in Java + complete JS DevTools debugging notes',
  },
  {
    dayNumber: 27,
    dateIso: '2027-01-27',
    dateLabel: 'Wed, Jan 27',
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [{ stackId: 'java', topicIndex: 33 }],
      DSA: [{ stackId: 'dsa', topicIndex: 24 }],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan27-js-cap',
          label: 'JS Capstone Step 1: Design & scaffold clean vanilla JS + Fetch + localStorage app',
        },
      ],
      JAVA: [],
      DSA: [],
      CORE_CS: [
        {
          id: 'jan27-cs-comm',
          label: '10-min English explanation of Java Lambdas & why AVL trees self-balance',
        },
      ],
      PROOF: [
        {
          id: 'jan27-p1',
          label: 'Commit JS Capstone scaffold + AVL rotation trace notes',
        },
      ],
    },
    dailyProof: 'Commit JS Capstone scaffold + AVL rotation trace notes',
  },
  {
    dayNumber: 28,
    dateIso: '2027-01-28',
    dateLabel: 'Thu, Jan 28',
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [{ stackId: 'java', topicIndex: 34 }],
      DSA: [{ stackId: 'dsa', topicIndex: 33 }],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan28-js-cap',
          label: 'JS Capstone Step 2: Add search/filter, error states & clean DOM polish',
        },
      ],
      JAVA: [],
      DSA: [
        {
          id: 'jan28-dsa-drill',
          label: 'Solve 2 Medium Tree/BST problems cold using 20-min No-AI timer',
        },
      ],
      CORE_CS: [
        {
          id: 'jan28-cs-comm',
          label: '10-min English walkthrough of Big-O across all Month-1 data structures',
        },
      ],
      PROOF: [
        {
          id: 'jan28-p1',
          label: 'Push JS Capstone v1 + log 2 Tree/BST Mediums',
        },
      ],
    },
    dailyProof: 'Push JS Capstone v1 + log 2 Tree/BST Mediums',
  },
  {
    dayNumber: 29,
    dateIso: '2027-01-29',
    dateLabel: 'Fri, Jan 29',
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan29-js-cap',
          label: 'JS Capstone Step 3: Refactor modules, add README & verify zero console errors',
        },
      ],
      JAVA: [
        {
          id: 'jan29-java-rev',
          label: 'Java Core Audit: Solve 2 mixed Collections + Comparator + File I/O drills',
        },
      ],
      DSA: [
        {
          id: 'jan29-dsa-rev',
          label: 'Re-solve top 2 weakest DSA problems from January cold (no hints/AI)',
        },
      ],
      CORE_CS: [
        {
          id: 'jan29-cs-comm',
          label: 'Record 2-min English demo of your JS Capstone & API error handling',
        },
      ],
      PROOF: [
        {
          id: 'jan29-p1',
          label: 'JS Capstone repo live & documented on GitHub',
        },
      ],
    },
    dailyProof: 'JS Capstone repo live & documented on GitHub',
  },
  {
    dayNumber: 30,
    dateIso: '2027-01-30',
    dateLabel: 'Sat, Jan 30',
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan30-js-prep',
          label: 'Month 2 Preview: Install TypeScript & skim tsconfig.json strict setup',
        },
      ],
      JAVA: [
        {
          id: 'jan30-java-rev',
          label: 'Review OOP, Collections, Exceptions & Lambdas cheat sheet',
        },
      ],
      DSA: [
        {
          id: 'jan30-dsa-test',
          label: 'Month-1 Timed DSA Test: 2 unseen Easy/Medium problems in 45 mins cold',
        },
      ],
      CORE_CS: [
        {
          id: 'jan30-cs-comm',
          label: '10-min English review of DBMS, OS, CN & Git fundamentals',
        },
      ],
      PROOF: [
        {
          id: 'jan30-p1',
          label: 'Month-1 Timed DSA Checkpoint Logged',
        },
      ],
    },
    dailyProof: 'Month-1 Timed DSA Checkpoint Logged',
  },
  {
    dayNumber: 31,
    dateIso: '2027-01-31',
    dateLabel: 'Sun, Jan 31',
    isBufferDay: true,
    weekNumber: 5,
    weekTitle: WEEK_METADATA[4].title,
    weekGoal: WEEK_METADATA[4].goal,
    syllabusRefs: {
      JS_TS: [],
      JAVA: [],
      DSA: [],
      CORE_CS: [],
    },
    practiceTasks: {
      JS_TS: [
        {
          id: 'jan31-js-buf',
          label: 'Month-1 Buffer: Verify all 37 JavaScript topics are checked & understood',
        },
      ],
      JAVA: [
        {
          id: 'jan31-java-buf',
          label: 'Month-1 Buffer: Verify all 34 Core Java topics are checked & practiced',
        },
      ],
      DSA: [
        {
          id: 'jan31-dsa-buf',
          label: 'Month-1 Buffer: Clear DSA Revision Queue & verify LeetCode profile',
        },
      ],
      CORE_CS: [
        {
          id: 'jan31-cs-buf',
          label: 'Record 3-min English Month-1 wrap-up & readiness check for Month 2 (TS + React)',
        },
      ],
      PROOF: [
        {
          id: 'jan31-p1',
          label: 'January 2027 Complete — Export JSON Backup from Dashboard',
        },
      ],
    },
    dailyProof: 'January 2027 Complete — Export JSON Backup from Dashboard',
  },
]

export const MONTH_1_DAYS: DayRoadmapItem[] = RAW_MONTH_1_DAYS.map((d) => ({
  ...d,
  monthNumber: 1,
}))

export const ALL_ROADMAP_DAYS: DayRoadmapItem[] = [
  ...MONTH_1_DAYS,
  ...MONTH_2.days,
  ...MONTH_3.days,
  ...MONTH_4.days,
  ...MONTH_5.days,
  ...MONTH_6.days,
]

export const TRACKER_DATA_BLUEPRINT: CoreDataFieldSpec[] = [
  {
    entity: 'Day Record (dayNumber, dateIso, dateLabel, weekNumber)',
    typeAndValues: 'Integer / ISO Date (Jan 1 – Jan 31, 2027)',
    purpose: 'Organizes January 2027 into 5 calendar weeks with 5 Sunday Buffer Days',
  },
  {
    entity: 'Syllabus References (syllabusRefs)',
    typeAndValues: '{ stackId, topicIndex, note? }[]',
    purpose: 'Two-way live sync with STACK_SYLLABI in devtrack_syllabus_v2',
  },
  {
    entity: 'Practice Tasks (practiceTasks[])',
    typeAndValues: '{ id, label }[]',
    purpose: 'Stores non-syllabus coding drills, buffer reviews, and daily proofs per day',
  },
  {
    entity: 'DSA Log (dsaSolved[])',
    typeAndValues:
      '{ problemName, pattern, difficulty, timeTakenMins, solvedCold: boolean, revisionDue: date }',
    purpose: 'Tracks NeetCode 150 progress, cold-solve rate, and spaced-repetition reminders',
  },
  {
    entity: 'Study Hours & Proof (hoursLogged, githubCommitUrl, commWalkthroughDone, notes)',
    typeAndValues: 'Number, URL, Boolean, Text',
    purpose: 'Verifies daily 3-hour consistency, GitHub commit hygiene, and 10-min English habit',
  },
]

export const DASHBOARD_WIDGETS_SPEC: string[] = [
  'Top KPI Strip: Current Study Streak (days), Total Hours Logged (vs 3h/day target), Overall Month Completion %, DSA Problems Solved & Cold-Solve %, Live Projects Deployed (0/2 → 2/2).',
  'Daily Execution Card ("Today\'s Focus"): Displays today\'s 4 synced sections (JS, Java, DSA, Core CS & Comm) with two-way Syllabus sync and a customizable No-AI Struggle Timer.',
  'Domain Mastery Progress Bars: Visual completion % across active syllabus domains.',
  'Auto-Generated Weekly Report Card: Summarizes Hours Hit vs Target, Tasks Completed %, DSA Pattern Breakdown, Weak Topics Flagged for Revision, and GitHub Commits Shipped—exportable as Markdown or printable summary.',
]

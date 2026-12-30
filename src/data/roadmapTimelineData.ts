import type { StackId } from '#/data/syllabusData'

export interface RoadmapStackSlice {
  stackId: StackId
  label: string
  startIndex: number // 1-based inclusive
  endIndex: number // 1-based inclusive
}

export interface RoadmapMonthSpec {
  monthNumber: number
  nodeLabel: string
  badge: string
  title: string
  goal: string
  upNextModule: string
  handoffText: string
  projectHighlight?: string
  stackSlices: RoadmapStackSlice[]
}

export const ROADMAP_MONTHS: RoadmapMonthSpec[] = [
  {
    monthNumber: 1,
    nodeLabel: 'M1 Jan',
    badge: 'MONTH 1 · JAN 2027',
    title: 'Foundation Sprint — JS, Java, DSA, Git & Core CS',
    goal: 'Build rock-solid JavaScript, Core Java, Git & Core CS fundamentals while mastering Arrays, Sorting, Searching, Linked Lists, Stacks & Queues.',
    upNextModule: 'TypeScript (19 topics), React.js & Project 1: Tiffino',
    handoffText:
      'Up Next in Feb 2027 → TypeScript (19 topics), Java wrap-up (6 topics), DSA Hash Tables to AVL Trees & React.js + kicking off Project 1: Tiffino (Core Build L1).',
    stackSlices: [
      {
        stackId: 'javascript',
        label: 'JavaScript (37/37)',
        startIndex: 1,
        endIndex: 37,
      },
      {
        stackId: 'java',
        label: 'Java (28/34)',
        startIndex: 1,
        endIndex: 28,
      },
      {
        stackId: 'dsa',
        label: 'DSA (16/34 — Intro to Queues)',
        startIndex: 1,
        endIndex: 16,
      },
      {
        stackId: 'git',
        label: 'Git & GitHub (10/10)',
        startIndex: 1,
        endIndex: 10,
      },
      {
        stackId: 'core-cs',
        label: 'Core CS (8/8)',
        startIndex: 1,
        endIndex: 8,
      },
    ],
  },
  {
    monthNumber: 2,
    nodeLabel: 'M2 Feb',
    badge: 'MONTH 2 · FEB 2027',
    title: 'TypeScript, React.js & Project 1: Tiffino',
    goal: 'Complete TypeScript & React.js, wrap up Core Java, master Hash Tables through AVL Trees, and ship Project 1: Tiffino (Core Build L1).',
    upNextModule: 'Tailwind/Shadcn/TanStack/Zustand, Next.js & DSA Graphs/DP',
    handoffText:
      'Up Next in Mar 2027 → Tailwind, Shadcn, Zod, RHF, TanStack Query & Zustand, Next.js App Router, and DSA Graphs, Shortest Path, MST & Dynamic Programming.',
    projectHighlight: 'Project 1: Tiffino (Core Build L1)',
    stackSlices: [
      {
        stackId: 'typescript',
        label: 'TypeScript (19/19)',
        startIndex: 1,
        endIndex: 19,
      },
      {
        stackId: 'java',
        label: 'Java Wrap-Up (6 topics)',
        startIndex: 29,
        endIndex: 34,
      },
      {
        stackId: 'dsa',
        label: 'DSA (17–26: Hash Tables to AVL Trees)',
        startIndex: 17,
        endIndex: 26,
      },
      {
        stackId: 'react',
        label: 'React.js (22/22)',
        startIndex: 1,
        endIndex: 22,
      },
    ],
  },
  {
    monthNumber: 3,
    nodeLabel: 'M3 Mar',
    badge: 'MONTH 3 · MAR 2027',
    title: 'Modern Frontend, Next.js App Router & Graphs/DP',
    goal: 'Master Tailwind, Shadcn, Zod, React Hook Form, TanStack Query, Zustand, Next.js App Router, and finish DSA Graphs & Dynamic Programming.',
    upNextModule: 'Node.js, Express APIs, PostgreSQL, Prisma & OpsPulse V1',
    handoffText:
      'Up Next in Apr 2027 → Node.js, Express.js + Auth/JWT/RBAC/WebSockets/Webhooks, PostgreSQL, Prisma ORM + launching Project 2: OpsPulse V1.',
    stackSlices: [
      {
        stackId: 'frontend-startup-ui',
        label: 'Tailwind, Shadcn, Zod, RHF, TanStack Query & Zustand (8/8)',
        startIndex: 1,
        endIndex: 8,
      },
      {
        stackId: 'nextjs',
        label: 'Next.js App Router (12/12)',
        startIndex: 1,
        endIndex: 12,
      },
      {
        stackId: 'dsa',
        label: 'DSA (27–34: Graphs, Shortest Path, MST, DP & Complexity)',
        startIndex: 27,
        endIndex: 34,
      },
    ],
  },
  {
    monthNumber: 4,
    nodeLabel: 'M4 Apr',
    badge: 'MONTH 4 · APR 2027',
    title: 'Backend, PostgreSQL & OpsPulse V1 (Customized Phone Cases)',
    goal: 'Build production Node/Express REST APIs, Auth/RBAC, PostgreSQL & Prisma schemas, and ship Project 2: OpsPulse V1.',
    upNextModule: 'Redis, Linux, Docker, AWS, CI/CD & Testing (OpsPulse V2)',
    handoffText:
      'Up Next in May 2027 → Redis (Caching, Locks, BullMQ), Linux CLI, Docker & Compose, AWS Core, GitHub Actions CI/CD, Testing + OpsPulse V2 Scale.',
    projectHighlight: 'Project 2: OpsPulse V1 (Customized Phone Cases)',
    stackSlices: [
      {
        stackId: 'nodejs',
        label: 'Node.js (9/9)',
        startIndex: 1,
        endIndex: 9,
      },
      {
        stackId: 'express-apis',
        label: 'Express.js + Auth/JWT/RBAC/WebSockets/Webhooks (15/15)',
        startIndex: 1,
        endIndex: 15,
      },
      {
        stackId: 'postgresql',
        label: 'PostgreSQL (14/14)',
        startIndex: 1,
        endIndex: 14,
      },
      {
        stackId: 'prisma-drizzle',
        label: 'Prisma ORM, Drizzle & Supabase (6/6)',
        startIndex: 1,
        endIndex: 6,
      },
    ],
  },
  {
    monthNumber: 5,
    nodeLabel: 'M5 May',
    badge: 'MONTH 5 · MAY 2027',
    title: 'Cloud, Containers, Redis, CI/CD & Testing (OpsPulse V2)',
    goal: 'Add Redis locks/queues, containerize with Docker Compose, automate CI/CD via GitHub Actions, deploy to AWS, and verify with Vitest/Playwright.',
    upNextModule: 'Applied GenAI (RAG/pgvector/MCP), DB Review & Outreach',
    handoffText:
      'Up Next in Jun 2027 → Applied GenAI (LLM APIs, Zod JSON, SSE, pgvector RAG, MCP), SQL/MySQL/MongoDB Review, OpsPulse V2.5 AI & Startup Outreach.',
    projectHighlight: 'OpsPulse V2 Scale',
    stackSlices: [
      {
        stackId: 'redis',
        label: 'Redis (Caching, Locks, Rate Limiting, BullMQ) (6/6)',
        startIndex: 1,
        endIndex: 6,
      },
      {
        stackId: 'bash-linux',
        label: 'Linux CLI & Bash (8/8)',
        startIndex: 1,
        endIndex: 8,
      },
      {
        stackId: 'docker',
        label: 'Docker & Docker Compose (6/6)',
        startIndex: 1,
        endIndex: 6,
      },
      {
        stackId: 'aws-core',
        label: 'AWS Cloud Core (EC2/RDS/S3/IAM) (8/8)',
        startIndex: 1,
        endIndex: 8,
      },
      {
        stackId: 'cicd',
        label: 'CI/CD (GitHub Actions) (6/6)',
        startIndex: 1,
        endIndex: 6,
      },
      {
        stackId: 'testing-js',
        label: 'Testing & Tooling (Vitest/Playwright) (5/5)',
        startIndex: 1,
        endIndex: 5,
      },
    ],
  },
  {
    monthNumber: 6,
    nodeLabel: 'M6 Jun',
    badge: 'MONTH 6 · JUN 2027',
    title: 'Applied GenAI, DB Review, OpsPulse V2.5 & Internship Outreach',
    goal: 'Integrate RAG/pgvector/SSE/MCP into OpsPulse V2.5, review SQL/MySQL/MongoDB, polish your 1-page resume, and run high-volume startup outreach.',
    upNextModule: 'Paid Full-Stack Internship + Month 7 Spring Boot Track',
    handoffText:
      'Up Next in Month 7+ → Lock your ₹20–25k/mo Paid Internship and transition into Core Java Internals, Spring Boot 3+ & Pre-Drive Aptitude Prep.',
    projectHighlight:
      'OpsPulse V2.5 AI, Resume Polish & High-Volume Startup Outreach',
    stackSlices: [
      {
        stackId: 'applied-ai',
        label: 'Applied GenAI, RAG & MCP (10/10)',
        startIndex: 1,
        endIndex: 10,
      },
      {
        stackId: 'sql',
        label: 'SQL (ANSI SQL) Review (14/14)',
        startIndex: 1,
        endIndex: 14,
      },
      {
        stackId: 'mysql',
        label: 'MySQL Review (6/6)',
        startIndex: 1,
        endIndex: 6,
      },
      {
        stackId: 'mongodb',
        label: 'MongoDB Review (10/10)',
        startIndex: 1,
        endIndex: 10,
      },
    ],
  },
]

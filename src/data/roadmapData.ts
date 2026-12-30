import type {
  BlueprintPhase,
  CoreDataFieldSpec,
  DailyRhythmBlock,
  DayRoadmapItem,
  MacroMonth,
  PlaybookSection,
  SyllabusDomain,
  WeekMeta,
} from '#/types/tracker'

export const DOCUMENT_HEADER = {
  title: 'LEARNING TRACKER AND ROADMAP',
  subtitle:
    'Full-Stack Internship (₹20–25k/mo) → Full-Time Engineering (₹7–8+ LPA) → MNC/GCC Scale Blueprint',
  ownerLine:
    'Owner: Arzoo Khan | Execution Start: Month 1 (Daily 4-Hour Commitment) | Single Source of Truth for Vercel Learning Tracker App',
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

export const PLAYBOOK_SECTIONS: PlaybookSection[] = [
  {
    id: 'cto-bar',
    code: '2.1',
    title: 'What Startup CTOs Actually Test (₹20–25k/mo Bar)',
    bullets: [
      {
        label: 'End-to-End Ownership Without Hand-Holding',
        text: 'Take a rough feature idea, design relational tables, build validated Node/Express APIs, wire React/TypeScript UI with proper loading/error states, and deploy live independently within a 24–72 hour take-home window.',
      },
      {
        label: 'Real SQL & Database Thinking',
        text: 'Design clean normalized relational schemas with foreign keys and write raw JOINs, GROUP BY, subqueries, and indexes instead of blindly guessing with an ORM.',
      },
      {
        label: 'Calm Debugging & Code Hygiene',
        text: 'Diagnose 500 server errors or broken React state by reading network tabs, stack traces, server logs, and unfamiliar multi-file codebases out loud without pasting the whole repo into AI.',
      },
      {
        label: 'Practical Logic + Applied AI',
        text: 'Clean Easy–Medium DSA (arrays, strings, hash maps, two pointers, sliding window, basic trees) plus real LLM API integration (streaming, structured JSON, error handling, token-cost awareness).',
      },
    ],
  },
  {
    id: 'golden-resume',
    code: '2.2',
    title: 'The Golden Resume Rule & Anti-Fluff Discipline',
    bullets: [
      {
        text: 'Every keyword on a submitted resume is permission for a 15-minute deep grill. Never stuff 30+ buzzwords onto a college intern PDF—keep live PDFs to 12–16 high-signal, proven tools backed directly inside Experience and Project bullets.',
      },
      {
        text: 'Maintain 1 Master Skills Doc, export targeted 1-page PDFs matched to real JDs (standard single-column layout, quantified impact metrics).',
      },
      {
        text: 'Only add a skill to your live resume AFTER shipping working code with it. If an interviewer asks about scale (e.g., Kafka/Queues), drop it in conversation ("At this scale I used Postgres/Redis; at higher volume I\'d decouple with BullMQ or Kafka") rather than bluffing on paper.',
      },
    ],
  },
  {
    id: 'ai-dependence',
    code: '2.3',
    title: 'The "AI Dependence" Trap & Mandatory No-AI Rules',
    bullets: [
      {
        text: 'Many startups allow AI during take-home assignments, then immediately run a live screen-share code review ("Why did you structure this route this way? Add a search filter or fix this bug live"). Freezing on AI-written code means instant rejection.',
      },
      {
        label: 'DSA 20-Minute No-AI Struggle Rule',
        text: 'Attempt every DSA problem cold for at least 20 minutes before checking hints; code the solution yourself without copy-pasting. Target solving unseen Medium problems in 25–30 minutes.',
      },
      {
        label: 'Responsible AI-Assisted Dev',
        text: 'When using Claude Code, Cursor, or GitHub Copilot in projects, break tasks into small verifiable steps, inspect every line, catch edge-case bugs, and verify with tests before committing.',
      },
    ],
  },
  {
    id: 'github-standards',
    code: '2.4',
    title: 'GitHub, Live-Deployment & Project Ownership Standards',
    bullets: [
      {
        label: 'Zero Tutorial Clones',
        text: 'Never list generic Netflix/Spotify/to-do clones. Projects must prove real engineering guarantees (RBAC isolation, race-condition locks, idempotency, latency measurements, or real bug fixes).',
      },
      {
        label: '30-Second Recruiter Check',
        text: 'Every deployed URL must stay live and fast; every repo needs clean incremental commit history (never 2 giant AI dumps) and a clear README with problem statement, architecture diagram, tech-stack trade-offs ("Why PostgreSQL over MongoDB?"), local setup, and known limitations.',
      },
      {
        label: 'Ownership Defense',
        text: 'For both projects and your live internship, be ready to walk through exact PRs you owned, what broke in production, how you isolated the bug, and what trade-offs you made.',
      },
    ],
  },
  {
    id: 'spoken-comm',
    code: '2.5',
    title: 'Spoken Communication & "Think Out Loud" Habit',
    bullets: [
      {
        text: 'Solving DSA silently fails live rounds. Practice 10 minutes daily explaining your code, API design, or DSA dry-run out loud in clear English (constraints → brute force → optimal → Big-O).',
      },
      {
        text: 'Always prepare a crisp 60–90 second Loom video walkthrough for assignments and cold founder pitches. For mass-recruiter automated voice tests (Cognizant/Versant B1), always use a wired headset in a silent room.',
      },
    ],
  },
  {
    id: 'outreach-portals',
    code: '2.6',
    title: 'Distribution, Outreach & Off-Campus Windows (Zero Waiting)',
    bullets: [
      {
        label: 'Startup Channels',
        text: 'Apply within the first 2–6 hours on Wellfound, LinkedIn recent hiring posts, and YC Work at a Startup (bypass 500+ Easy Apply queues). Pair applications with short direct DMs/cold emails to founders and engineering leads containing 2 live URLs + a 60-second demo clip, followed by a polite 4–5 day follow-up.',
      },
      {
        label: 'Service-Based Official Portals (Set up early, zero third-party fees)',
        text: 'Register and keep profiles verified across official channels:',
        subBullets: [
          'a. TCS NextStep (IT category — must click "Apply For Drive")',
          'b. Superset (Capgemini Exceller, Cognizant GenC Next, Wipro)',
          'c. Infosys Careers / Naukri + T&P registration for HackWithInfy (historically Feb registration for pre-final year)',
          'd. Accenture (one active application rule) & Deloitte USI (6-month cooldown)',
          'e. HCLTech AMP',
        ],
      },
      {
        label: 'Key Competitive Hiring Windows to Watch',
        text: 'Infosys HackWithInfy (early Feb 2027), Flipkart GRiD (June 2027), 7th-Sem Campus Season (July–Aug 2027), TCS Free All-India NQT (Feb–Mar 2028).',
      },
    ],
  },
  {
    id: 'red-flags',
    code: '2.7',
    title: 'Early-Career Startup Red Flags to Avoid',
    bullets: [
      {
        label: 'No-Mentor Trap',
        text: 'Avoid being the sole developer with zero senior code reviews.',
      },
      {
        label: 'Agency Trap',
        text: 'Prefer real product companies over cheap outsourcing shops.',
      },
      {
        label: 'Prep Starvation Trap',
        text: 'Never stop DSA/System Design once hired.',
      },
      {
        label: 'Title Inflation Trap & Early Job-Hopping',
        text: 'Focus on real technical depth; aim for 1.5–2.5+ years in full-time roles.',
      },
    ],
  },
]

export const SYLLABUS_DOMAINS: SyllabusDomain[] = [
  {
    id: 'domain-1-js-ts',
    number: 1,
    title: '1. JavaScript (ES6+) & TypeScript',
    category: 'JS/TS',
    referenceSource: 'W3Schools.com/js & /typescript',
    targetPhaseAndDepth:
      'Month 1 (W3Schools.com/js & /typescript — Deep Core, Zero AI Crutches)',
    rawDescription:
      'W3Schools JS Objects & Functions (Definitions, Properties, Methods, Constructors, Prototypes, Iterables, Sets, Maps, Scope, Hoisting, Strict Mode, this, Arrow Functions, Parameters, Invocation, call/apply/bind, Closures, Classes/Inheritance/Static), JS Async & Web APIs (Callbacks, Asynchronous, Promises, Async/Await, Modules, JSON, Web Fetch API, try/catch). W3Schools TypeScript (Intro, Get Started tsconfig.json, Simple Types, Special Types any/unknown/never, Arrays, Tuples, Object Types, Enums, Aliases & Interfaces, Union Types, Functions, Casting, Classes, Basic Generics, Utility Types Partial/Required/Record/Omit/Pick/Exclude/ReturnType, keyof, Null & Undefined, Definitely Typed).',
    topics: [
      {
        id: 'js-objects',
        label:
          'W3Schools JS Objects: Definitions, Properties, Methods, Constructors, Prototypes, Iterables, Sets, Maps',
      },
      {
        id: 'js-scope-this',
        label: 'W3Schools JS Scope, Hoisting, Strict Mode & this',
      },
      {
        id: 'js-functions-closures',
        label:
          'W3Schools JS Functions: Arrow Functions, Parameters, Invocation, call/apply/bind, Closures',
      },
      {
        id: 'js-classes',
        label: 'W3Schools JS Classes: Intro, Inheritance & Static',
      },
      {
        id: 'js-async-promises',
        label:
          'W3Schools JS Async: Callbacks, Asynchronous, Promises, Async/Await',
      },
      {
        id: 'js-modules-fetch',
        label: 'W3Schools JS Modules, JSON, Web Fetch API & try/catch',
      },
      {
        id: 'ts-basics',
        label:
          'W3Schools TS Part 1: Intro, tsconfig.json, Simple Types, Special Types (any, unknown, never), Arrays, Tuples, Object Types',
      },
      {
        id: 'ts-types-classes',
        label:
          'W3Schools TS Part 2: Enums, Aliases & Interfaces, Union Types, Functions, Casting, Classes',
      },
      {
        id: 'ts-generics-utility',
        label:
          'W3Schools TS Part 3: Basic Generics, Utility Types (Partial, Required, Record, Omit, Pick, Exclude, ReturnType), keyof, Null & Undefined, Definitely Typed',
      },
    ],
  },
  {
    id: 'domain-2-frontend',
    number: 2,
    title: '2. Frontend (React & Next.js)',
    category: 'Frontend',
    referenceSource: 'W3Schools.com/react + Official Docs',
    targetPhaseAndDepth:
      'Month 1–2 (W3Schools.com/react + Next.js/Tailwind/Shadcn/RHF+Zod/TanStack/Zustand Official Docs)',
    rawDescription:
      'W3Schools React (Intro, Get Started Vite + TS, ES6, Render HTML, JSX, Components, Props, Events, Conditionals, Lists/Keys, Forms, CSS Styling, React Router, Memo, Hooks: useState, useEffect + AbortController, useContext, useRef, useReducer, useCallback, useMemo, Custom Hooks). Official Docs: Tailwind CSS, Shadcn UI / Radix, Zod + React Hook Form, Next.js App Router (nextjs.org/learn Ch 1–5, 7–9, 12: File-based Routing, nested layout.tsx, Route Groups, Dynamic Routes [id], Server vs Client Components, Streaming loading.tsx, error.tsx, not-found.tsx, Metadata, Route Handlers, middleware.ts), TanStack Query (useQuery, useMutation, invalidation, optimistic updates), Zustand.',
    topics: [
      {
        id: 'fe-react-part1',
        label:
          'W3Schools React Part 1: Intro, Vite+TS, ES6, Render HTML, JSX, Components, Props',
      },
      {
        id: 'fe-react-part2',
        label:
          'W3Schools React Part 2: Events, Conditionals, Lists (Keys), Forms, CSS Styling',
      },
      {
        id: 'fe-react-hooks1',
        label:
          'W3Schools React Part 3 (Hooks 1): Router, Memo, useState, useEffect (cleanup & AbortController)',
      },
      {
        id: 'fe-react-hooks2',
        label:
          'W3Schools React Part 4 (Hooks 2): useContext, useRef, useReducer, useCallback, useMemo, Custom Hooks',
      },
      {
        id: 'fe-tailwind-shadcn',
        label:
          'Official Docs: Tailwind CSS (Flexbox/Grid, breakpoints) + Shadcn UI / Radix primitives',
      },
      {
        id: 'fe-zod-rhf',
        label:
          'Official Docs: Zod Schema Validation + React Hook Form (useForm, zodResolver)',
      },
      {
        id: 'fe-next-routing',
        label:
          'Next.js App Router (nextjs.org/learn Ch 1–5): Routing, layout.tsx, Route Groups, [id], Link & useRouter',
      },
      {
        id: 'fe-next-rsc-streaming',
        label:
          'Next.js App Router (Ch 7–9, 12): Server vs Client Components, Streaming loading.tsx, error.tsx, Metadata',
      },
      {
        id: 'fe-next-api-middleware',
        label:
          'Next.js APIs & Middleware: Route Handlers (route.ts), middleware.ts & NEXT_PUBLIC_ vs server-only',
      },
      {
        id: 'fe-tanstack-query',
        label:
          'TanStack Query: QueryClientProvider, useQuery, useMutation, invalidateQueries & optimistic rollback',
      },
      {
        id: 'fe-zustand',
        label:
          'Zustand: Typed stores, selectors, Client UI vs Server State & persist middleware',
      },
    ],
  },
  {
    id: 'domain-3-backend',
    number: 3,
    title: '3. Backend, APIs & Auth',
    category: 'Backend',
    referenceSource: 'W3Schools.com/nodejs + Express Official Docs',
    targetPhaseAndDepth:
      'Month 1–2 (W3Schools.com/nodejs + Express Docs + Auth) → Month 3–4 (WebSockets, SSE, Webhooks, Payments)',
    rawDescription:
      'W3Schools Node.js (Intro, Get Started, Modules, HTTP Module, File System fs, URL Module, NPM, Events EventEmitter). Express.js Official Docs: Express + TS (tsx), layered folder structure (routes → controllers → services), Middleware, CORS, Helmet, centralized errorHandler, Zod validation middleware, pg Pool integration. Month 2–4: Password hashing (bcrypt/argon2), JWT access + refresh token rotation, HttpOnly cookies, OAuth 2.0 (Google login), RBAC, WebSockets (Socket.io / ws), Server-Sent Events (SSE), Webhooks (signature verification & idempotency), Razorpay payment flow.',
    topics: [
      {
        id: 'be-node-w3s',
        label:
          'W3Schools Node.js: Intro, Get Started, Modules, HTTP, File System (fs), URL, NPM, Events (EventEmitter)',
      },
      {
        id: 'be-express-ts',
        label:
          'Express.js + TS (Official Docs): tsx, layered routes → controllers → services, CORS, Helmet',
      },
      {
        id: 'be-express-errors-zod',
        label:
          'Express Middleware: Centralized errorHandler, AppError & Zod validation middleware',
      },
      {
        id: 'be-express-pg',
        label:
          'Express + PostgreSQL: pg Pool parameterized queries, CRUD, filtering & pagination',
      },
      {
        id: 'be-hashing-jwt',
        label:
          'Auth (Month 2): bcrypt/argon2, JWT access + refresh token rotation & HttpOnly cookies',
      },
      {
        id: 'be-oauth-rbac',
        label: 'Auth (Month 2): OAuth 2.0 (Google login) & Role-Based Access Control (RBAC)',
      },
      {
        id: 'be-realtime-ws-sse',
        label: 'Real-Time (Month 3–4): WebSockets (Socket.io / ws) & Server-Sent Events (SSE)',
      },
      {
        id: 'be-webhooks-razorpay',
        label:
          'Integrations (Month 3–4): Webhooks (signature verification & idempotency) & Razorpay payment flow',
      },
    ],
  },
  {
    id: 'domain-4-databases',
    number: 4,
    title: '4. Databases & Caching',
    category: 'Database',
    referenceSource: 'W3Schools.com/postgresql + Prisma/Redis Docs',
    targetPhaseAndDepth:
      'Month 1 (W3Schools.com/postgresql) → Month 2 (Prisma) → Month 3 (Redis + Advanced SQL)',
    rawDescription:
      'W3Schools PostgreSQL Part 1 (Intro, Install, Get Started, CREATE TABLE, INSERT INTO, SELECT, ALTER TABLE, UPDATE, DELETE, DROP TABLE), Part 2 (Operators, SELECT DISTINCT, WHERE, ORDER BY, LIMIT, MIN/MAX, COUNT/AVG/SUM, LIKE, IN, BETWEEN, AS Aliases), Part 3 (INNER/LEFT/RIGHT/FULL/CROSS JOIN, UNION, GROUP BY, HAVING, EXISTS, ANY/ALL, CASE) + B-Tree Indexes & EXPLAIN ANALYZE. Month 2–3: Prisma ORM (schema modeling, relations, $transaction, preventing N+1), Redis (Cache-Aside, TTL expiry, session/token storage, distributed locks NX/EX, sliding-window rate limiting).',
    topics: [
      {
        id: 'db-pg-part1',
        label:
          'W3Schools PostgreSQL Part 1: Intro, Install, CREATE TABLE, INSERT INTO, SELECT, ALTER, UPDATE, DELETE, DROP',
      },
      {
        id: 'db-pg-part2',
        label:
          'W3Schools PostgreSQL Part 2: Operators, DISTINCT, WHERE, ORDER BY, LIMIT, MIN/MAX, COUNT/AVG/SUM, LIKE, IN, BETWEEN, AS',
      },
      {
        id: 'db-pg-part3',
        label:
          'W3Schools PostgreSQL Part 3: INNER/LEFT/RIGHT/FULL/CROSS JOIN, UNION, GROUP BY, HAVING, EXISTS, ANY/ALL, CASE',
      },
      {
        id: 'db-indexing-explain',
        label: 'PostgreSQL Indexes & Performance: B-Tree Indexes & EXPLAIN ANALYZE',
      },
      {
        id: 'db-prisma',
        label: 'Prisma ORM (Month 2): Schema modeling, relations, $transaction & preventing N+1',
      },
      {
        id: 'db-redis-cache',
        label: 'Redis (Month 3): Cache-Aside pattern, TTL expiry & session/token storage',
      },
      {
        id: 'db-redis-locks-ratelimit',
        label: 'Redis (Month 3): Distributed locks (NX/EX) & sliding-window rate limiting',
      },
    ],
  },
  {
    id: 'domain-5-cloud-devops',
    number: 5,
    title: '5. Cloud, DevOps & Testing',
    category: 'Cloud/DevOps',
    referenceSource: 'W3Schools.com/git + AWS/Docker Docs',
    targetPhaseAndDepth:
      'Month 1–2 (W3Schools.com/git, Vercel, Postman) → Month 3–4 (Docker, CI/CD, AWS, Vitest, Playwright)',
    rawDescription:
      'W3Schools Git & GitHub (Git Intro, Get Started, New Files, Staging, Commit, Branch, Branch Merge, Pull, Push, Pull Request, Fork, Clone, .gitignore, SSH, Undo: Revert/Reset/Amend). Month 2–4: Linux CLI & Networking (SSH, permissions, systemd/PM2, logs, ports, DNS, HTTPS/TLS, Nginx reverse proxy), Containers (Dockerfile multi-stage builds, Docker Compose App + Postgres + Redis), CI/CD (GitHub Actions lint/test/build/deploy), Cloud (Vercel frontend, AWS EC2, RDS, S3 presigned URLs, IAM least-privilege, Security Groups), Testing (Postman collections, Vitest + Supertest, Playwright E2E).',
    topics: [
      {
        id: 'ops-git-basics',
        label:
          'W3Schools Git Basics: Intro, Get Started, New Files, Staging, Commit, Branch, Branch Merge',
      },
      {
        id: 'ops-github-undo',
        label:
          'W3Schools GitHub & Undo: Pull, Push, Pull Request, Fork, Clone, .gitignore, SSH, Revert/Reset/Amend',
      },
      {
        id: 'ops-linux-nginx',
        label:
          'Linux CLI & Networking (Month 3): SSH, permissions, systemd/PM2, logs, ports, DNS, HTTPS/TLS, Nginx',
      },
      {
        id: 'ops-docker',
        label:
          'Containers (Month 3): Dockerfile (multi-stage builds) & Docker Compose (App + Postgres + Redis)',
      },
      {
        id: 'ops-cicd',
        label: 'CI/CD (Month 3): GitHub Actions (automated lint, test, build, deploy)',
      },
      {
        id: 'ops-vercel-aws',
        label:
          'Cloud: Vercel & AWS Core (EC2, RDS, S3 presigned URLs, IAM least-privilege, Security Groups)',
      },
      {
        id: 'ops-testing',
        label: 'Testing: Postman collections, Vitest (+ Supertest) & Playwright E2E',
      },
    ],
  },
  {
    id: 'domain-6-genai',
    number: 6,
    title: '6. Applied GenAI & Modern Tooling',
    category: 'AI',
    referenceSource: 'Official Docs (Gemini/OpenAI/Claude, Vercel AI SDK, pgvector, MCP)',
    targetPhaseAndDepth: 'Month 4 (Integrated inside Project 2 Flagship)',
    rawDescription:
      'Tier 1: Gemini/OpenAI/Claude APIs, Vercel AI SDK, system prompts, Zod structured JSON outputs, tool/function calling. Tier 2: SSE streaming UI, timeouts, retries, rate limiting, token/cost logging, prompt-injection guardrails. Tier 3: RAG pipeline (document parsing, chunking strategy, embeddings, PostgreSQL pgvector similarity search, grounded citations). Bonus Differentiator: Building 1 lightweight MCP (Model Context Protocol) server exposing app tools. AI-Assisted Dev: Verified workflows with Claude Code / Cursor / GitHub Copilot.',
    topics: [
      {
        id: 'ai-tier1',
        label:
          'Tier 1: Gemini/OpenAI/Claude APIs, Vercel AI SDK, system prompts, Zod JSON, tool calling',
      },
      {
        id: 'ai-tier2',
        label:
          'Tier 2: SSE streaming UI, timeouts, retries, rate limiting, token/cost logging, prompt-injection guardrails',
      },
      {
        id: 'ai-tier3',
        label:
          'Tier 3: RAG pipeline (parsing, chunking, embeddings, pgvector search, grounded citations)',
      },
      {
        id: 'ai-mcp',
        label: 'Bonus Differentiator: 1 lightweight MCP (Model Context Protocol) server',
      },
      {
        id: 'ai-assisted-dev',
        label: 'AI-Assisted Dev: Verified workflows with Claude Code / Cursor / GitHub Copilot',
      },
    ],
  },
  {
    id: 'domain-7-dsa',
    number: 7,
    title: '7. Java + DSA (Constant Daily Core)',
    category: 'DSA',
    referenceSource: 'W3Schools.com/java & /dsa',
    targetPhaseAndDepth:
      'Daily from Week 1 → Graduation (W3Schools.com/java & /dsa order + NeetCode/LeetCode)',
    rawDescription:
      'W3Schools Java (Basics 1 & 2, Methods & Recursion, OOP 1 & 2, Data Structures: ArrayList, LinkedList, List Sorting/Comparable/Comparator, HashMap, HashSet, Iterator, Wrapper Classes, Exceptions, Lambda). W3Schools DSA (Month 1: Intro, Simple Algorithm, Arrays, Bubble/Selection/Insertion/Quick/Merge/Counting/Radix Sort, Linear/Binary Search, Time Complexity, Linked Lists, Stacks, Queues, Hash Tables/Sets/Maps, Trees, Binary Trees, Binary Search Trees, AVL Trees; Month 2+: Graphs, Shortest Path, Minimum Spanning Tree, Dynamic Programming). Weekly LeetCode contests (target public rating 1600+).',
    topics: [
      {
        id: 'dsa-java-basics',
        label:
          'W3Schools Java Basics 1 & 2: Intro, Syntax, Variables, Casting, Operators, Strings, Math, Control Flow, Arrays',
      },
      {
        id: 'dsa-java-methods-oop',
        label:
          'W3Schools Java Methods & OOP: Overloading, Scope, Recursion, Classes, Encapsulation, Inheritance, Polymorphism, Abstraction, Interfaces, Enums',
      },
      {
        id: 'dsa-java-collections',
        label:
          'W3Schools Java Data Structures: ArrayList, LinkedList, Sorting (Comparable/Comparator), HashMap, HashSet, Iterator, Wrapper, Lambda',
      },
      {
        id: 'dsa-w3s-intro-arrays',
        label:
          'W3Schools DSA Intro & Arrays: DSA HOME, Simple Algorithm, Arrays & Time Complexity',
      },
      {
        id: 'dsa-w3s-sorting-search',
        label:
          'W3Schools DSA Sorting & Searching: Bubble, Selection, Insertion, Quick, Merge, Counting, Radix, Linear & Binary Search',
      },
      {
        id: 'dsa-w3s-linear',
        label:
          'W3Schools DSA Linear Structures: Linked Lists (Singly/Doubly/Circular), Stacks & Queues (ArrayDeque)',
      },
      {
        id: 'dsa-w3s-hashing',
        label:
          'W3Schools DSA Hash Tables: Hash Functions, Collisions, Hash Sets & Hash Maps',
      },
      {
        id: 'dsa-w3s-trees',
        label:
          'W3Schools DSA Trees (Week 4): Binary Trees, Pre/In/Post-order Traversals, Binary Search Trees & AVL Trees',
      },
      {
        id: 'dsa-w3s-graphs-dp',
        label:
          'W3Schools DSA Month 2+: Graphs, Shortest Path, Minimum Spanning Tree & Dynamic Programming',
      },
      {
        id: 'dsa-contests',
        label: 'Weekly LeetCode Contests (target public rating 1600+)',
      },
    ],
  },
  {
    id: 'domain-8-core-cs',
    number: 8,
    title: '8. Core CS & LLD (Constant Core)',
    category: 'Core CS',
    referenceSource: 'Core CS Fundamentals & LLD',
    targetPhaseAndDepth:
      'Wave 1 (Months 1–3: SQL/HTTP/OOP) → Wave 2 (Months 4–6: OS/CN/DBMS/LLD)',
    rawDescription:
      'DBMS: ACID, normalization (1NF–BCNF), indexing, transactions, locks. Computer Networks: URL lifecycle, DNS, TCP 3-way handshake, TCP vs UDP, HTTP/HTTPS/TLS, REST vs WebSockets vs SSE, CORS, Cookies/Sessions. Operating Systems: processes vs threads, concurrency/mutex/semaphores, deadlocks, scheduling, stack vs heap, virtual memory/paging. OOP & LLD: SOLID principles, design patterns (Strategy, Factory, Observer, Singleton), clean schema/API design, machine coding basics.',
    topics: [
      {
        id: 'cs-dbms',
        label: 'DBMS: ACID, normalization (1NF–BCNF), indexing, transactions & locks',
      },
      {
        id: 'cs-cn-basics',
        label: 'Computer Networks: URL lifecycle, DNS, TCP 3-way handshake & TCP vs UDP',
      },
      {
        id: 'cs-cn-web',
        label:
          'Computer Networks: HTTP/HTTPS/TLS, REST vs WebSockets vs SSE, CORS, Cookies/Sessions',
      },
      {
        id: 'cs-os-concurrency',
        label: 'Operating Systems: processes vs threads, mutex/semaphores & deadlocks',
      },
      {
        id: 'cs-os-memory',
        label: 'Operating Systems: scheduling, stack vs heap & virtual memory/paging',
      },
      {
        id: 'cs-lld',
        label:
          'OOP & LLD: SOLID, patterns (Strategy, Factory, Observer, Singleton), clean schema/API & machine coding',
      },
    ],
  },
  {
    id: 'domain-9-locked',
    number: 9,
    title: '9. LOCKED PHASE 2 MODULES (DO NOT START UNTIL MONTH 7)',
    category: 'LOCKED',
    referenceSource: 'Parked Until Month 7 (Post-Internship Prep)',
    targetPhaseAndDepth: 'Strictly Parked Until Month 7 (Post-Internship Prep)',
    rawDescription:
      'Core Java Internals (HashMap internals, Streams/Lambdas, JVM memory, basic multithreading), Spring Boot 3+ (IoC/DI, Spring MVC, Spring Data JPA/Hibernate, Spring Security JWT, JUnit 5, Mockito, Swagger, 1 deployed Java project), Redux Toolkit basics, Entry Cloud Cert (AZ-900 / AWS CP). Pre-Drive 4–6 Week Sprint: Quantitative Aptitude, Logical/Game Reasoning, Pseudocode/Automata Fix, Automated Spoken English (Versant/Cognizant).',
    topics: [
      {
        id: 'p2-java-internals',
        label:
          'Core Java Internals (HashMap internals, Streams/Lambdas, JVM memory, basic multithreading)',
      },
      {
        id: 'p2-spring-boot',
        label:
          'Spring Boot 3+ (IoC/DI, Spring MVC, Spring Data JPA/Hibernate, Spring Security JWT, JUnit 5, Mockito, Swagger, 1 deployed Java project)',
      },
      {
        id: 'p2-redux-cert',
        label: 'Redux Toolkit basics & Entry Cloud Cert (AZ-900 / AWS CP)',
      },
      {
        id: 'p2-aptitude-sprint',
        label:
          'Pre-Drive 4–6 Week Sprint: Quantitative Aptitude, Logical/Game Reasoning, Pseudocode/Automata Fix, Automated Spoken English (Versant/Cognizant)',
      },
    ],
    locked: true,
  },
]

export const MACRO_EXECUTION_MAP: MacroMonth[] = [
  {
    month: 'Month 1 (Weeks 1–4)',
    primaryLearningAndBuildFocus:
      'W3Schools JS (Objects/Functions/Classes/Async/Fetch) & TypeScript, W3Schools React + Tailwind/Shadcn/Zod/RHF, Next.js App Router + TanStack Query + Zustand, W3Schools Node.js + Express.js + W3Schools PostgreSQL',
    javaDsaMilestone:
      'W3Schools Java Basics/OOP/Collections + W3Schools DSA (Intro, Sorting, Searching, Linked Lists, Stacks, Queues, Hash Tables, Trees, BST, AVL) + ~25–30 LeetCode problems',
    coreCsAndCommFocus:
      'W3Schools Git & GitHub, HTTP/REST, CORS, ACID/Normalization, daily 10-min English code walkthrough',
    concreteDeliverable:
      'Month-1 Gate Passed — W3Schools Java, JS Async, TS, React, Node.js, PostgreSQL, Git & DSA (up to Trees/AVL) complete; Project 1 ER diagram & API spec ready',
  },
  {
    month: 'Month 2 (Weeks 5–8)',
    primaryLearningAndBuildFocus:
      'Prisma ORM, JWT + Refresh Tokens, OAuth 2.0, RBAC, Postman testing, live deployment → BUILD & SHIP PROJECT 1 (3–4 Weeks Hard Cap)',
    javaDsaMilestone:
      'W3Schools DSA Graphs → Shortest Path → Minimum Spanning Tree + ~30–35 LeetCode problems (Binary Search, Linked Lists, Stacks & Queues); total ~60 solved',
    coreCsAndCommFocus:
      'DBMS ACID, normalization, auth/cookies vs JWT, debugging logs without AI',
    concreteDeliverable:
      'Project 1 live URL + architectural README; export 1-Page V1 Resume; optimize LinkedIn; start light market tests',
  },
  {
    month: 'Month 3 (Weeks 9–12)',
    primaryLearningAndBuildFocus:
      'Vitest API/unit tests, Docker + Docker Compose, GitHub Actions CI/CD, Linux CLI & Nginx, AWS (EC2/RDS/S3/IAM), Redis (caching + rate limits + locks) → PROJECT 2 CORE & INFRA',
    javaDsaMilestone:
      '30 problems (Trees, BST, Recursion, Backtracking); start weekly LeetCode contests; total ~90 solved',
    coreCsAndCommFocus:
      'Operating Systems (processes, threads, deadlocks, memory) + Advanced SQL (CTEs, Window Functions, EXPLAIN ANALYZE)',
    concreteDeliverable:
      'Project 2 containerized & deployed live on AWS with CI/CD pipeline + Redis caching/rate limiting verified',
  },
  {
    month: 'Month 4 (Weeks 13–16)',
    primaryLearningAndBuildFocus:
      'WebSockets / SSE, Webhooks & Razorpay payments, Applied GenAI (Vercel AI SDK, Zod structured JSON, pgvector RAG, token tracking, optional MCP server), Playwright E2E → FINISH PROJECT 2',
    javaDsaMilestone: '30 problems (Heaps, Greedy, intro Graphs); total ~120 solved',
    coreCsAndCommFocus:
      'Computer Networks (TCP/TLS/DNS deep dive) + OOP/SOLID & LLD basics + protect semester exams',
    concreteDeliverable:
      'Project 2 (Flagship) 100% live + load/edge-case tested + 60-sec Loom demo + updated 1-Page V2 Resume',
  },
  {
    month: 'Month 5 (Weeks 17–20)',
    primaryLearningAndBuildFocus:
      'Codebase polish, live debugging drills without AI, 24–72h mock take-home sprints, high-volume internship outreach',
    javaDsaMilestone:
      'W3Schools DSA Dynamic Programming + 25–30 problems (Graphs + 1D DP basics + revision of missed Mediums); total ~145–150 solved',
    coreCsAndCommFocus:
      'Full mock technical interviews (project trade-off defense + live SQL + Core CS Q&A)',
    concreteDeliverable:
      '15–20 targeted applications/week (Wellfound, LinkedIn 2–6h posts) + 10–15 personalized founder/eng cold DMs & emails/week',
  },
  {
    month: 'Month 6 (Weeks 21–24)',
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
    title: 'Block A — Java + DSA',
    duration: '1 hr 15 min',
    description:
      'Non-negotiable first block or fixed daily slot. Follow W3Schools Java & W3Schools DSA chapter order cleanly while applying the 20-minute no-AI struggle rule on LeetCode drills.',
  },
  {
    block: 'B',
    title: 'Block B — Main Full-Stack Track',
    duration: '2 hrs 15 min',
    description:
      'Hands-on coding following W3Schools JS/TS/React/Node/PostgreSQL order + official docs for Next.js, Tailwind/Shadcn, RHF/Zod, TanStack Query, Zustand & Express.',
  },
  {
    block: 'C',
    title: 'Block C — Core CS + Communication + Git',
    duration: '30 min',
    description:
      "20 mins targeted Core CS + W3Schools Git/GitHub concept + 10 mins explaining today's code or logic out loud in English + pushing clean atomic commits to GitHub.",
  },
]

export const WEEK_METADATA: WeekMeta[] = [
  {
    weekNumber: 1,
    title:
      'WEEK 1: W3Schools Java Basics & OOP | W3Schools JavaScript (Advanced/Async) & TypeScript | W3Schools Git',
    goal: 'Master Java basics & OOP, JS Functions/Classes/Async, full TypeScript, and Git strictly following W3Schools chapter order.',
    dayStart: 1,
    dayEnd: 7,
  },
  {
    weekNumber: 2,
    title:
      'WEEK 2: W3Schools Java Collections & DSA Start | W3Schools React (Exact Order) + Tailwind/Shadcn/Zod',
    goal: 'Finish W3Schools Java Data Structures, begin W3Schools DSA, and complete the entire W3Schools React tutorial + modern form/UI tooling.',
    dayStart: 8,
    dayEnd: 14,
  },
  {
    weekNumber: 3,
    title:
      'WEEK 3: W3Schools DSA (Linked Lists, Stacks, Queues & Hash Tables) | Next.js App Router, TanStack Query & Zustand',
    goal: 'Master W3Schools DSA linear structures & hash tables in Java while learning Next.js App Router (nextjs.org/learn order), TanStack Query, and Zustand.',
    dayStart: 15,
    dayEnd: 21,
  },
  {
    weekNumber: 4,
    title:
      'WEEK 4: W3Schools DSA (Trees Start) | W3Schools Node.js -> Express.js -> W3Schools PostgreSQL (Exact Order)',
    goal: 'Begin W3Schools DSA Trees in Java while completing W3Schools Node.js, Express.js basics, and the full W3Schools PostgreSQL tutorial—ready to start Project 1 in Week 5.',
    dayStart: 22,
    dayEnd: 28,
  },
]

export const MONTH_1_DAYS: DayRoadmapItem[] = [
  // WEEK 1
  {
    dayNumber: 1,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'W3Schools Java Basics 1: Java Intro, Get Started (JDK 17/21 setup), Syntax, Output, Comments, Variables, Data Types, Type Casting, Operators',
    mainStackTopics:
      'W3Schools JS Objects & Functions: JS Objects (Definitions, Properties, Methods, Constructors, Prototypes, Iterables, Sets, Maps) + JS Scope, Hoisting, Strict Mode, this',
    coreCsAndComm:
      'Core CS: V8 Engine & Call Stack basics | W3Schools Git: Git Intro, Get Started, New Files, Staging, Commit | Comm: 10-min English explanation of JS Objects & Scope',
    dailyProof: 'Push Day 1 JS Objects + Java basics exercises to GitHub repo',
    tasks: [
      {
        id: 'd1-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java Basics 1: Java Intro, Get Started (JDK 17/21 setup), Syntax, Output, Comments, Variables, Data Types, Type Casting, Operators',
      },
      {
        id: 'd1-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'W3Schools JS Objects: Definitions, Properties, Methods, Constructors, Prototypes, Iterables, Sets, Maps',
      },
      {
        id: 'd1-b2',
        block: 'B',
        category: 'JS/TS',
        title: 'W3Schools JS Scope, Hoisting, Strict Mode & this',
      },
      {
        id: 'd1-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: V8 Engine & Call Stack basics | W3Schools Git: Git Intro, Get Started, New Files, Staging, Commit',
      },
      {
        id: 'd1-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: 10-min English explanation of JS Objects & Scope',
      },
      {
        id: 'd1-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Push Day 1 JS Objects + Java basics exercises to GitHub repo',
      },
    ],
  },
  {
    dayNumber: 2,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'W3Schools Java Basics 2: Java Strings, Math, Booleans, If...Else, Switch, While Loop, For Loop, Break/Continue, Arrays',
    mainStackTopics:
      'W3Schools JS Functions & Classes: JS Arrow Functions, Function Parameters, Invocation, call(), apply(), bind(), Closures + JS Classes (Intro, Inheritance, Static)',
    coreCsAndComm:
      'Core CS: Browser URL Lifecycle (DNS -> TCP -> HTTP) | W3Schools Git: Branch, Branch Merge | Comm: 10-min English walkthrough of Closures & this',
    dailyProof:
      'Build 5 closure & class exercises in JS and merge via a Git feature branch',
    tasks: [
      {
        id: 'd2-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java Basics 2: Java Strings, Math, Booleans, If...Else, Switch, While Loop, For Loop, Break/Continue, Arrays',
      },
      {
        id: 'd2-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'W3Schools JS Functions & Classes: JS Arrow Functions, Function Parameters, Invocation, call(), apply(), bind(), Closures + JS Classes (Intro, Inheritance, Static)',
      },
      {
        id: 'd2-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: Browser URL Lifecycle (DNS -> TCP -> HTTP) | W3Schools Git: Branch, Branch Merge',
      },
      {
        id: 'd2-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: 10-min English walkthrough of Closures & this',
      },
      {
        id: 'd2-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title:
          'Build 5 closure & class exercises in JS and merge via a Git feature branch',
      },
    ],
  },
  {
    dayNumber: 3,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'W3Schools Java Methods: Java Methods, Method Parameters, Method Overloading, Java Scope, Java Recursion',
    mainStackTopics:
      'W3Schools JS Async, Modules & Web APIs: JS Callbacks, JS Asynchronous, JS Promises, JS Async/Await, JS Modules, JS JSON, JS Web Fetch API & Error Handling (try/catch)',
    coreCsAndComm:
      'Core CS: HTTP Methods, Headers & Status Codes | W3Schools GitHub: Pull, Push, Pull Request, Fork, Clone | Comm: 10-min English trace of Event Loop & Promises',
    dailyProof:
      'Build an async retryFetch() script with Promise.all & clean error handling',
    tasks: [
      {
        id: 'd3-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java Methods: Java Methods, Method Parameters, Method Overloading, Java Scope, Java Recursion',
      },
      {
        id: 'd3-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'W3Schools JS Async, Modules & Web APIs: JS Callbacks, JS Asynchronous, JS Promises, JS Async/Await, JS Modules, JS JSON, JS Web Fetch API & Error Handling (try/catch)',
      },
      {
        id: 'd3-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: HTTP Methods, Headers & Status Codes | W3Schools GitHub: Pull, Push, Pull Request, Fork, Clone',
      },
      {
        id: 'd3-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: 10-min English trace of Event Loop & Promises',
      },
      {
        id: 'd3-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title:
          'Build an async retryFetch() script with Promise.all & clean error handling',
      },
    ],
  },
  {
    dayNumber: 4,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'W3Schools Java OOP 1: Java OOP, Classes/Objects, Class Attributes, Class Methods, Constructors, Modifiers, Encapsulation, Packages/API',
    mainStackTopics:
      'W3Schools TypeScript Part 1: TS Intro, Get Started (tsconfig.json), Simple Types, Special Types (any, unknown, never), Arrays, Tuples, Object Types',
    coreCsAndComm:
      'Core CS: Stack vs Heap Memory | W3Schools Git: .gitignore, SSH, Undo (Revert, Reset, Amend) | Comm: 10-min English explanation of unknown vs any',
    dailyProof:
      'Convert Day 3 JS fetch script to strict TypeScript with zero any types',
    tasks: [
      {
        id: 'd4-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java OOP 1: Java OOP, Classes/Objects, Class Attributes, Class Methods, Constructors, Modifiers, Encapsulation, Packages/API',
      },
      {
        id: 'd4-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'W3Schools TypeScript Part 1: TS Intro, Get Started (tsconfig.json), Simple Types, Special Types (any, unknown, never), Arrays, Tuples, Object Types',
      },
      {
        id: 'd4-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: Stack vs Heap Memory | W3Schools Git: .gitignore, SSH, Undo (Revert, Reset, Amend)',
      },
      {
        id: 'd4-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: 10-min English explanation of unknown vs any',
      },
      {
        id: 'd4-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title:
          'Convert Day 3 JS fetch script to strict TypeScript with zero any types',
      },
    ],
  },
  {
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'W3Schools Java OOP 2: Java Inheritance, Polymorphism, Inner Classes, Abstraction, Interface, Enums, User Input (Scanner), Date',
    mainStackTopics:
      'W3Schools TypeScript Part 2: TS Enums, Aliases & Interfaces, Union Types, Functions, Casting, Classes',
    coreCsAndComm:
      'Core CS: REST API conventions & Idempotency | Comm: 10-min English walkthrough of Java Interfaces vs Abstract Classes & TS interface vs type',
    dailyProof:
      'Model typed User/Order/ApiResponse domain models in TypeScript + Java OOP mini-class',
    tasks: [
      {
        id: 'd5-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java OOP 2: Java Inheritance, Polymorphism, Inner Classes, Abstraction, Interface, Enums, User Input (Scanner), Date',
      },
      {
        id: 'd5-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'W3Schools TypeScript Part 2: TS Enums, Aliases & Interfaces, Union Types, Functions, Casting, Classes',
      },
      {
        id: 'd5-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: REST API conventions & Idempotency',
      },
      {
        id: 'd5-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: 10-min English walkthrough of Java Interfaces vs Abstract Classes & TS interface vs type',
      },
      {
        id: 'd5-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title:
          'Model typed User/Order/ApiResponse domain models in TypeScript + Java OOP mini-class',
      },
    ],
  },
  {
    dayNumber: 6,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'W3Schools Java Data Structures 1: Java ArrayList, Java LinkedList, Java List Sorting (Collections.sort, Comparable, Comparator)',
    mainStackTopics:
      'W3Schools TypeScript Part 3: TS Basic Generics, TS Utility Types (Partial, Required, Record, Omit, Pick, Exclude, ReturnType), keyof, Null & Undefined, Definitely Typed',
    coreCsAndComm:
      'Core CS: Big-O Time & Space Complexity basics | Comm: 10-min English walkthrough of TypeScript Generics & Utility Types',
    dailyProof:
      'Build a generic CacheStore<T> class in TypeScript + clean PR merge',
    tasks: [
      {
        id: 'd6-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java Data Structures 1: Java ArrayList, Java LinkedList, Java List Sorting (Collections.sort, Comparable, Comparator)',
      },
      {
        id: 'd6-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'W3Schools TypeScript Part 3: TS Basic Generics, TS Utility Types (Partial, Required, Record, Omit, Pick, Exclude, ReturnType), keyof, Null & Undefined, Definitely Typed',
      },
      {
        id: 'd6-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Big-O Time & Space Complexity basics',
      },
      {
        id: 'd6-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: 10-min English walkthrough of TypeScript Generics & Utility Types',
      },
      {
        id: 'd6-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title:
          'Build a generic CacheStore<T> class in TypeScript + clean PR merge',
      },
    ],
  },
  {
    dayNumber: 7,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    javaDsaTopics:
      'Week 1 Java Check: Complete W3Schools Java Exercises (Basics -> OOP -> Lists) + solve 5 Easy Java array/string warm-ups cold',
    mainStackTopics:
      'Week 1 Mini-Build: Build a strict TypeScript CLI Task/Expense processor (async JSON read/filter/aggregate) with zero AI autocomplete',
    coreCsAndComm:
      'Record a 2-min English walkthrough of your TS code & JS Async flow; log Week 1 scorecard',
    dailyProof: 'Clean GitHub repo + Week 1 W3Schools chapters verified',
    tasks: [
      {
        id: 'd7-a1',
        block: 'A',
        category: 'DSA',
        title:
          'Week 1 Java Check: Complete W3Schools Java Exercises (Basics -> OOP -> Lists) + solve 5 Easy Java array/string warm-ups cold',
      },
      {
        id: 'd7-b1',
        block: 'B',
        category: 'JS/TS',
        title:
          'Week 1 Mini-Build: Build a strict TypeScript CLI Task/Expense processor (async JSON read/filter/aggregate) with zero AI autocomplete',
      },
      {
        id: 'd7-c1',
        block: 'C',
        category: 'Comm',
        title:
          'Record a 2-min English walkthrough of your TS code & JS Async flow; log Week 1 scorecard',
      },
      {
        id: 'd7-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Clean GitHub repo + Week 1 W3Schools chapters verified',
      },
    ],
  },

  // WEEK 2
  {
    dayNumber: 8,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'W3Schools Java Data Structures 2: Java HashMap, Java HashSet, Java Iterator, Wrapper Classes, Exceptions, Java Lambda',
    mainStackTopics:
      'W3Schools React Part 1: React Intro, Get Started (Vite + TS), React ES6, Render HTML, JSX, Components (Functional), Props',
    coreCsAndComm:
      'Core CS: Virtual DOM & Reconciliation | Comm: 10-min English explanation of React Props & HashMap usage',
    dailyProof:
      'Scaffold Vite React+TS app; build a typed reusable card/list component',
    tasks: [
      {
        id: 'd8-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools Java Data Structures 2: Java HashMap, Java HashSet, Java Iterator, Wrapper Classes, Exceptions, Java Lambda',
      },
      {
        id: 'd8-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'W3Schools React Part 1: React Intro, Get Started (Vite + TS), React ES6, Render HTML, JSX, Components (Functional), Props',
      },
      {
        id: 'd8-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Virtual DOM & Reconciliation',
      },
      {
        id: 'd8-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: 10-min English explanation of React Props & HashMap usage',
      },
      {
        id: 'd8-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Scaffold Vite React+TS app; build a typed reusable card/list component',
      },
    ],
  },
  {
    dayNumber: 9,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'W3Schools DSA Intro: DSA HOME, DSA Intro, DSA Simple Algorithm (Fibonacci loop vs recursion), DSA Arrays (traversal & finding lowest value) + 2 Easy LeetCode Array Qs',
    mainStackTopics:
      'W3Schools React Part 2: React Events, React Conditionals, React Lists (Keys), React Forms, React CSS Styling',
    coreCsAndComm:
      'Core CS: CORS & Preflight OPTIONS | Comm: 10-min English explanation of controlled forms & list keys',
    dailyProof:
      'Build an interactive filterable list + controlled form in React+TS',
    tasks: [
      {
        id: 'd9-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA Intro: DSA HOME, DSA Intro, DSA Simple Algorithm (Fibonacci loop vs recursion), DSA Arrays (traversal & finding lowest value) + 2 Easy LeetCode Array Qs',
      },
      {
        id: 'd9-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'W3Schools React Part 2: React Events, React Conditionals, React Lists (Keys), React Forms, React CSS Styling',
      },
      {
        id: 'd9-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: CORS & Preflight OPTIONS',
      },
      {
        id: 'd9-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: 10-min English explanation of controlled forms & list keys',
      },
      {
        id: 'd9-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Build an interactive filterable list + controlled form in React+TS',
      },
    ],
  },
  {
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'W3Schools DSA — Sorting 1: DSA Bubble Sort, DSA Selection Sort, DSA Insertion Sort (implement all 3 in Java + trace time/space) + 1 Easy LeetCode Q',
    mainStackTopics:
      'W3Schools React Part 3 — Hooks 1: React Router, React Memo, What is a Hook?, useState, useEffect (dependencies, cleanup, AbortController)',
    coreCsAndComm:
      'Core CS: OOP SOLID Principles (SRP & OCP) | Comm: 10-min English comparison of Bubble vs Insertion Sort & useEffect cleanup',
    dailyProof:
      'Build multi-view React app with debounced API search & AbortController cleanup',
    tasks: [
      {
        id: 'd10-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Sorting 1: DSA Bubble Sort, DSA Selection Sort, DSA Insertion Sort (implement all 3 in Java + trace time/space) + 1 Easy LeetCode Q',
      },
      {
        id: 'd10-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'W3Schools React Part 3 — Hooks 1: React Router, React Memo, What is a Hook?, useState, useEffect (dependencies, cleanup, AbortController)',
      },
      {
        id: 'd10-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: OOP SOLID Principles (SRP & OCP)',
      },
      {
        id: 'd10-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: 10-min English comparison of Bubble vs Insertion Sort & useEffect cleanup',
      },
      {
        id: 'd10-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Build multi-view React app with debounced API search & AbortController cleanup',
      },
    ],
  },
  {
    dayNumber: 11,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'W3Schools DSA — Sorting 2: DSA Quick Sort, DSA Merge Sort (divide & conquer recursion in Java) + 1 Medium LeetCode Sorting Q (e.g., Sort Colors / Merge Intervals)',
    mainStackTopics:
      'W3Schools React Part 4 — Hooks 2: useContext, useRef, useReducer, useCallback, useMemo, Custom Hooks (useDebounce, useLocalStorage)',
    coreCsAndComm:
      'Core CS: Semantic HTML & Accessibility (ARIA) | Comm: 10-min English explanation of Merge Sort vs Quick Sort & Custom Hooks',
    dailyProof: 'Refactor Day 10 app with custom hooks & context theme/state',
    tasks: [
      {
        id: 'd11-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Sorting 2: DSA Quick Sort, DSA Merge Sort (divide & conquer recursion in Java) + 1 Medium LeetCode Sorting Q (e.g., Sort Colors / Merge Intervals)',
      },
      {
        id: 'd11-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'W3Schools React Part 4 — Hooks 2: useContext, useRef, useReducer, useCallback, useMemo, Custom Hooks (useDebounce, useLocalStorage)',
      },
      {
        id: 'd11-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Semantic HTML & Accessibility (ARIA)',
      },
      {
        id: 'd11-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: 10-min English explanation of Merge Sort vs Quick Sort & Custom Hooks',
      },
      {
        id: 'd11-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Refactor Day 10 app with custom hooks & context theme/state',
      },
    ],
  },
  {
    dayNumber: 12,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'W3Schools DSA — Sorting 3 & Searching: DSA Counting Sort, DSA Radix Sort, DSA Linear Search, DSA Binary Search + 2 LeetCode Binary Search Qs (Binary Search, Search Insert Position)',
    mainStackTopics:
      'Modern UI — Official Docs: Tailwind CSS (Flexbox/Grid, breakpoints, spacing) + Shadcn UI / Radix primitives (Dialog, Table, Dropdown, Toast)',
    coreCsAndComm:
      'Core CS: Client vs Server validation | Comm: 10-min English walkthrough of Binary Search invariant',
    dailyProof:
      'Build minimalist SaaS dashboard shell using Tailwind + Shadcn UI',
    tasks: [
      {
        id: 'd12-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Sorting 3 & Searching: DSA Counting Sort, DSA Radix Sort, DSA Linear Search, DSA Binary Search + 2 LeetCode Binary Search Qs (Binary Search, Search Insert Position)',
      },
      {
        id: 'd12-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Modern UI — Official Docs: Tailwind CSS (Flexbox/Grid, breakpoints, spacing) + Shadcn UI / Radix primitives (Dialog, Table, Dropdown, Toast)',
      },
      {
        id: 'd12-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Client vs Server validation',
      },
      {
        id: 'd12-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: 10-min English walkthrough of Binary Search invariant',
      },
      {
        id: 'd12-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Build minimalist SaaS dashboard shell using Tailwind + Shadcn UI',
      },
    ],
  },
  {
    dayNumber: 13,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'W3Schools DSA — Complexity & Binary Search Practice: DSA Time Complexity page + 2 Medium LeetCode Binary Search Qs (Search in Rotated Sorted Array, Find Minimum in Rotated Sorted Array) using 20-min No-AI rule',
    mainStackTopics:
      'Modern Forms — Official Docs: Zod Schema Validation (z.object, .refine(), z.infer) + React Hook Form (useForm, zodResolver, error/loading states)',
    coreCsAndComm:
      'Core CS: Debugging Practice — fix 3 broken React state/form bugs via DevTools without AI | Comm: Explain root causes aloud',
    dailyProof:
      'Polished Shadcn + React Hook Form + Zod modal form with strict validation',
    tasks: [
      {
        id: 'd13-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Complexity & Binary Search Practice: DSA Time Complexity page + 2 Medium LeetCode Binary Search Qs (Search in Rotated Sorted Array, Find Minimum in Rotated Sorted Array) using 20-min No-AI rule',
      },
      {
        id: 'd13-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Modern Forms — Official Docs: Zod Schema Validation (z.object, .refine(), z.infer) + React Hook Form (useForm, zodResolver, error/loading states)',
      },
      {
        id: 'd13-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: Debugging Practice — fix 3 broken React state/form bugs via DevTools without AI',
      },
      {
        id: 'd13-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain root causes aloud',
      },
      {
        id: 'd13-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Polished Shadcn + React Hook Form + Zod modal form with strict validation',
      },
    ],
  },
  {
    dayNumber: 14,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    javaDsaTopics:
      'Week 2 DSA Audit: Timed 45-min cold Java test: 1 Sorting + 2 Binary Search LeetCode problems (no hints/AI)',
    mainStackTopics:
      'Week 2 Mini-Build: Connect Dashboard Shell + Search + Shadcn/Zod Form + Custom Hooks into one clean React+TS app',
    coreCsAndComm:
      'Record 2-min English walkthrough of your React UI & Binary Search complexity',
    dailyProof: 'Push Week 2 checkpoint commit + verify public LeetCode profile',
    tasks: [
      {
        id: 'd14-a1',
        block: 'A',
        category: 'DSA',
        title:
          'Week 2 DSA Audit: Timed 45-min cold Java test: 1 Sorting + 2 Binary Search LeetCode problems (no hints/AI)',
      },
      {
        id: 'd14-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Week 2 Mini-Build: Connect Dashboard Shell + Search + Shadcn/Zod Form + Custom Hooks into one clean React+TS app',
      },
      {
        id: 'd14-c1',
        block: 'C',
        category: 'Comm',
        title:
          'Record 2-min English walkthrough of your React UI & Binary Search complexity',
      },
      {
        id: 'd14-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Push Week 2 checkpoint commit + verify public LeetCode profile',
      },
    ],
  },

  // WEEK 3
  {
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'W3Schools DSA — Linked Lists 1: DSA Linked Lists, Linked Lists in Memory, Linked List Types (Singly, Doubly, Circular), Linked List Operations in Java + 1 LeetCode Q (Reverse Linked List)',
    mainStackTopics:
      'Next.js App Router — nextjs.org/learn Ch 1–5: Project setup, File-based Routing, Nested layout.tsx, Route Groups, Dynamic Routes [id], <Link> & useRouter',
    coreCsAndComm:
      'Core CS: SSR vs CSR vs SSG | Comm: 10-min English explanation of Linked List vs Array memory layout',
    dailyProof:
      'Initialize Next.js + TS + Tailwind + Shadcn app with route groups & layouts',
    tasks: [
      {
        id: 'd15-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Linked Lists 1: DSA Linked Lists, Linked Lists in Memory, Linked List Types (Singly, Doubly, Circular), Linked List Operations in Java + 1 LeetCode Q (Reverse Linked List)',
      },
      {
        id: 'd15-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Next.js App Router — nextjs.org/learn Ch 1–5: Project setup, File-based Routing, Nested layout.tsx, Route Groups, Dynamic Routes [id], <Link> & useRouter',
      },
      {
        id: 'd15-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: SSR vs CSR vs SSG',
      },
      {
        id: 'd15-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: 10-min English explanation of Linked List vs Array memory layout',
      },
      {
        id: 'd15-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Initialize Next.js + TS + Tailwind + Shadcn app with route groups & layouts',
      },
    ],
  },
  {
    dayNumber: 16,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'W3Schools DSA — Linked Lists 2: Practice Linked List patterns in Java (Merge Two Sorted Lists, Linked List Cycle, Remove Nth Node From End) using 20-min No-AI rule',
    mainStackTopics:
      'Next.js App Router — nextjs.org/learn Ch 7–9, 12: Server vs Client Components ("use client"), Server data fetching, Static vs Dynamic Rendering, Streaming (loading.tsx), error.tsx, not-found.tsx, Metadata',
    coreCsAndComm:
      'Core CS: Computer Networks — TCP 3-Way Handshake & TCP vs UDP | Comm: Explain Server vs Client boundary aloud',
    dailyProof:
      'Next.js page with Server Component fetch, skeleton loading.tsx, and error.tsx',
    tasks: [
      {
        id: 'd16-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Linked Lists 2: Practice Linked List patterns in Java (Merge Two Sorted Lists, Linked List Cycle, Remove Nth Node From End) using 20-min No-AI rule',
      },
      {
        id: 'd16-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Next.js App Router — nextjs.org/learn Ch 7–9, 12: Server vs Client Components ("use client"), Server data fetching, Static vs Dynamic Rendering, Streaming (loading.tsx), error.tsx, not-found.tsx, Metadata',
      },
      {
        id: 'd16-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: Computer Networks — TCP 3-Way Handshake & TCP vs UDP',
      },
      {
        id: 'd16-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain Server vs Client boundary aloud',
      },
      {
        id: 'd16-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Next.js page with Server Component fetch, skeleton loading.tsx, and error.tsx',
      },
    ],
  },
  {
    dayNumber: 17,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'W3Schools DSA — Stacks: DSA Stacks (array & linked-list implementation in Java) + 2 LeetCode Stack Qs (Valid Parentheses, Min Stack)',
    mainStackTopics:
      'Next.js APIs & Middleware: Route Handlers (app/api/.../route.ts), reading params/headers/cookies, middleware.ts, env vars (NEXT_PUBLIC_ vs server-only)',
    coreCsAndComm:
      'Core CS: HTTPS & TLS Handshake basics | Comm: Explain Stack LIFO applications & env security aloud',
    dailyProof: 'Create 2 typed Next.js Route Handlers with Zod validation',
    tasks: [
      {
        id: 'd17-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Stacks: DSA Stacks (array & linked-list implementation in Java) + 2 LeetCode Stack Qs (Valid Parentheses, Min Stack)',
      },
      {
        id: 'd17-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Next.js APIs & Middleware: Route Handlers (app/api/.../route.ts), reading params/headers/cookies, middleware.ts, env vars (NEXT_PUBLIC_ vs server-only)',
      },
      {
        id: 'd17-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: HTTPS & TLS Handshake basics',
      },
      {
        id: 'd17-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain Stack LIFO applications & env security aloud',
      },
      {
        id: 'd17-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Create 2 typed Next.js Route Handlers with Zod validation',
      },
    ],
  },
  {
    dayNumber: 18,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'W3Schools DSA — Queues: DSA Queues (array & linked-list implementation, ArrayDeque in Java) + 2 LeetCode Stack/Queue Qs (Implement Queue using Stacks, Daily Temperatures)',
    mainStackTopics:
      'TanStack Query — Official Docs: QueryClientProvider, useQuery (queryKey, staleTime, gcTime), caching, background refetching, search/pagination queries',
    coreCsAndComm:
      'Core CS: Caching Fundamentals (hit/miss, TTL, invalidation) | Comm: Explain why TanStack Query beats raw useEffect fetching',
    dailyProof:
      'Wire Next.js dashboard table to useQuery with search/filter keys & skeleton UI',
    tasks: [
      {
        id: 'd18-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Queues: DSA Queues (array & linked-list implementation, ArrayDeque in Java) + 2 LeetCode Stack/Queue Qs (Implement Queue using Stacks, Daily Temperatures)',
      },
      {
        id: 'd18-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'TanStack Query — Official Docs: QueryClientProvider, useQuery (queryKey, staleTime, gcTime), caching, background refetching, search/pagination queries',
      },
      {
        id: 'd18-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Caching Fundamentals (hit/miss, TTL, invalidation)',
      },
      {
        id: 'd18-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain why TanStack Query beats raw useEffect fetching',
      },
      {
        id: 'd18-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Wire Next.js dashboard table to useQuery with search/filter keys & skeleton UI',
      },
    ],
  },
  {
    dayNumber: 19,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'W3Schools DSA — Hash Tables 1: DSA Hash Tables, Hash Functions, Collisions, DSA Hash Sets, DSA Hash Maps + 2 LeetCode Hashing Qs (Two Sum, Group Anagrams)',
    mainStackTopics:
      'TanStack Mutations: useMutation, queryClient.invalidateQueries, optimistic updates & rollback on error, handling 401/500 states',
    coreCsAndComm:
      'Core CS: Cookies vs LocalStorage vs SessionStorage (XSS & CSRF) | Comm: Explain Hash Table collisions aloud',
    dailyProof:
      'Add Create/Update/Delete mutations with instant cache invalidation & error toasts',
    tasks: [
      {
        id: 'd19-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Hash Tables 1: DSA Hash Tables, Hash Functions, Collisions, DSA Hash Sets, DSA Hash Maps + 2 LeetCode Hashing Qs (Two Sum, Group Anagrams)',
      },
      {
        id: 'd19-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'TanStack Mutations: useMutation, queryClient.invalidateQueries, optimistic updates & rollback on error, handling 401/500 states',
      },
      {
        id: 'd19-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: Cookies vs LocalStorage vs SessionStorage (XSS & CSRF)',
      },
      {
        id: 'd19-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain Hash Table collisions aloud',
      },
      {
        id: 'd19-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Add Create/Update/Delete mutations with instant cache invalidation & error toasts',
      },
    ],
  },
  {
    dayNumber: 20,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'W3Schools DSA — Hash Tables 2: 2 Medium LeetCode Hashing Qs (Top K Frequent Elements, Longest Consecutive Sequence) cold using 20-min No-AI rule',
    mainStackTopics:
      'Zustand — Official Docs: Typed Zustand stores, selectors, separating Client UI State (Zustand) from Server State (TanStack Query), persist middleware',
    coreCsAndComm:
      'Core CS: Browser DevTools Network Tab (headers, payloads, waterfall) | Comm: Explain Zustand vs TanStack Query split aloud',
    dailyProof:
      'Add Zustand store for sidebar/filter/modal state cleanly separated from server state',
    tasks: [
      {
        id: 'd20-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Hash Tables 2: 2 Medium LeetCode Hashing Qs (Top K Frequent Elements, Longest Consecutive Sequence) cold using 20-min No-AI rule',
      },
      {
        id: 'd20-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Zustand — Official Docs: Typed Zustand stores, selectors, separating Client UI State (Zustand) from Server State (TanStack Query), persist middleware',
      },
      {
        id: 'd20-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: Browser DevTools Network Tab (headers, payloads, waterfall)',
      },
      {
        id: 'd20-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain Zustand vs TanStack Query split aloud',
      },
      {
        id: 'd20-p1',
        block: 'PROOF',
        category: 'Frontend',
        title:
          'Add Zustand store for sidebar/filter/modal state cleanly separated from server state',
      },
    ],
  },
  {
    dayNumber: 21,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    javaDsaTopics:
      'Week 3 DSA Audit: Timed 45-min cold Java test: 1 Linked List + 1 Stack/Queue + 1 HashMap Medium problem',
    mainStackTopics:
      'Week 3 Deploy: Deploy your Next.js + TanStack Query + Zustand + Shadcn practice app live on Vercel; resolve all TS/ESLint warnings',
    coreCsAndComm:
      'Record 2-min English walkthrough of your live Vercel app + narrate 1 HashMap solution out loud',
    dailyProof:
      'Live Vercel URL + W3Schools DSA Linear Structures & Hash Tables completed',
    tasks: [
      {
        id: 'd21-a1',
        block: 'A',
        category: 'DSA',
        title:
          'Week 3 DSA Audit: Timed 45-min cold Java test: 1 Linked List + 1 Stack/Queue + 1 HashMap Medium problem',
      },
      {
        id: 'd21-b1',
        block: 'B',
        category: 'Frontend',
        title:
          'Week 3 Deploy: Deploy your Next.js + TanStack Query + Zustand + Shadcn practice app live on Vercel; resolve all TS/ESLint warnings',
      },
      {
        id: 'd21-c1',
        block: 'C',
        category: 'Comm',
        title:
          'Record 2-min English walkthrough of your live Vercel app + narrate 1 HashMap solution out loud',
      },
      {
        id: 'd21-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title:
          'Live Vercel URL + W3Schools DSA Linear Structures & Hash Tables completed',
      },
    ],
  },

  // WEEK 4
  {
    dayNumber: 22,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'W3Schools DSA — Trees 1: DSA Trees, DSA Binary Trees (Node structure, types of binary trees), Pre-order, In-order, Post-order Traversal in Java + 1 LeetCode Q (Invert Binary Tree)',
    mainStackTopics:
      'W3Schools Node.js — Exact Order: Node.js Intro, Get Started, Modules, HTTP Module, File System (fs), URL Module, NPM, Events (EventEmitter)',
    coreCsAndComm:
      'Core CS: Node.js Event Loop & Non-blocking I/O | Comm: Explain Tree traversals (Pre/In/Post) aloud',
    dailyProof:
      'Build a pure Node.js HTTP + FS logging utility script and push to GitHub',
    tasks: [
      {
        id: 'd22-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Trees 1: DSA Trees, DSA Binary Trees (Node structure, types of binary trees), Pre-order, In-order, Post-order Traversal in Java + 1 LeetCode Q (Invert Binary Tree)',
      },
      {
        id: 'd22-b1',
        block: 'B',
        category: 'Backend',
        title:
          'W3Schools Node.js — Exact Order: Node.js Intro, Get Started, Modules, HTTP Module, File System (fs), URL Module, NPM, Events (EventEmitter)',
      },
      {
        id: 'd22-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Node.js Event Loop & Non-blocking I/O',
      },
      {
        id: 'd22-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain Tree traversals (Pre/In/Post) aloud',
      },
      {
        id: 'd22-p1',
        block: 'PROOF',
        category: 'Backend',
        title:
          'Build a pure Node.js HTTP + FS logging utility script and push to GitHub',
      },
    ],
  },
  {
    dayNumber: 23,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'W3Schools DSA — Trees 2: DSA Binary Trees Array Implementation + 2 LeetCode Tree Qs (Maximum Depth of Binary Tree, Same Tree / Level-Order BFS)',
    mainStackTopics:
      'Express.js + TypeScript — Official Docs: Express setup with TS (tsx), layered structure (routes -> controllers -> services), Middleware, CORS, Helmet, centralized errorHandler, Zod validation middleware',
    coreCsAndComm:
      'Core CS: REST vs WebSockets vs SSE | Comm: Explain layered Express architecture & error middleware aloud',
    dailyProof:
      'Scaffold clean Express+TS API with Zod validation & global error handler tested in Postman',
    tasks: [
      {
        id: 'd23-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Trees 2: DSA Binary Trees Array Implementation + 2 LeetCode Tree Qs (Maximum Depth of Binary Tree, Same Tree / Level-Order BFS)',
      },
      {
        id: 'd23-b1',
        block: 'B',
        category: 'Backend',
        title:
          'Express.js + TypeScript — Official Docs: Express setup with TS (tsx), layered structure (routes -> controllers -> services), Middleware, CORS, Helmet, centralized errorHandler, Zod validation middleware',
      },
      {
        id: 'd23-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: REST vs WebSockets vs SSE',
      },
      {
        id: 'd23-c2',
        block: 'C',
        category: 'Comm',
        title:
          'Comm: Explain layered Express architecture & error middleware aloud',
      },
      {
        id: 'd23-p1',
        block: 'PROOF',
        category: 'Backend',
        title:
          'Scaffold clean Express+TS API with Zod validation & global error handler tested in Postman',
      },
    ],
  },
  {
    dayNumber: 24,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'W3Schools DSA — Binary Search Trees 1: DSA Binary Search Trees (Search, Insert, Delete, Find Lowest Value in Java) + 1 LeetCode BST Q (Search in a BST / Validate BST)',
    mainStackTopics:
      'W3Schools PostgreSQL Part 1 — Setup & Tables: PostgreSQL Intro, Install, Get Started, CREATE TABLE, INSERT INTO, Fetch Data (SELECT), ALTER TABLE, UPDATE, DELETE, DROP TABLE',
    coreCsAndComm:
      'Core CS: DBMS Normalization (1NF, 2NF, 3NF) & Primary/Foreign Keys | Comm: Explain BST O(log N) vs O(N) worst case aloud',
    dailyProof:
      'Create 3 relational tables (users, projects, tasks) with constraints in PostgreSQL',
    tasks: [
      {
        id: 'd24-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Binary Search Trees 1: DSA Binary Search Trees (Search, Insert, Delete, Find Lowest Value in Java) + 1 LeetCode BST Q (Search in a BST / Validate BST)',
      },
      {
        id: 'd24-b1',
        block: 'B',
        category: 'Database',
        title:
          'W3Schools PostgreSQL Part 1 — Setup & Tables: PostgreSQL Intro, Install, Get Started, CREATE TABLE, INSERT INTO, Fetch Data (SELECT), ALTER TABLE, UPDATE, DELETE, DROP TABLE',
      },
      {
        id: 'd24-c1',
        block: 'C',
        category: 'Core CS',
        title:
          'Core CS: DBMS Normalization (1NF, 2NF, 3NF) & Primary/Foreign Keys',
      },
      {
        id: 'd24-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain BST O(log N) vs O(N) worst case aloud',
      },
      {
        id: 'd24-p1',
        block: 'PROOF',
        category: 'Database',
        title:
          'Create 3 relational tables (users, projects, tasks) with constraints in PostgreSQL',
      },
    ],
  },
  {
    dayNumber: 25,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'W3Schools DSA — Binary Search Trees 2 & AVL Intro: DSA AVL Trees (balance factor, left/right rotations concepts) + 2 LeetCode BST Qs (Lowest Common Ancestor of BST, Kth Smallest Element in BST)',
    mainStackTopics:
      'W3Schools PostgreSQL Part 2 — Querying: PostgreSQL Operators, SELECT, SELECT DISTINCT, WHERE, ORDER BY, LIMIT, MIN/MAX, COUNT/AVG/SUM, LIKE, IN, BETWEEN, AS (Aliases)',
    coreCsAndComm:
      'Core CS: ACID Properties (bank transfer example) | Comm: Explain why AVL/self-balancing trees exist',
    dailyProof:
      'Write & execute 12 querying/filtering/aggregate SQL scripts on your Postgres tables',
    tasks: [
      {
        id: 'd25-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Binary Search Trees 2 & AVL Intro: DSA AVL Trees (balance factor, left/right rotations concepts) + 2 LeetCode BST Qs (Lowest Common Ancestor of BST, Kth Smallest Element in BST)',
      },
      {
        id: 'd25-b1',
        block: 'B',
        category: 'Database',
        title:
          'W3Schools PostgreSQL Part 2 — Querying: PostgreSQL Operators, SELECT, SELECT DISTINCT, WHERE, ORDER BY, LIMIT, MIN/MAX, COUNT/AVG/SUM, LIKE, IN, BETWEEN, AS (Aliases)',
      },
      {
        id: 'd25-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: ACID Properties (bank transfer example)',
      },
      {
        id: 'd25-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain why AVL/self-balancing trees exist',
      },
      {
        id: 'd25-p1',
        block: 'PROOF',
        category: 'Database',
        title:
          'Write & execute 12 querying/filtering/aggregate SQL scripts on your Postgres tables',
      },
    ],
  },
  {
    dayNumber: 26,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'W3Schools DSA — Trees Revision: 2 Medium LeetCode Tree Qs (Binary Tree Level Order Traversal, Diameter of Binary Tree) using 20-min No-AI rule',
    mainStackTopics:
      'W3Schools PostgreSQL Part 3 — Joins & Grouping: PostgreSQL JOINS (INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN, CROSS JOIN), UNION, GROUP BY, HAVING, EXISTS, ANY/ALL, CASE + intro to B-Tree Indexes & EXPLAIN ANALYZE',
    coreCsAndComm:
      'Core CS: Database Indexing trade-offs & WHERE vs HAVING | Comm: Explain INNER vs LEFT JOIN aloud',
    dailyProof:
      'Solve 6 multi-table JOIN + GROUP BY + HAVING SQL queries in PostgreSQL',
    tasks: [
      {
        id: 'd26-a1',
        block: 'A',
        category: 'DSA',
        title:
          'W3Schools DSA — Trees Revision: 2 Medium LeetCode Tree Qs (Binary Tree Level Order Traversal, Diameter of Binary Tree) using 20-min No-AI rule',
      },
      {
        id: 'd26-b1',
        block: 'B',
        category: 'Database',
        title:
          'W3Schools PostgreSQL Part 3 — Joins & Grouping: PostgreSQL JOINS (INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN, CROSS JOIN), UNION, GROUP BY, HAVING, EXISTS, ANY/ALL, CASE + intro to B-Tree Indexes & EXPLAIN ANALYZE',
      },
      {
        id: 'd26-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Database Indexing trade-offs & WHERE vs HAVING',
      },
      {
        id: 'd26-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain INNER vs LEFT JOIN aloud',
      },
      {
        id: 'd26-p1',
        block: 'PROOF',
        category: 'Database',
        title:
          'Solve 6 multi-table JOIN + GROUP BY + HAVING SQL queries in PostgreSQL',
      },
    ],
  },
  {
    dayNumber: 27,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'Timed DSA Checkpoint: 45-min cold Java test — 1 Hash Table/Linked List + 1 Binary Tree/BST Medium (zero hints/AI)',
    mainStackTopics:
      'Express + PostgreSQL Integration: Connect Express API to PostgreSQL using pg Pool (parameterized queries), build full CRUD + filtering + pagination, save complete Postman collection',
    coreCsAndComm:
      'Core CS: SQL Injection & Connection Pooling | Comm: Walk through your end-to-end API -> SQL flow aloud',
    dailyProof:
      'Working Express + PostgreSQL REST API tested via committed Postman collection',
    tasks: [
      {
        id: 'd27-a1',
        block: 'A',
        category: 'DSA',
        title:
          'Timed DSA Checkpoint: 45-min cold Java test — 1 Hash Table/Linked List + 1 Binary Tree/BST Medium (zero hints/AI)',
      },
      {
        id: 'd27-b1',
        block: 'B',
        category: 'Backend',
        title:
          'Express + PostgreSQL Integration: Connect Express API to PostgreSQL using pg Pool (parameterized queries), build full CRUD + filtering + pagination, save complete Postman collection',
      },
      {
        id: 'd27-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: SQL Injection & Connection Pooling',
      },
      {
        id: 'd27-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Walk through your end-to-end API -> SQL flow aloud',
      },
      {
        id: 'd27-p1',
        block: 'PROOF',
        category: 'Backend',
        title:
          'Working Express + PostgreSQL REST API tested via committed Postman collection',
      },
    ],
  },
  {
    dayNumber: 28,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    javaDsaTopics:
      'Month-1 DSA Audit: Audit total problems solved (~25–30+), re-solve top 3 weakest problems cold, note Month 2 starts at W3Schools DSA Graphs -> Shortest Path -> Minimum Spanning Tree -> Dynamic Programming',
    mainStackTopics:
      'Month-1 Integration & Project 1 Kickoff: Connect Next.js frontend to Express + PostgreSQL API locally; lock Project 1 ER diagram & API spec (ready to start Prisma + JWT/RBAC in Week 5)',
    coreCsAndComm:
      'Record 3-min English walkthrough explaining your ER diagram, API flow, and 2 bugs you fixed in Month 1',
    dailyProof:
      'Month-1 Gate Passed — W3Schools Java, JS Async, TS, React, Node.js, PostgreSQL, Git & DSA (up to Trees/AVL) complete',
    tasks: [
      {
        id: 'd28-a1',
        block: 'A',
        category: 'DSA',
        title:
          'Month-1 DSA Audit: Audit total problems solved (~25–30+), re-solve top 3 weakest problems cold, note Month 2 starts at W3Schools DSA Graphs -> Shortest Path -> Minimum Spanning Tree -> Dynamic Programming',
      },
      {
        id: 'd28-b1',
        block: 'B',
        category: 'Backend',
        title:
          'Month-1 Integration & Project 1 Kickoff: Connect Next.js frontend to Express + PostgreSQL API locally; lock Project 1 ER diagram & API spec (ready to start Prisma + JWT/RBAC in Week 5)',
      },
      {
        id: 'd28-c1',
        block: 'C',
        category: 'Comm',
        title:
          'Record 3-min English walkthrough explaining your ER diagram, API flow, and 2 bugs you fixed in Month 1',
      },
      {
        id: 'd28-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title:
          'Month-1 Gate Passed — W3Schools Java, JS Async, TS, React, Node.js, PostgreSQL, Git & DSA (up to Trees/AVL) complete',
      },
    ],
  },
]

export const TRACKER_DATA_BLUEPRINT: CoreDataFieldSpec[] = [
  {
    entity: 'Day Record (dayNumber, weekNumber, monthNumber, date)',
    typeAndValues: 'Integer / ISO Date',
    purpose: 'Organizes Month 1–6 view into Calendar, Week Cards, and Daily Focus view',
  },
  {
    entity: 'Stack Track (category)',
    typeAndValues:
      'Enum: JS/TS, Frontend, Backend, Database, Cloud/DevOps, AI, DSA, Core CS, Comm',
    purpose: 'Powers skill-domain progress bars and radar/bar charts',
  },
  {
    entity: 'Checklist Items (tasks[])',
    typeAndValues:
      "{ id, title, block: 'A'|'B'|'C', completed: boolean, noAiVerified: boolean }",
    purpose: 'Granular daily checkboxes + tracks compliance with the 20-min No-AI rule',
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
    purpose: 'Verifies daily 4-hour consistency, GitHub commit hygiene, and 10-min English habit',
  },
  {
    entity: 'Phase Gate (lockedPhase)',
    typeAndValues: 'Phase 1 (Active) vs Phase 2 (Locked: Spring Boot / Aptitude)',
    purpose: 'Keeps future MNC/Service modules visible as a roadmap without cluttering daily tasks',
  },
]

export const DASHBOARD_WIDGETS_SPEC: string[] = [
  'Top KPI Strip: Current Study Streak (days), Total Hours Logged (vs 4h/day target), Overall Month Completion %, DSA Problems Solved (e.g., 28 / 150) & Cold-Solve %, Live Projects Deployed (0/2 → 2/2).',
  'Daily Execution Card ("Today\'s Focus"): Displays only today\'s 3 blocks (Block A Java/DSA, Block B Main Stack, Block C Core CS + 10-Min English Walkthrough) with one-click checkboxes and a built-in 20-minute No-AI DSA countdown timer.',
  'Domain Mastery Progress Bars: Visual completion % across all 8 active syllabus domains from Section 3.',
  'Auto-Generated Weekly Report Card (Every Day 7): Summarizes Hours Hit vs Target (28h/week), Tasks Completed %, DSA Pattern Breakdown, Weak Topics Flagged for Revision, and GitHub Commits Shipped—exportable as Markdown or printable summary.',
]

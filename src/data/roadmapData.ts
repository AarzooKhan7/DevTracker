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
    targetPhaseAndDepth: 'Month 1 (Deep Core — Zero AI Crutches)',
    rawDescription:
      'Execution context, call stack, event loop, microtasks vs macrotasks, closures, prototypes, this binding, Promises, async/await, Promise.all/allSettled, fetch & error handling, modules, array methods (map/filter/reduce). TypeScript: primitive/union/intersection types, interfaces vs type aliases, generics, utility types (Partial, Pick, Omit, Record), type narrowing/guards, strict tsconfig, typing Express & React props/events.',
    topics: [
      { id: 'js-exec-context', label: 'Execution context & call stack' },
      { id: 'js-event-loop', label: 'Event loop, microtasks vs macrotasks' },
      { id: 'js-closures', label: 'Closures, prototypes & this binding' },
      { id: 'js-promises', label: 'Promises & Promise.all / allSettled' },
      { id: 'js-async-await', label: 'async/await, fetch & error handling' },
      { id: 'js-modules-arrays', label: 'ES Modules & array methods (map/filter/reduce)' },
      { id: 'ts-primitives-unions', label: 'TS: primitive, union & intersection types' },
      { id: 'ts-interfaces-aliases', label: 'TS: interfaces vs type aliases' },
      { id: 'ts-generics', label: 'TS: generics' },
      { id: 'ts-utility-types', label: 'TS: utility types (Partial, Pick, Omit, Record)' },
      { id: 'ts-narrowing', label: 'TS: type narrowing & type guards' },
      { id: 'ts-strict-express-react', label: 'TS: strict tsconfig, typing Express & React props/events' },
    ],
  },
  {
    id: 'domain-2-frontend',
    number: 2,
    title: '2. Frontend (React & Next.js)',
    category: 'Frontend',
    targetPhaseAndDepth: 'Month 1–2 (Build fluency via Project 1 & 2)',
    rawDescription:
      'React: component architecture, props/composition, useState, useEffect cleanup & race conditions, useRef, useMemo/useCallback, custom hooks, error boundaries, controlled forms. Styling & UI: Tailwind CSS responsive design, Shadcn UI / Radix accessibility primitives. Validation & State: React Hook Form + Zod schemas, TanStack Query (caching, mutations, invalidation, optimistic updates), Zustand lightweight global state. Next.js App Router: Server vs Client Components, dynamic/nested routes, layouts, loading/error.tsx, SSR/SSG/ISR, Route Handlers, middleware, SEO metadata.',
    topics: [
      { id: 'fe-react-core', label: 'React: component architecture, props/composition & useState' },
      { id: 'fe-useeffect', label: 'React: useEffect cleanup & race conditions' },
      { id: 'fe-hooks-perf', label: 'React: useRef, useMemo/useCallback & custom hooks' },
      { id: 'fe-error-forms', label: 'React: error boundaries & controlled forms' },
      { id: 'fe-tailwind-shadcn', label: 'Tailwind CSS responsive design & Shadcn UI / Radix' },
      { id: 'fe-rhf-zod', label: 'React Hook Form + Zod schemas' },
      { id: 'fe-tanstack-query', label: 'TanStack Query (caching, mutations, invalidation, optimistic updates)' },
      { id: 'fe-zustand', label: 'Zustand lightweight global state' },
      { id: 'fe-next-rsc', label: 'Next.js App Router: Server vs Client Components' },
      { id: 'fe-next-routing', label: 'Next.js: dynamic/nested routes, layouts, loading/error.tsx' },
      { id: 'fe-next-rendering', label: 'Next.js: SSR/SSG/ISR, Route Handlers, middleware & SEO metadata' },
    ],
  },
  {
    id: 'domain-3-backend',
    number: 3,
    title: '3. Backend, APIs & Auth',
    category: 'Backend',
    targetPhaseAndDepth:
      'Month 1–2 (Core API + Auth) → Month 3–4 (WebSockets, SSE, Webhooks, Payments)',
    rawDescription:
      'Node.js runtime, event-driven I/O, streams/buffers basics. Express.js: modular folder structure (routes → controllers → services → repositories), custom middleware, centralized error handling, Zod request validation, CORS, Helmet, rate limiting, logging (Pino/Morgan). REST API design: HTTP methods, status codes, pagination/filtering/sorting, idempotency keys. Auth & Security: password hashing (bcrypt/argon2), JWT access + refresh token rotation, HttpOnly cookies vs headers, OAuth 2.0 (Google login), Role-Based Access Control (RBAC). Real-Time & Integrations: WebSockets (Socket.io / ws), Server-Sent Events (SSE), Webhooks (signature verification & idempotent processing), Razorpay payment flow.',
    topics: [
      { id: 'be-node-runtime', label: 'Node.js runtime, event-driven I/O & streams/buffers' },
      { id: 'be-express-arch', label: 'Express.js modular structure (routes → controllers → services → repositories)' },
      { id: 'be-middleware-errors', label: 'Custom middleware, centralized error handling & Zod validation' },
      { id: 'be-security-logging', label: 'CORS, Helmet, rate limiting & logging (Pino/Morgan)' },
      { id: 'be-rest-design', label: 'REST API design: HTTP methods, status codes, pagination/filtering/sorting, idempotency keys' },
      { id: 'be-hashing-jwt', label: 'Password hashing (bcrypt/argon2), JWT access + refresh token rotation' },
      { id: 'be-cookies-oauth-rbac', label: 'HttpOnly cookies vs headers, OAuth 2.0 (Google login) & RBAC' },
      { id: 'be-realtime-ws-sse', label: 'WebSockets (Socket.io / ws) & Server-Sent Events (SSE)' },
      { id: 'be-webhooks-razorpay', label: 'Webhooks (signature verification & idempotency) & Razorpay payment flow' },
    ],
  },
  {
    id: 'domain-4-databases',
    number: 4,
    title: '4. Databases & Caching',
    category: 'Database',
    targetPhaseAndDepth: 'Month 1–2 (PostgreSQL + Prisma) → Month 3 (Redis + Advanced SQL)',
    rawDescription:
      'Relational Modeling: 1:1, 1:N, M:N schemas, foreign keys, constraints, migrations. Raw SQL (PostgreSQL): DDL/DML, INNER/LEFT/RIGHT/SELF JOINs, GROUP BY/HAVING, CTEs, subqueries, Window Functions (ROW_NUMBER, RANK, DENSE_RANK), B-Tree indexing, EXPLAIN ANALYZE, ACID transactions & isolation levels, row locks (SELECT FOR UPDATE). Prisma ORM: schema modeling, relations, transactions ($transaction), preventing N+1 queries. Redis: Cache-Aside pattern, TTL expiry, session/token storage, distributed locks (NX/EX), sliding-window API rate limiting.',
    topics: [
      { id: 'db-modeling', label: 'Relational Modeling: 1:1, 1:N, M:N schemas, foreign keys, constraints, migrations' },
      { id: 'db-sql-joins', label: 'Raw SQL: DDL/DML, INNER/LEFT/RIGHT/SELF JOINs, GROUP BY/HAVING' },
      { id: 'db-sql-advanced', label: 'Raw SQL: CTEs, subqueries & Window Functions (ROW_NUMBER, RANK, DENSE_RANK)' },
      { id: 'db-indexing-explain', label: 'B-Tree indexing & EXPLAIN ANALYZE' },
      { id: 'db-acid-locks', label: 'ACID transactions, isolation levels & row locks (SELECT FOR UPDATE)' },
      { id: 'db-prisma', label: 'Prisma ORM: schema modeling, relations, $transaction & preventing N+1' },
      { id: 'db-redis-cache', label: 'Redis: Cache-Aside pattern, TTL expiry & session/token storage' },
      { id: 'db-redis-locks-ratelimit', label: 'Redis: distributed locks (NX/EX) & sliding-window rate limiting' },
    ],
  },
  {
    id: 'domain-5-cloud-devops',
    number: 5,
    title: '5. Cloud, DevOps & Testing',
    category: 'Cloud/DevOps',
    targetPhaseAndDepth:
      'Month 2 (Git/Vercel/Postman) → Month 3–4 (Docker, CI/CD, AWS, Vitest, Playwright)',
    rawDescription:
      'Git/GitHub: feature branches, rebase/merge, Pull Requests, clean commit hygiene. Linux CLI & Networking: SSH, permissions, systemd/PM2, logs, ports, DNS, HTTPS/TLS, Nginx reverse proxy. Containers: Dockerfile (multi-stage builds), Docker Compose (App + Postgres + Redis). CI/CD: GitHub Actions (automated lint, test, build, deploy). Cloud: Vercel (frontend), AWS Core (EC2, RDS, S3 presigned URLs, IAM least-privilege roles, Security Groups). Testing: Postman collections, Vitest (unit + Supertest API integration tests), Playwright (critical E2E flow).',
    topics: [
      { id: 'ops-git', label: 'Git/GitHub: feature branches, rebase/merge, PRs & clean commit hygiene' },
      { id: 'ops-linux-nginx', label: 'Linux CLI & Networking: SSH, permissions, systemd/PM2, logs, ports, DNS, HTTPS/TLS, Nginx' },
      { id: 'ops-docker', label: 'Containers: Dockerfile (multi-stage builds) & Docker Compose (App + Postgres + Redis)' },
      { id: 'ops-cicd', label: 'CI/CD: GitHub Actions (automated lint, test, build, deploy)' },
      { id: 'ops-vercel-aws', label: 'Cloud: Vercel & AWS Core (EC2, RDS, S3 presigned URLs, IAM least-privilege, Security Groups)' },
      { id: 'ops-testing', label: 'Testing: Postman collections, Vitest (+ Supertest) & Playwright E2E' },
    ],
  },
  {
    id: 'domain-6-genai',
    number: 6,
    title: '6. Applied GenAI & Modern Tooling',
    category: 'AI',
    targetPhaseAndDepth: 'Month 4 (Integrated inside Project 2 Flagship)',
    rawDescription:
      'Tier 1: Gemini/OpenAI/Claude APIs, Vercel AI SDK, system prompts, Zod structured JSON outputs, tool/function calling. Tier 2: SSE streaming UI, timeouts, retries, rate limiting, token/cost logging, prompt-injection guardrails. Tier 3: RAG pipeline (document parsing, chunking strategy, embeddings, PostgreSQL pgvector similarity search, grounded citations). Bonus Differentiator: Building 1 lightweight MCP (Model Context Protocol) server exposing app tools. AI-Assisted Dev: Verified workflows with Claude Code / Cursor / GitHub Copilot.',
    topics: [
      { id: 'ai-tier1', label: 'Tier 1: Gemini/OpenAI/Claude APIs, Vercel AI SDK, system prompts, Zod JSON, tool calling' },
      { id: 'ai-tier2', label: 'Tier 2: SSE streaming UI, timeouts, retries, rate limiting, token/cost logging, prompt-injection guardrails' },
      { id: 'ai-tier3', label: 'Tier 3: RAG pipeline (parsing, chunking, embeddings, pgvector search, grounded citations)' },
      { id: 'ai-mcp', label: 'Bonus Differentiator: 1 lightweight MCP (Model Context Protocol) server' },
      { id: 'ai-assisted-dev', label: 'AI-Assisted Dev: Verified workflows with Claude Code / Cursor / GitHub Copilot' },
    ],
  },
  {
    id: 'domain-7-dsa',
    number: 7,
    title: '7. Java + DSA (Constant Daily Core)',
    category: 'DSA',
    targetPhaseAndDepth:
      'Daily from Week 1 → Graduation (100–120 solved by Month 6; 220–250+ by Month 12)',
    rawDescription:
      'Core Java for DSA: syntax, OOP, Strings/StringBuilder, Collections (ArrayList, LinkedList, HashMap, HashSet, TreeMap, Stack, Queue, Deque, PriorityQueue, Comparator). Curated Sheet (NeetCode 150 → Striver SDE, target 200–250 problems): Arrays & Hashing, Two Pointers, Sliding Window, Binary Search, Linked Lists, Stacks & Queues, Trees & BST, Recursion & Backtracking, Heaps, Greedy, Graphs (BFS/DFS, Topo Sort, Dijkstra, Union-Find), 1D/2D Dynamic Programming. Weekly LeetCode contests (target public rating 1600+).',
    topics: [
      { id: 'dsa-java-core', label: 'Core Java for DSA: syntax, OOP, Strings/StringBuilder & Collections' },
      { id: 'dsa-arrays-hashing', label: 'Arrays & Hashing' },
      { id: 'dsa-two-pointers', label: 'Two Pointers & Sliding Window' },
      { id: 'dsa-binary-search', label: 'Binary Search' },
      { id: 'dsa-linked-lists', label: 'Linked Lists, Stacks & Queues' },
      { id: 'dsa-trees-bst', label: 'Trees & BST' },
      { id: 'dsa-recursion-bt', label: 'Recursion & Backtracking' },
      { id: 'dsa-heaps-greedy', label: 'Heaps & Greedy' },
      { id: 'dsa-graphs', label: 'Graphs (BFS/DFS, Topo Sort, Dijkstra, Union-Find)' },
      { id: 'dsa-dp', label: '1D/2D Dynamic Programming' },
      { id: 'dsa-contests', label: 'Weekly LeetCode contests (target public rating 1600+)' },
    ],
  },
  {
    id: 'domain-8-core-cs',
    number: 8,
    title: '8. Core CS & LLD (Constant Core)',
    category: 'Core CS',
    targetPhaseAndDepth:
      'Wave 1 (Months 1–3: SQL/HTTP/OOP) → Wave 2 (Months 4–6: OS/CN/DBMS/LLD)',
    rawDescription:
      'DBMS: ACID, normalization (1NF–BCNF), indexing, transactions, locks. Computer Networks: URL lifecycle, DNS, TCP 3-way handshake, TCP vs UDP, HTTP/HTTPS/TLS, REST vs WebSockets vs SSE, CORS, Cookies/Sessions. Operating Systems: processes vs threads, concurrency/mutex/semaphores, deadlocks, scheduling, stack vs heap, virtual memory/paging. OOP & LLD: SOLID principles, design patterns (Strategy, Factory, Observer, Singleton), clean schema/API design, machine coding basics.',
    topics: [
      { id: 'cs-dbms', label: 'DBMS: ACID, normalization (1NF–BCNF), indexing, transactions & locks' },
      { id: 'cs-cn-basics', label: 'Computer Networks: URL lifecycle, DNS, TCP 3-way handshake & TCP vs UDP' },
      { id: 'cs-cn-web', label: 'Computer Networks: HTTP/HTTPS/TLS, REST vs WebSockets vs SSE, CORS, Cookies/Sessions' },
      { id: 'cs-os-concurrency', label: 'Operating Systems: processes vs threads, mutex/semaphores & deadlocks' },
      { id: 'cs-os-memory', label: 'Operating Systems: scheduling, stack vs heap & virtual memory/paging' },
      { id: 'cs-lld', label: 'OOP & LLD: SOLID, patterns (Strategy, Factory, Observer, Singleton), clean schema/API & machine coding' },
    ],
  },
  {
    id: 'domain-9-locked',
    number: 9,
    title: '9. LOCKED PHASE 2 MODULES (DO NOT START UNTIL MONTH 7)',
    category: 'LOCKED',
    targetPhaseAndDepth: 'Strictly Parked Until Month 7 (Post-Internship Prep)',
    rawDescription:
      'Core Java Internals (HashMap internals, Streams/Lambdas, JVM memory, basic multithreading), Spring Boot 3+ (IoC/DI, Spring MVC, Spring Data JPA/Hibernate, Spring Security JWT, JUnit 5, Mockito, Swagger, 1 deployed Java project), Redux Toolkit basics, Entry Cloud Cert (AZ-900 / AWS CP). Pre-Drive 4–6 Week Sprint: Quantitative Aptitude, Logical/Game Reasoning, Pseudocode/Automata Fix, Automated Spoken English (Versant/Cognizant).',
    topics: [
      { id: 'p2-java-internals', label: 'Core Java Internals (HashMap internals, Streams/Lambdas, JVM memory, basic multithreading)' },
      { id: 'p2-spring-boot', label: 'Spring Boot 3+ (IoC/DI, Spring MVC, Spring Data JPA/Hibernate, Spring Security JWT, JUnit 5, Mockito, Swagger, 1 deployed Java project)' },
      { id: 'p2-redux-cert', label: 'Redux Toolkit basics & Entry Cloud Cert (AZ-900 / AWS CP)' },
      { id: 'p2-aptitude-sprint', label: 'Pre-Drive 4–6 Week Sprint: Quantitative Aptitude, Logical/Game Reasoning, Pseudocode/Automata Fix, Automated Spoken English (Versant/Cognizant)' },
    ],
    locked: true,
  },
]

export const MACRO_EXECUTION_MAP: MacroMonth[] = [
  {
    month: 'Month 1 (Weeks 1–4)',
    primaryLearningAndBuildFocus:
      'JS Async, TypeScript, React, Tailwind/Shadcn, Forms/Zod, Next.js App Router, TanStack Query, Zustand, Node/Express, Raw SQL & PostgreSQL Basics',
    javaDsaMilestone:
      'Weeks 1–2: Core Java + Collections; Weeks 3–4: 25–30 problems (Arrays, Hashing, Two Pointers, Sliding Window)',
    coreCsAndCommFocus:
      'HTTP/REST lifecycle, CORS, SQL JOINs/GROUP BY, daily 10-min English code walkthrough',
    concreteDeliverable:
      'Month-1 mini API + UI sandbox exercises; clean GitHub commits; Project 1 schema & wireframes ready',
  },
  {
    month: 'Month 2 (Weeks 5–8)',
    primaryLearningAndBuildFocus:
      'Prisma ORM, JWT + Refresh Tokens, OAuth 2.0, RBAC, Postman testing, live deployment → BUILD & SHIP PROJECT 1 (3–4 Weeks Hard Cap)',
    javaDsaMilestone:
      '30–35 problems (Binary Search, Linked Lists, Stacks & Queues); total ~60 solved',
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
      '25–30 problems (Graphs + 1D DP basics + revision of missed Mediums); total ~145–150 solved',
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
      'Non-negotiable first block or fixed daily slot. Weeks 1–2 learn Java/Collections cleanly; Weeks 3–4 solve 2 curated problems/day using the 20-minute no-AI struggle rule.',
  },
  {
    block: 'B',
    title: 'Block B — Main Full-Stack Track',
    duration: '2 hrs 15 min',
    description:
      'Hands-on coding over passive video watching (max 30% reading/docs, 70% writing and debugging real code).',
  },
  {
    block: 'C',
    title: 'Block C — Core CS + Communication + Git',
    duration: '30 min',
    description:
      "20 mins targeted Core CS concept + 10 mins explaining today's code or logic out loud in English + pushing clean atomic commits to GitHub.",
  },
]

export const WEEK_METADATA: WeekMeta[] = [
  {
    weekNumber: 1,
    title: 'WEEK 1: Modern JavaScript Internals, TypeScript Foundations & Core Java Setup',
    goal: 'Eliminate JS async confusion, gain strict TypeScript confidence, set up Java for DSA, and lock in Git + HTTP fundamentals.',
    dayStart: 1,
    dayEnd: 7,
  },
  {
    weekNumber: 2,
    title: 'WEEK 2: React Core (TypeScript), Tailwind/Shadcn UI, Forms/Zod & Java Collections',
    goal: 'Write clean, strongly-typed React UIs with modern styling, strict form validation, and master Java Collections so DSA starts at full speed in Week 3.',
    dayStart: 8,
    dayEnd: 14,
  },
  {
    weekNumber: 3,
    title: 'WEEK 3: Next.js App Router, TanStack Query, Zustand & DSA Phase 1 (Arrays & Hashing)',
    goal: 'Master modern Next.js architecture and server-state caching while kicking off daily NeetCode 150 Java DSA with the strict 20-minute no-AI rule.',
    dayStart: 15,
    dayEnd: 21,
  },
  {
    weekNumber: 4,
    title: 'WEEK 4: Node.js, Express Architecture, Raw SQL & PostgreSQL + DSA Phase 2 (Two Pointers & Sliding Window)',
    goal: 'Build clean, modular, validated Express APIs backed by real PostgreSQL tables and raw SQL—ready to launch Project 1 on Day 29 (Month 2, Week 5).',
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
    mainStackTopics:
      'JS Internals: Execution context, Call Stack, Lexical Scope, Closures, Hoisting, let/const vs var, this keyword & arrow functions',
    javaDsaTopics:
      'Install JDK 17/21 + IntelliJ/VS Code; Java syntax, primitive types, loops, conditionals, functions, fast Scanner/BufferedReader I/O',
    coreCsAndComm:
      'Core CS: How the browser runs JS (V8 engine basics). Comm: Explain closures out loud in 2 mins.',
    dailyProof: 'Push 5 closure/scope exercises to GitHub repo month1-foundations',
    tasks: [
      {
        id: 'd1-a1',
        block: 'A',
        category: 'DSA',
        title: 'Install JDK 17/21 + IntelliJ/VS Code; practice Java syntax, primitives, loops, conditionals, functions & fast Scanner/BufferedReader I/O',
      },
      {
        id: 'd1-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'Master JS Internals: Execution context, Call Stack, Lexical Scope, Closures, Hoisting, let/const vs var, this keyword & arrow functions',
      },
      {
        id: 'd1-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Study how the browser runs JS (V8 engine basics)',
      },
      {
        id: 'd1-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain closures out loud in 2 mins',
      },
      {
        id: 'd1-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Push 5 closure/scope exercises to GitHub repo month1-foundations',
      },
    ],
  },
  {
    dayNumber: 2,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    mainStackTopics:
      'Async JS Deep Dive: Event Loop, Callbacks, Microtask Queue vs Macrotask Queue, Promises (chaining, .catch, .finally), Promise.all / allSettled / race',
    javaDsaTopics:
      'Java OOP Core: Classes, Objects, Constructors, Encapsulation, static, final, Pass-by-Value in Java',
    coreCsAndComm:
      'Core CS: Browser URL-to-Page Lifecycle (DNS → TCP → HTTP). Comm: Trace an event-loop output puzzle aloud.',
    dailyProof: 'Write a custom retryFetch() utility with timeout & error handling',
    tasks: [
      {
        id: 'd2-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java OOP Core: Classes, Objects, Constructors, Encapsulation, static, final & Pass-by-Value in Java',
      },
      {
        id: 'd2-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'Async JS Deep Dive: Event Loop, Callbacks, Microtask vs Macrotask Queue, Promises (.catch, .finally), Promise.all / allSettled / race',
      },
      {
        id: 'd2-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Browser URL-to-Page Lifecycle (DNS → TCP → HTTP)',
      },
      {
        id: 'd2-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Trace an event-loop output puzzle aloud',
      },
      {
        id: 'd2-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title: 'Write a custom retryFetch() utility with timeout & error handling',
      },
    ],
  },
  {
    dayNumber: 3,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    mainStackTopics:
      'Async/Await & Modern ES6+: try/catch error propagation, destructuring, spread/rest, optional chaining, map/filter/reduce, ES Modules (import/export)',
    javaDsaTopics:
      'Java OOP Part 2: Inheritance, Polymorphism (Overloading vs Overriding), Abstract Classes vs Interfaces',
    coreCsAndComm:
      'Core CS: HTTP Request/Response anatomy, Methods (GET/POST/PUT/PATCH/DELETE), Status Codes (2xx/4xx/5xx). Comm: Explain async/await vs Promises aloud.',
    dailyProof:
      'Build a small Node CLI script fetching a public API with parallel Promise.all + clean error handling',
    tasks: [
      {
        id: 'd3-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java OOP Part 2: Inheritance, Polymorphism (Overloading vs Overriding), Abstract Classes vs Interfaces',
      },
      {
        id: 'd3-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'Async/Await & Modern ES6+: try/catch error propagation, destructuring, spread/rest, optional chaining, map/filter/reduce, ES Modules',
      },
      {
        id: 'd3-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: HTTP Request/Response anatomy, Methods (GET/POST/PUT/PATCH/DELETE), Status Codes (2xx/4xx/5xx)',
      },
      {
        id: 'd3-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain async/await vs Promises aloud',
      },
      {
        id: 'd3-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title: 'Build a small Node CLI script fetching a public API with parallel Promise.all + clean error handling',
      },
    ],
  },
  {
    dayNumber: 4,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    mainStackTopics:
      'TypeScript Foundations: Setup (tsconfig.json, strict: true), primitive types, arrays, tuples, unknown vs any, union & intersection types, literal types',
    javaDsaTopics:
      'Java Arrays & Strings: 1D/2D arrays, String immutability, StringBuilder, common string methods, char manipulation',
    coreCsAndComm:
      'Core CS: Stack vs Heap Memory (how Java & JS store primitives vs object references). Comm: Explain unknown vs any aloud.',
    dailyProof: 'Convert Day 2–3 JS utilities into strict TypeScript with zero any errors',
    tasks: [
      {
        id: 'd4-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Arrays & Strings: 1D/2D arrays, String immutability, StringBuilder, common string methods & char manipulation',
      },
      {
        id: 'd4-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'TypeScript Foundations: tsconfig.json (strict: true), primitives, arrays, tuples, unknown vs any, union/intersection & literal types',
      },
      {
        id: 'd4-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Stack vs Heap Memory (how Java & JS store primitives vs object references)',
      },
      {
        id: 'd4-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain unknown vs any aloud',
      },
      {
        id: 'd4-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title: 'Convert Day 2–3 JS utilities into strict TypeScript with zero any errors',
      },
    ],
  },
  {
    dayNumber: 5,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    mainStackTopics:
      'TypeScript Objects & Functions: interface vs type, optional/readonly properties, function signatures, type narrowing (typeof, in, discriminated unions)',
    javaDsaTopics:
      'Java Recursion Basics: Base case, call stack tracing, dry-running factorial/Fibonacci/palindrome/array sum',
    coreCsAndComm:
      'Core CS: REST API conventions (resource naming, idempotency, headers vs query params vs body). Comm: Narrate a recursive call tree aloud.',
    dailyProof: 'Model a strict TypeScript domain file (Users, Orders, APIResponse discriminated union)',
    tasks: [
      {
        id: 'd5-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Recursion Basics: Base case, call stack tracing, dry-running factorial/Fibonacci/palindrome/array sum',
      },
      {
        id: 'd5-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'TypeScript Objects & Functions: interface vs type, optional/readonly properties, function signatures & type narrowing (typeof, in, discriminated unions)',
      },
      {
        id: 'd5-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: REST API conventions (resource naming, idempotency, headers vs query params vs body)',
      },
      {
        id: 'd5-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Narrate a recursive call tree aloud',
      },
      {
        id: 'd5-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title: 'Model a strict TypeScript domain file (Users, Orders, APIResponse discriminated union)',
      },
    ],
  },
  {
    dayNumber: 6,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    mainStackTopics:
      'TypeScript Generics & Utility Types: Generic functions/interfaces (ApiResponse<T>), keyof, Partial, Pick, Omit, Record, ReturnType',
    javaDsaTopics:
      'Big-O Time & Space Complexity: O(1), O(log N), O(N), O(N log N), O(N^2), analyzing loops & recursion, constraint-to-complexity math (N <= 10^5)',
    coreCsAndComm:
      'Core CS: Git Hygiene (branching, staging, atomic commits, pull requests, .gitignore). Comm: Explain how to pick O(N) vs O(N^2) from constraints.',
    dailyProof: 'Build a typed generic CacheStore<T> class in TypeScript + clean PR merge',
    tasks: [
      {
        id: 'd6-a1',
        block: 'A',
        category: 'DSA',
        title: 'Big-O Time & Space Complexity: O(1), O(log N), O(N), O(N log N), O(N^2), loop/recursion analysis & constraint math (N <= 10^5)',
      },
      {
        id: 'd6-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'TypeScript Generics & Utility Types: Generic functions/interfaces (ApiResponse<T>), keyof, Partial, Pick, Omit, Record, ReturnType',
      },
      {
        id: 'd6-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Git Hygiene (branching, staging, atomic commits, pull requests, .gitignore)',
      },
      {
        id: 'd6-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain how to pick O(N) vs O(N^2) from constraints',
      },
      {
        id: 'd6-p1',
        block: 'PROOF',
        category: 'JS/TS',
        title: 'Build a typed generic CacheStore<T> class in TypeScript + clean PR merge',
      },
    ],
  },
  {
    dayNumber: 7,
    weekNumber: 1,
    weekTitle: WEEK_METADATA[0].title,
    weekGoal: WEEK_METADATA[0].goal,
    mainStackTopics:
      'Week 1 Review & Mini-Build: Build a strict TypeScript CLI Task/Expense processor (filter, aggregate, save JSON) without AI autocomplete',
    javaDsaTopics:
      'Week 1 Java Audit: Solve 5 basic Java array/string/recursion warm-ups cold on LeetCode/GFG',
    coreCsAndComm:
      'Record a 2-min English walkthrough explaining your TypeScript generics + Event Loop; log Week 1 metrics',
    dailyProof: 'Clean GitHub repo + Week 1 self-scorecard completed',
    tasks: [
      {
        id: 'd7-a1',
        block: 'A',
        category: 'DSA',
        title: 'Week 1 Java Audit: Solve 5 basic Java array/string/recursion warm-ups cold on LeetCode/GFG',
      },
      {
        id: 'd7-b1',
        block: 'B',
        category: 'JS/TS',
        title: 'Week 1 Mini-Build: Strict TypeScript CLI Task/Expense processor (filter, aggregate, save JSON) without AI autocomplete',
      },
      {
        id: 'd7-c1',
        block: 'C',
        category: 'Comm',
        title: 'Record a 2-min English walkthrough explaining TypeScript generics + Event Loop; log Week 1 metrics',
      },
      {
        id: 'd7-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Clean GitHub repo + Week 1 self-scorecard completed',
      },
    ],
  },

  // WEEK 2
  {
    dayNumber: 8,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'React + TypeScript Core: Component composition, JSX/TSX, typing props/children/events, useState batching & functional updates, keys & list rendering',
    javaDsaTopics:
      'Java Collections Part 1: ArrayList, LinkedList, Collections.sort, Arrays.sort, Wrapper classes & Autoboxing',
    coreCsAndComm:
      'Core CS: Virtual DOM, reconciliation & why array index keys break stateful lists. Comm: Explain component lifting-state aloud.',
    dailyProof: 'Scaffold Vite React+TS sandbox; build a filterable typed data list with clean state',
    tasks: [
      {
        id: 'd8-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Collections Part 1: ArrayList, LinkedList, Collections.sort, Arrays.sort, Wrapper classes & Autoboxing',
      },
      {
        id: 'd8-b1',
        block: 'B',
        category: 'Frontend',
        title: 'React + TypeScript Core: Component composition, JSX/TSX, typing props/children/events, useState batching & functional updates, keys & list rendering',
      },
      {
        id: 'd8-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Virtual DOM, reconciliation & why array index keys break stateful lists',
      },
      {
        id: 'd8-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain component lifting-state aloud',
      },
      {
        id: 'd8-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Scaffold Vite React+TS sandbox; build a filterable typed data list with clean state',
      },
    ],
  },
  {
    dayNumber: 9,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'React Effects & Lifecycle: useEffect dependency arrays, cleanup functions, fixing stale closures & fetch race conditions (AbortController), useRef',
    javaDsaTopics:
      'Java Collections Part 2: HashMap, HashSet, LinkedHashMap, getOrDefault, computeIfAbsent, iterating entries cleanly',
    coreCsAndComm:
      'Core CS: CORS (Preflight OPTIONS requests, why browsers block cross-origin APIs). Comm: Explain an AbortController fix aloud.',
    dailyProof:
      'Build a debounced search component calling an API with proper cleanup & loading/error UI',
    tasks: [
      {
        id: 'd9-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Collections Part 2: HashMap, HashSet, LinkedHashMap, getOrDefault, computeIfAbsent & iterating entries cleanly',
      },
      {
        id: 'd9-b1',
        block: 'B',
        category: 'Frontend',
        title: 'React Effects & Lifecycle: useEffect dependency arrays, cleanup functions, stale closures, AbortController race-condition fixes & useRef',
      },
      {
        id: 'd9-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: CORS (Preflight OPTIONS requests & why browsers block cross-origin APIs)',
      },
      {
        id: 'd9-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain an AbortController fix aloud',
      },
      {
        id: 'd9-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Build a debounced search component calling an API with proper cleanup & loading/error UI',
      },
    ],
  },
  {
    dayNumber: 10,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'Custom Hooks & Performance Hygiene: Writing reusable custom hooks (useDebounce, useLocalStorage), useMemo & useCallback (when NOT to overuse), Error Boundaries',
    javaDsaTopics:
      'Java Collections Part 3: Stack, ArrayDeque (preferred stack/queue), Queue, PriorityQueue (Min-Heap & Max-Heap)',
    coreCsAndComm:
      'Core CS: OOP SOLID Principles (Single Responsibility & Open/Closed with real code examples). Comm: Explain custom hooks aloud.',
    dailyProof: 'Refactor Day 9 search + theme toggle into clean custom hooks',
    tasks: [
      {
        id: 'd10-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Collections Part 3: Stack, ArrayDeque (preferred stack/queue), Queue & PriorityQueue (Min-Heap & Max-Heap)',
      },
      {
        id: 'd10-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Custom Hooks & Performance Hygiene: useDebounce, useLocalStorage, useMemo/useCallback (when NOT to overuse) & Error Boundaries',
      },
      {
        id: 'd10-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: OOP SOLID Principles (Single Responsibility & Open/Closed with real code examples)',
      },
      {
        id: 'd10-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain custom hooks aloud',
      },
      {
        id: 'd10-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Refactor Day 9 search + theme toggle into clean custom hooks',
      },
    ],
  },
  {
    dayNumber: 11,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'Tailwind CSS & Shadcn UI: Utility-first responsive layout (Flexbox/Grid, breakpoints, spacing scale), setting up Shadcn UI + Radix primitives (Dialog, Table, Dropdown, Toast)',
    javaDsaTopics:
      'Java Comparators & Sorting: Comparable vs Comparator, lambda sorting of custom objects & 2D arrays, TreeMap/TreeSet basics',
    coreCsAndComm:
      'Core CS: Semantic HTML & Accessibility basics (keyboard navigation, ARIA via Radix). Comm: Explain responsive grid patterns aloud.',
    dailyProof:
      'Build a clean, minimalist SaaS dashboard shell (Sidebar + Header + Responsive Cards + Modal)',
    tasks: [
      {
        id: 'd11-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Comparators & Sorting: Comparable vs Comparator, lambda sorting of custom objects & 2D arrays, TreeMap/TreeSet basics',
      },
      {
        id: 'd11-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Tailwind CSS & Shadcn UI: Flexbox/Grid, breakpoints, spacing scale & Shadcn UI + Radix primitives (Dialog, Table, Dropdown, Toast)',
      },
      {
        id: 'd11-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Semantic HTML & Accessibility basics (keyboard navigation, ARIA via Radix)',
      },
      {
        id: 'd11-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain responsive grid patterns aloud',
      },
      {
        id: 'd11-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Build a clean, minimalist SaaS dashboard shell (Sidebar + Header + Responsive Cards + Modal)',
      },
    ],
  },
  {
    dayNumber: 12,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'Zod Schema Validation: Defining schemas (z.object, .string(), .email(), .refine()), z.infer<typeof schema>, safeParse vs parse, reusable shared validation',
    javaDsaTopics:
      'Java Collections Drill: Implement frequency counting, grouping anagrams, Top-K elements with PriorityQueue, custom interval sorting',
    coreCsAndComm:
      'Core CS: Client-side vs Server-side validation (why client validation alone is never security). Comm: Walk through a Zod schema aloud.',
    dailyProof: 'Write a reusable schemas/ module validating signup, login, and multi-field resource forms',
    tasks: [
      {
        id: 'd12-a1',
        block: 'A',
        category: 'DSA',
        title: 'Java Collections Drill: Frequency counting, grouping anagrams, Top-K elements with PriorityQueue & custom interval sorting',
      },
      {
        id: 'd12-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Zod Schema Validation: z.object, .string(), .email(), .refine(), z.infer<typeof schema>, safeParse vs parse & shared validation',
      },
      {
        id: 'd12-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Client-side vs Server-side validation (why client validation alone is never security)',
      },
      {
        id: 'd12-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Walk through a Zod schema aloud',
      },
      {
        id: 'd12-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Write a reusable schemas/ module validating signup, login, and multi-field resource forms',
      },
    ],
  },
  {
    dayNumber: 13,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'React Hook Form + Zod Integration: useForm, zodResolver, field-level errors, submitting/disabled states, multi-step or dynamic form arrays, toast feedback',
    javaDsaTopics:
      'Pre-DSA Diagnostic: Solve 4 Easy LeetCode problems cold in Java (Two Sum, Valid Anagram, Contains Duplicate, Valid Palindrome) using 20-min rule',
    coreCsAndComm:
      'Core CS: Debugging Practice — intentionally break 3 React state/form bugs and isolate them via React DevTools & Console. Comm: Explain root cause aloud.',
    dailyProof:
      'Complete a polished Shadcn + React Hook Form + Zod modal form with real error/loading states',
    tasks: [
      {
        id: 'd13-a1',
        block: 'A',
        category: 'DSA',
        title: 'Pre-DSA Diagnostic: Solve 4 Easy LeetCode problems cold in Java (Two Sum, Valid Anagram, Contains Duplicate, Valid Palindrome) using 20-min rule',
      },
      {
        id: 'd13-b1',
        block: 'B',
        category: 'Frontend',
        title: 'React Hook Form + Zod Integration: useForm, zodResolver, field-level errors, submitting/disabled states, dynamic form arrays & toast feedback',
      },
      {
        id: 'd13-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Debugging Practice — intentionally break 3 React state/form bugs and isolate them via React DevTools & Console',
      },
      {
        id: 'd13-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain root cause aloud',
      },
      {
        id: 'd13-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Complete a polished Shadcn + React Hook Form + Zod modal form with real error/loading states',
      },
    ],
  },
  {
    dayNumber: 14,
    weekNumber: 2,
    weekTitle: WEEK_METADATA[1].title,
    weekGoal: WEEK_METADATA[1].goal,
    mainStackTopics:
      'Week 2 Review & Mini-Build: Connect your Week 2 Dashboard Shell + Debounced Search + Shadcn Modal Form + Local persistence into one clean interactive UI',
    javaDsaTopics:
      'Week 2 Java Audit: Timed 45-min mini-test of 3 Easy Java Collections problems (no hints, no AI)',
    coreCsAndComm:
      'Record a 2-min English demo of your UI & explain how React Hook Form + Zod prevent bad payloads',
    dailyProof: 'Push Week 2 checkpoint commit + verify LeetCode profile link is public',
    tasks: [
      {
        id: 'd14-a1',
        block: 'A',
        category: 'DSA',
        title: 'Week 2 Java Audit: Timed 45-min mini-test of 3 Easy Java Collections problems (no hints, no AI)',
      },
      {
        id: 'd14-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Week 2 Mini-Build: Connect Dashboard Shell + Debounced Search + Shadcn Modal Form + Local persistence into one clean interactive UI',
      },
      {
        id: 'd14-c1',
        block: 'C',
        category: 'Comm',
        title: 'Record a 2-min English demo of your UI & explain how React Hook Form + Zod prevent bad payloads',
      },
      {
        id: 'd14-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Push Week 2 checkpoint commit + verify LeetCode profile link is public',
      },
    ],
  },

  // WEEK 3
  {
    dayNumber: 15,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'Next.js App Router Core: File-based routing, nested layout.tsx, dynamic routes ([id]), Route Groups (auth)/(dashboard), Link & useRouter',
    javaDsaTopics:
      'Arrays & Hashing (2 Qs): Group Anagrams (Med), Top K Frequent Elements (Med) — dry-run hash bucket & heap approaches',
    coreCsAndComm:
      'Core CS: Server-Side Rendering (SSR) vs Client-Side Rendering (CSR) vs SSG. Comm: Explain when to use SSR vs CSR aloud.',
    dailyProof:
      'Initialize Next.js + TypeScript + Tailwind + Shadcn starter with route groups & layouts',
    tasks: [
      {
        id: 'd15-a1',
        block: 'A',
        category: 'DSA',
        title: 'Arrays & Hashing (2 Qs): Group Anagrams (Med), Top K Frequent Elements (Med) — dry-run hash bucket & heap approaches',
      },
      {
        id: 'd15-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Next.js App Router Core: File-based routing, nested layout.tsx, dynamic routes ([id]), Route Groups (auth)/(dashboard), Link & useRouter',
      },
      {
        id: 'd15-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Server-Side Rendering (SSR) vs Client-Side Rendering (CSR) vs SSG',
      },
      {
        id: 'd15-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain when to use SSR vs CSR aloud',
      },
      {
        id: 'd15-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Initialize Next.js + TypeScript + Tailwind + Shadcn starter with route groups & layouts',
      },
    ],
  },
  {
    dayNumber: 16,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'Server vs Client Components: "use client" boundary rule, data fetching in Server Components, loading.tsx (Suspense streaming), error.tsx, not-found.tsx, SEO Metadata',
    javaDsaTopics:
      'Arrays & Hashing (2 Qs): Product of Array Except Self (Med), Valid Sudoku (Med) — O(1) extra space prefix/suffix',
    coreCsAndComm:
      'Core CS: Computer Networks — TCP 3-Way Handshake (SYN, SYN-ACK, ACK) & TCP vs UDP. Comm: Explain Server vs Client boundary aloud.',
    dailyProof:
      'Build a Next.js page with Server Component fetch, skeleton loading.tsx, and error.tsx fallback',
    tasks: [
      {
        id: 'd16-a1',
        block: 'A',
        category: 'DSA',
        title: 'Arrays & Hashing (2 Qs): Product of Array Except Self (Med), Valid Sudoku (Med) — O(1) extra space prefix/suffix',
      },
      {
        id: 'd16-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Server vs Client Components: "use client" boundary rule, Server Component fetching, loading.tsx, error.tsx, not-found.tsx & SEO Metadata',
      },
      {
        id: 'd16-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Computer Networks — TCP 3-Way Handshake (SYN, SYN-ACK, ACK) & TCP vs UDP',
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
        title: 'Build a Next.js page with Server Component fetch, skeleton loading.tsx, and error.tsx fallback',
      },
    ],
  },
  {
    dayNumber: 17,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'Next.js Route Handlers & Middleware: app/api/.../route.ts, reading params/headers/cookies, middleware.ts route protection concepts, environment variables (NEXT_PUBLIC_ vs server-only)',
    javaDsaTopics:
      'Arrays & Hashing (2 Qs): Encode and Decode Strings (Med), Longest Consecutive Sequence (Med)',
    coreCsAndComm:
      'Core CS: HTTPS & TLS Handshake basics (certificates, symmetric vs asymmetric encryption). Comm: Explain why secrets must never use NEXT_PUBLIC_.',
    dailyProof: 'Create 2 typed Next.js Route Handlers with Zod validation + env guard',
    tasks: [
      {
        id: 'd17-a1',
        block: 'A',
        category: 'DSA',
        title: 'Arrays & Hashing (2 Qs): Encode and Decode Strings (Med), Longest Consecutive Sequence (Med)',
      },
      {
        id: 'd17-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Next.js Route Handlers & Middleware: app/api/.../route.ts, params/headers/cookies, middleware.ts & NEXT_PUBLIC_ vs server-only env vars',
      },
      {
        id: 'd17-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: HTTPS & TLS Handshake basics (certificates, symmetric vs asymmetric encryption)',
      },
      {
        id: 'd17-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain why secrets must never use NEXT_PUBLIC_',
      },
      {
        id: 'd17-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Create 2 typed Next.js Route Handlers with Zod validation + env guard',
      },
    ],
  },
  {
    dayNumber: 18,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'TanStack Query Fundamentals: QueryClientProvider, useQuery (queryKey, staleTime, gcTime), automatic caching, background refetching, pagination & dependent queries',
    javaDsaTopics:
      "Prefix Sums & Subarrays (2 Qs): Subarray Sum Equals K (Med), Maximum Subarray / Kadane's (Med)",
    coreCsAndComm:
      'Core CS: Caching Fundamentals (cache hit/miss, staleness, invalidation). Comm: Explain why TanStack Query beats raw useEffect fetching.',
    dailyProof:
      'Wire a Next.js dashboard table to useQuery with search/filter query keys & skeleton states',
    tasks: [
      {
        id: 'd18-a1',
        block: 'A',
        category: 'DSA',
        title: "Prefix Sums & Subarrays (2 Qs): Subarray Sum Equals K (Med), Maximum Subarray / Kadane's (Med)",
      },
      {
        id: 'd18-b1',
        block: 'B',
        category: 'Frontend',
        title: 'TanStack Query Fundamentals: QueryClientProvider, useQuery (queryKey, staleTime, gcTime), caching, background refetching, pagination & dependent queries',
      },
      {
        id: 'd18-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Caching Fundamentals (cache hit/miss, staleness, invalidation)',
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
        title: 'Wire a Next.js dashboard table to useQuery with search/filter query keys & skeleton states',
      },
    ],
  },
  {
    dayNumber: 19,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'TanStack Mutations & Optimistic Updates: useMutation, queryClient.invalidateQueries, optimistic UI rollback on error, handling 401/500 responses cleanly',
    javaDsaTopics:
      'Matrix / Hashing Drills (2 Qs): Set Matrix Zeroes (Med), Spiral Matrix (Med)',
    coreCsAndComm:
      'Core CS: Cookies vs LocalStorage vs SessionStorage (XSS & CSRF basics). Comm: Walk through an optimistic update rollback aloud.',
    dailyProof:
      'Add Create/Update/Delete mutations with instant cache invalidation & error toasts',
    tasks: [
      {
        id: 'd19-a1',
        block: 'A',
        category: 'DSA',
        title: 'Matrix / Hashing Drills (2 Qs): Set Matrix Zeroes (Med), Spiral Matrix (Med)',
      },
      {
        id: 'd19-b1',
        block: 'B',
        category: 'Frontend',
        title: 'TanStack Mutations & Optimistic Updates: useMutation, queryClient.invalidateQueries, optimistic UI rollback & 401/500 error handling',
      },
      {
        id: 'd19-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Cookies vs LocalStorage vs SessionStorage (XSS & CSRF basics)',
      },
      {
        id: 'd19-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Walk through an optimistic update rollback aloud',
      },
      {
        id: 'd19-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Add Create/Update/Delete mutations with instant cache invalidation & error toasts',
      },
    ],
  },
  {
    dayNumber: 20,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'Zustand Global UI State: Creating typed stores, selectors to prevent unnecessary re-renders, separating Client UI state (Zustand) from Server state (TanStack Query), persist middleware',
    javaDsaTopics:
      'Timed Mixed Revision (2 Qs): Re-solve 2 previously missed Arrays/Hashing Mediums cold in 35 mins (strict no-AI)',
    coreCsAndComm:
      'Core CS: Browser DevTools Network Tab mastery (inspecting headers, payload, timing waterfall, CORS errors). Comm: Explain Zustand vs TanStack split aloud.',
    dailyProof:
      'Add Zustand store for sidebar/filter/modal state cleanly separated from TanStack server state',
    tasks: [
      {
        id: 'd20-a1',
        block: 'A',
        category: 'DSA',
        title: 'Timed Mixed Revision (2 Qs): Re-solve 2 previously missed Arrays/Hashing Mediums cold in 35 mins (strict no-AI)',
      },
      {
        id: 'd20-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Zustand Global UI State: Typed stores, selectors, separating Client UI state from Server state & persist middleware',
      },
      {
        id: 'd20-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Browser DevTools Network Tab mastery (headers, payload, timing waterfall, CORS errors)',
      },
      {
        id: 'd20-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain Zustand vs TanStack split aloud',
      },
      {
        id: 'd20-p1',
        block: 'PROOF',
        category: 'Frontend',
        title: 'Add Zustand store for sidebar/filter/modal state cleanly separated from TanStack server state',
      },
    ],
  },
  {
    dayNumber: 21,
    weekNumber: 3,
    weekTitle: WEEK_METADATA[2].title,
    weekGoal: WEEK_METADATA[2].goal,
    mainStackTopics:
      'Week 3 Review & Deployment: Deploy your Next.js + TanStack Query + Zustand + Shadcn practice app live on Vercel; fix any TypeScript/ESLint build warnings',
    javaDsaTopics:
      'Week 3 DSA Audit: Review all 12 Arrays/Hashing patterns in a personal pattern notes sheet; log time/space complexity',
    coreCsAndComm:
      'Record a 2-min English walkthrough of your live Vercel app + solve 1 unseen Easy-Med problem while narrating out loud',
    dailyProof: 'Live Vercel URL + 12+ NeetCode problems logged cleanly',
    tasks: [
      {
        id: 'd21-a1',
        block: 'A',
        category: 'DSA',
        title: 'Week 3 DSA Audit: Review all 12 Arrays/Hashing patterns in a personal pattern notes sheet; log time/space complexity',
      },
      {
        id: 'd21-b1',
        block: 'B',
        category: 'Frontend',
        title: 'Week 3 Deployment: Deploy Next.js + TanStack Query + Zustand + Shadcn practice app live on Vercel; fix any TS/ESLint warnings',
      },
      {
        id: 'd21-c1',
        block: 'C',
        category: 'Comm',
        title: 'Record a 2-min English walkthrough of live Vercel app + solve 1 unseen Easy-Med problem while narrating out loud',
      },
      {
        id: 'd21-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Live Vercel URL + 12+ NeetCode problems logged cleanly',
      },
    ],
  },

  // WEEK 4
  {
    dayNumber: 22,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'Node.js & Express Architecture: Node event-driven I/O, Express + TypeScript setup (tsx), layered folder structure (routes → controllers → services), dotenv, CORS, Helmet, Pino/Morgan logging',
    javaDsaTopics:
      'Two Pointers (2 Qs): Two Sum II — Input Array Is Sorted (Med), 3Sum (Med)',
    coreCsAndComm:
      'Core CS: REST vs WebSockets vs SSE (when to use each). Comm: Explain layered backend architecture aloud.',
    dailyProof:
      'Scaffold a clean Express + TS backend template with /health route & structured logging',
    tasks: [
      {
        id: 'd22-a1',
        block: 'A',
        category: 'DSA',
        title: 'Two Pointers (2 Qs): Two Sum II — Input Array Is Sorted (Med), 3Sum (Med)',
      },
      {
        id: 'd22-b1',
        block: 'B',
        category: 'Backend',
        title: 'Node.js & Express Architecture: Event-driven I/O, Express + TS (tsx), layered structure (routes → controllers → services), dotenv, CORS, Helmet, Pino/Morgan',
      },
      {
        id: 'd22-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: REST vs WebSockets vs SSE (when to use each)',
      },
      {
        id: 'd22-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain layered backend architecture aloud',
      },
      {
        id: 'd22-p1',
        block: 'PROOF',
        category: 'Backend',
        title: 'Scaffold a clean Express + TS backend template with /health route & structured logging',
      },
    ],
  },
  {
    dayNumber: 23,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'Express Middleware & Global Error Handling: Request lifecycle, custom async error wrapper, centralized errorHandler middleware, custom AppError class (400/401/403/404/409/500), Zod validation middleware',
    javaDsaTopics:
      'Two Pointers (2 Qs): Container With Most Water (Med), Trapping Rain Water (Hard — trace two-pointer optimization)',
    coreCsAndComm:
      'Core CS: Idempotency in HTTP APIs (why retrying a POST payment needs an idempotency key). Comm: Explain centralized error handling aloud.',
    dailyProof:
      'Build Zod validation middleware + global error handler; test 400/404/500 edge cases in Postman',
    tasks: [
      {
        id: 'd23-a1',
        block: 'A',
        category: 'DSA',
        title: 'Two Pointers (2 Qs): Container With Most Water (Med), Trapping Rain Water (Hard — trace two-pointer optimization)',
      },
      {
        id: 'd23-b1',
        block: 'B',
        category: 'Backend',
        title: 'Express Middleware & Global Error Handling: Request lifecycle, async error wrapper, errorHandler middleware, AppError class (400/401/403/404/409/500) & Zod middleware',
      },
      {
        id: 'd23-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Idempotency in HTTP APIs (why retrying a POST payment needs an idempotency key)',
      },
      {
        id: 'd23-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain centralized error handling aloud',
      },
      {
        id: 'd23-p1',
        block: 'PROOF',
        category: 'Backend',
        title: 'Build Zod validation middleware + global error handler; test 400/404/500 edge cases in Postman',
      },
    ],
  },
  {
    dayNumber: 24,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'PostgreSQL Setup & SQL Fundamentals: Install PostgreSQL locally (or Neon/Supabase Postgres), psql/pgAdmin basics, DDL (CREATE TABLE, data types, PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK), CRUD (INSERT/SELECT/UPDATE/DELETE)',
    javaDsaTopics:
      'Sliding Window (2 Qs): Best Time to Buy and Sell Stock (Easy), Longest Substring Without Repeating Characters (Med)',
    coreCsAndComm:
      'Core CS: DBMS Normalization (1NF, 2NF, 3NF) & why relational beats NoSQL for structured data. Comm: Explain foreign key constraints aloud.',
    dailyProof: 'Design and create 3 linked tables (users, projects, tasks) in PostgreSQL via raw SQL',
    tasks: [
      {
        id: 'd24-a1',
        block: 'A',
        category: 'DSA',
        title: 'Sliding Window (2 Qs): Best Time to Buy and Sell Stock (Easy), Longest Substring Without Repeating Characters (Med)',
      },
      {
        id: 'd24-b1',
        block: 'B',
        category: 'Database',
        title: 'PostgreSQL Setup & SQL Fundamentals: psql/pgAdmin, DDL (CREATE TABLE, PK, FK, UNIQUE, NOT NULL, CHECK) & CRUD (INSERT/SELECT/UPDATE/DELETE)',
      },
      {
        id: 'd24-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: DBMS Normalization (1NF, 2NF, 3NF) & why relational beats NoSQL for structured data',
      },
      {
        id: 'd24-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain foreign key constraints aloud',
      },
      {
        id: 'd24-p1',
        block: 'PROOF',
        category: 'Database',
        title: 'Design and create 3 linked tables (users, projects, tasks) in PostgreSQL via raw SQL',
      },
    ],
  },
  {
    dayNumber: 25,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'Intermediate Raw SQL (JOINs & Aggregations): INNER JOIN, LEFT JOIN, RIGHT JOIN, SELF JOIN, fixing duplicate rows in 1:N joins, GROUP BY, HAVING, ORDER BY, LIMIT/OFFSET pagination',
    javaDsaTopics:
      'Sliding Window (2 Qs): Longest Repeating Character Replacement (Med), Permutation in String (Med)',
    coreCsAndComm:
      'Core CS: ACID Properties explained using a real bank/payment transfer scenario. Comm: Explain WHERE vs HAVING aloud.',
    dailyProof:
      'Write and run 10 raw SQL reporting queries (joins + group by + pagination) on your Postgres tables',
    tasks: [
      {
        id: 'd25-a1',
        block: 'A',
        category: 'DSA',
        title: 'Sliding Window (2 Qs): Longest Repeating Character Replacement (Med), Permutation in String (Med)',
      },
      {
        id: 'd25-b1',
        block: 'B',
        category: 'Database',
        title: 'Intermediate Raw SQL: INNER/LEFT/RIGHT/SELF JOIN, fixing duplicate rows in 1:N joins, GROUP BY, HAVING, ORDER BY & LIMIT/OFFSET pagination',
      },
      {
        id: 'd25-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: ACID Properties explained using a real bank/payment transfer scenario',
      },
      {
        id: 'd25-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain WHERE vs HAVING aloud',
      },
      {
        id: 'd25-p1',
        block: 'PROOF',
        category: 'Database',
        title: 'Write and run 10 raw SQL reporting queries (joins + group by + pagination) on your Postgres tables',
      },
    ],
  },
  {
    dayNumber: 26,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'Advanced SQL Preview (Subqueries, CTEs & Indexes): WITH CTEs, correlated subqueries, Window Functions intro (ROW_NUMBER(), RANK(), DENSE_RANK()), B-Tree Index basics, running EXPLAIN ANALYZE',
    javaDsaTopics:
      'Sliding Window (2 Qs): Minimum Size Subarray Sum (Med), Minimum Window Substring (Hard — attempt 25m, study template)',
    coreCsAndComm:
      'Core CS: Database Indexing trade-offs (fast reads vs slower writes/storage overhead). Comm: Explain EXPLAIN ANALYZE output aloud.',
    dailyProof:
      'Solve 5 classic SQL interview queries (including 2nd highest salary / Top-N per group) in Postgres',
    tasks: [
      {
        id: 'd26-a1',
        block: 'A',
        category: 'DSA',
        title: 'Sliding Window (2 Qs): Minimum Size Subarray Sum (Med), Minimum Window Substring (Hard — attempt 25m, study template)',
      },
      {
        id: 'd26-b1',
        block: 'B',
        category: 'Database',
        title: 'Advanced SQL Preview: WITH CTEs, correlated subqueries, Window Functions (ROW_NUMBER(), RANK(), DENSE_RANK()), B-Tree Indexes & EXPLAIN ANALYZE',
      },
      {
        id: 'd26-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: Database Indexing trade-offs (fast reads vs slower writes/storage overhead)',
      },
      {
        id: 'd26-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain EXPLAIN ANALYZE output aloud',
      },
      {
        id: 'd26-p1',
        block: 'PROOF',
        category: 'Database',
        title: 'Solve 5 classic SQL interview queries (including 2nd highest salary / Top-N per group) in Postgres',
      },
    ],
  },
  {
    dayNumber: 27,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'Connecting Express + PostgreSQL + Postman Suite: Wire Express routes to Postgres (pg pool with parameterized queries to prevent SQL injection), build full CRUD + filtering + pagination, save a complete Postman collection',
    javaDsaTopics:
      'Timed DSA Checkpoint (2 Qs): 1 unseen Two Pointers + 1 unseen Sliding Window Medium in 45 mins cold (zero hints/AI)',
    coreCsAndComm:
      'Core CS: SQL Injection & Parameterized Queries. Comm: Explain how connection pooling works aloud.',
    dailyProof:
      'Working Express + Postgres REST API tested end-to-end via Postman collection committed to GitHub',
    tasks: [
      {
        id: 'd27-a1',
        block: 'A',
        category: 'DSA',
        title: 'Timed DSA Checkpoint (2 Qs): 1 unseen Two Pointers + 1 unseen Sliding Window Medium in 45 mins cold (zero hints/AI)',
      },
      {
        id: 'd27-b1',
        block: 'B',
        category: 'Backend',
        title: 'Express + PostgreSQL + Postman Suite: Wire Express routes to pg pool (parameterized queries), full CRUD + filtering + pagination & Postman collection',
      },
      {
        id: 'd27-c1',
        block: 'C',
        category: 'Core CS',
        title: 'Core CS: SQL Injection & Parameterized Queries',
      },
      {
        id: 'd27-c2',
        block: 'C',
        category: 'Comm',
        title: 'Comm: Explain how connection pooling works aloud',
      },
      {
        id: 'd27-p1',
        block: 'PROOF',
        category: 'Backend',
        title: 'Working Express + Postgres REST API tested end-to-end via Postman collection committed to GitHub',
      },
    ],
  },
  {
    dayNumber: 28,
    weekNumber: 4,
    weekTitle: WEEK_METADATA[3].title,
    weekGoal: WEEK_METADATA[3].goal,
    mainStackTopics:
      'Month-1 Integration & Project 1 Kickoff Prep: Connect your Next.js UI to your Express + Postgres API locally; finalize Project 1 scope, ER diagram (tables + relations), and API contract (ready to build in Weeks 5–8)',
    javaDsaTopics:
      'Month-1 DSA Audit: Count total solved (target 25–30+ curated problems), re-solve top 3 weakest problems cold, register for first LeetCode Weekly Contest',
    coreCsAndComm:
      'Record a 3-min English walkthrough: Explain your ER diagram, API flow, and 2 bugs you debugged in Month 1',
    dailyProof:
      'Month-1 Readiness Gate Passed: ER Diagram + API Spec + ~28 DSA Problems + Live Sandbox UI',
    tasks: [
      {
        id: 'd28-a1',
        block: 'A',
        category: 'DSA',
        title: 'Month-1 DSA Audit: Count total solved (target 25–30+ curated problems), re-solve top 3 weakest problems cold, register for first LeetCode Weekly Contest',
      },
      {
        id: 'd28-b1',
        block: 'B',
        category: 'Backend',
        title: 'Month-1 Integration & Project 1 Kickoff Prep: Connect Next.js UI to Express + Postgres API locally; finalize Project 1 scope, ER diagram & API contract',
      },
      {
        id: 'd28-c1',
        block: 'C',
        category: 'Comm',
        title: 'Record a 3-min English walkthrough: Explain your ER diagram, API flow, and 2 bugs you debugged in Month 1',
      },
      {
        id: 'd28-p1',
        block: 'PROOF',
        category: 'Cloud/DevOps',
        title: 'Month-1 Readiness Gate Passed: ER Diagram + API Spec + ~28 DSA Problems + Live Sandbox UI',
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

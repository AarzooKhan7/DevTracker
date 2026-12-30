export interface BlueprintStep {
  step: number
  title: string
  description: string
}

export interface TargetFocusRow {
  target: string
  mainFocus: string
}

export interface ResumeStackCategory {
  label: string
  items: string
}

export interface ResumeTrack {
  id: 'track-1' | 'track-2' | 'track-3' | 'track-4'
  shortTitle: string
  title: string
  subtitle: string
  categories: ResumeStackCategory[]
  prepChecklist?: {
    title: string
    items: { label: string; detail: string }[]
  }
}

export interface TitleEquivalencyRow {
  company: string
  title: string
}

export type LadderLevel = 'L1' | 'L2' | 'L3' | 'L4'

export interface LadderRow {
  level: LadderLevel
  levelLabel: string
  technology: string
  description: string
}

export interface LadderDomain {
  id: 'frontend' | 'backend' | 'database' | 'dsa' | 'scaling'
  title: string
  rows: LadderRow[]
}

export interface GraduationTechChoiceRow {
  layer: string
  choice: string
  whyItWins: string
}

// =====================================================================
// PAGE 1: CAREER BLUEPRINT & TRACKS
// =====================================================================

export const CORE_CAREER_IDENTITY = {
  targetIdentity: 'Cloud-Native Backend Engineer / Java Full-Stack Developer',
  primarySpecialization:
    'Primary Specialization (80%): Core Backend Engineering (Java + Spring Boot / Node.js + TypeScript)',
  differentiatorLayer:
    'Differentiator Layer (20%): Cloud & DevOps Fluency (Linux, Docker, CI/CD, AWS)',
  longTermTrajectory:
    'SDE-1 (Backend) → SDE-2 (Distributed Systems + System Design) → SDE-3 / Staff Engineer / Solutions Architect',
  whyBackendFirst:
    "Pure fresher DevOps/SRE seats for Tier-3 graduates are much scarcer than SDE-1 seats, frequently push freshers into L1 monitoring/support tickets, involve heavy on-call rotations, and don't build the core coding/LLD depth needed for System Design or founding a product later. Making Backend 80% + Cloud/Docker/AWS 20% opens the widest door into ₹8–9+ LPA SDE-1 roles while keeping SRE/Cloud Architect open in Year 2–3.",
  entryStrategyTitle: '4-Step "Backend First, Cloud Fluent" Entry Strategy',
  entryStrategySteps: [
    {
      step: 1,
      title: 'Clear the Fresher Gate as a Developer',
      description: 'SDE-1 / Backend / Java Full-Stack roles hired in volume',
    },
    {
      step: 2,
      title: 'Use Cloud/Docker as Your Differentiator',
      description:
        'Appears in 35–55% of Indian tech JDs; deploying on Docker + GitHub Actions + AWS beats 90% of localhost-only freshers',
    },
    {
      step: 3,
      title: 'Earn Infra & Architecture Access Inside the Job',
      description:
        '6–12 months of reliable production backend code earns CI/CD, AWS, and architecture review ownership',
    },
    {
      step: 4,
      title: 'Choose Your Lane at Year 2',
      description:
        'SDE-2 Distributed Systems OR pivot into SRE / Cloud / Platform Engineering',
    },
  ] satisfies BlueprintStep[],
}

export const CAREER_BLUEPRINT_TABLE = [
  {
    phase: 'Months 1–6',
    primaryGoal: '₹20–25k/mo Internship',
    whatYouFocusOn:
      'Core TypeScript + React/Next.js + Node/Express + PostgreSQL + Redis + Docker + AWS + Applied AI (Project 1 + Project 2)',
    constantsRunningUnderneath:
      'Java DSA (daily) + Core CS + English & Communication + CGPA',
  },
  {
    phase: 'Month 7 → Graduation',
    primaryGoal: '₹7–8+ LPA Full-Time',
    whatYouFocusOn:
      'Path A (Product Startups): Go deeper into TypeScript, Next.js, Node, Cloud, LLD & system depth. Path B (MNCs & Mass Recruiters): Add Java Internals + Spring Boot (+ a 4–6 week Aptitude/Reasoning sprint before drives).',
    constantsRunningUnderneath:
      'Cloud & DevOps + Databases/SQL + Applied AI + React + DSA & Core CS',
  },
  {
    phase: '1–2 Years Post-Grad',
    primaryGoal: '₹14–18+ LPA Switch',
    whatYouFocusOn:
      'Market yourself as a Full-Stack Java Developer (Spring Boot + React + Cloud/Microservices + AI) or Senior Product Full-Stack Engineer.',
    constantsRunningUnderneath:
      'Same core engineering foundation—just deeper scale (Kafka, K8s, System Design)',
  },
]

export const ENTRY_TICKET_VS_DIFFERENTIATOR = {
  entryTicket: [
    'Strong command in Java, Python, TypeScript/JavaScript, or C++',
    'DSA (clears OAs and coding rounds)',
    'Core CS fundamentals (SQL/DBMS, OS, Computer Networks)',
    'Real deployed projects',
    'Low-Level System Design (basics)',
  ],
  differentiator: [
    'Building-to-production knowledge',
    'Backend Architecture',
    'Cloud/DevOps (Docker, CI/CD, AWS)',
    'Applied GenAI (building real features with LLMs, not just using ChatGPT)',
    'High-Level System Design',
  ],
}

export const TARGET_VS_MAIN_FOCUS: TargetFocusRow[] = [
  {
    target: '₹20–25k internship',
    mainFocus: 'TypeScript, React, Node, PostgreSQL, projects, some DSA',
  },
  {
    target: 'Product companies',
    mainFocus: 'Strong DSA, core CS, projects, basic system design',
  },
  {
    target: 'Product-based startups (full time)',
    mainFocus:
      'Deep TypeScript/React/Node/PostgreSQL, shipped projects, internship experience, debugging, medium DSA, LLD + Core CS, Cloud/Docker',
  },
  {
    target: 'Mass recruiters (higher tracks)',
    mainFocus:
      'Strong coding and Java DSA, aptitude, reasoning, verbal, core CS',
  },
  {
    target: 'Java backend roles',
    mainFocus:
      'Java, Spring Boot, DSA, Microservices + Kafka + Cloud/K8s + System Design',
  },
]

export const ACADEMIC_ELIGIBILITY_CARD = {
  goal: 'Reach 7.0–7.5+ CGPA by targeting 8.5–9.0 SGPA over the next 4 semesters with 0 active backlogs.',
  cutoffs:
    '60% clears TCS/Infosys/Cognizant | 65% unlocks Accenture/Deloitte | 70%+ unlocks HCLTech Polaris (₹10L), EPAM (₹8.48L), GCC shortlists, and strong German public university admits. Never mismatch CGPA-to-percentage formulas across official portals.',
}

export const RESUME_TECH_STACKS: ResumeTrack[] = [
  {
    id: 'track-1',
    shortTitle: 'Track 1: Internship Startups',
    title: 'Track 1: INTERNSHIP STARTUP STACKS',
    subtitle: 'Months 1–6 | ₹20–25k/mo',
    categories: [
      {
        label: 'Languages',
        items: 'TypeScript, JavaScript (ES6+), Java, SQL, HTML5, CSS3',
      },
      {
        label: 'Frontend',
        items:
          'React.js, Next.js (App Router, SSR/SSG), Tailwind CSS, Shadcn UI, TanStack Query, Zustand, React Hook Form, Zod',
      },
      {
        label: 'Backend & APIs',
        items:
          'Node.js, Express.js, REST APIs, WebSockets, Webhooks, JWT Authentication, OAuth 2.0, Role-Based Access Control (RBAC), Payment Integration (Razorpay)',
      },
      {
        label: 'Databases & Caching',
        items:
          'PostgreSQL, Prisma ORM, MySQL, MongoDB, Redis (Caching, Rate Limiting)',
      },
      {
        label: 'Cloud & DevOps',
        items:
          'AWS (EC2, S3, RDS, IAM), Docker, Docker Compose, GitHub Actions (CI/CD), Vercel, Linux CLI, Git, GitHub',
      },
      {
        label: 'AI Integration',
        items:
          'LLM APIs (Gemini, OpenAI, Claude), Structured JSON Outputs, Retrieval-Augmented Generation (RAG), pgvector',
      },
      {
        label: 'Testing & Tooling',
        items:
          'Postman, Vitest, Jest, Playwright, Claude Code, Cursor, GitHub Copilot, MCP',
      },
      {
        label: 'Core CS Concepts',
        items:
          'Data Structures & Algorithms (Java), Object-Oriented Programming (OOP), Low-Level Design (LLD), DBMS, Operating Systems, Computer Networks',
      },
    ],
  },
  {
    id: 'track-2',
    shortTitle: 'Track 2: Product Startups (FT)',
    title: 'Track 2: PRODUCT STARTUPS (FULL-TIME / POST GRADUATION)',
    subtitle: 'Post-Graduation | ₹7–12+ LPA',
    categories: [
      {
        label: 'Programming Languages',
        items: 'TypeScript, JavaScript (ES6+), Java (for DSA), SQL, HTML5, CSS3',
      },
      {
        label: 'Frontend & UI Frameworks',
        items:
          'React.js, Next.js (App Router, SSR/SSG), Tailwind CSS, Shadcn UI, Radix UI, TanStack Query (Data Fetching & Caching), TanStack Table / Router, React Router, Zustand (State Management), React Hook Form, Zod (Schema Validation)',
      },
      {
        label: 'Backend, APIs & Auth',
        items:
          'Node.js, Express.js, NestJS (Structured Node Backend), REST APIs, GraphQL (Basics), WebSockets (Real-Time Chat & Updates), Server-Sent Events (SSE), Webhooks, JWT, OAuth 2.0, Auth.js / Clerk, RBAC, Payment Gateways (Razorpay, PayU, Stripe — Idempotency & Webhook Verification)',
      },
      {
        label: 'Databases, ORMs & Caching',
        items:
          'PostgreSQL (Primary Relational DB), Prisma ORM, Drizzle ORM, Supabase, MongoDB (MERN Startups), Redis (Caching, Sessions, Rate Limiting)',
      },
      {
        label: 'Queues, Messaging & Microservices (Startup Scale Basics)',
        items:
          'BullMQ (Redis Background Jobs), RabbitMQ (Message Queues Basics), Apache Kafka (Event-Driven Concepts), Modular Backend Architecture & Service Boundaries',
      },
      {
        label: 'Cloud, Containers & Infrastructure',
        items:
          'AWS (EC2, S3, RDS, IAM, CloudFront), Docker, Docker Compose, Nginx (Reverse Proxy & Load Balancing Basics), Vercel, Linux CLI',
      },
      {
        label: 'CI/CD & Developer Workflow',
        items:
          'Git, GitHub (Branching, Pull Requests, Code Reviews), GitHub Actions (Automated Build, Test & Deploy CI/CD Pipelines)',
      },
      {
        label: 'Applied GenAI (Production Features)',
        items:
          'Gemini / OpenAI / Claude APIs, Vercel AI SDK (Streaming UI + Zod Structured JSON Outputs), Tool / Function Calling, RAG (Document Chunking, Embeddings, PostgreSQL pgvector / Pinecone), Prompt-Injection Guardrails, Rate Limiting & Token-Cost Logging',
      },
      {
        label: 'Testing & Debugging',
        items:
          'Postman, Vitest / Jest (Unit & API Testing), React Testing Library, Playwright (E2E Testing), Reading & Debugging Existing Multi-File Codebases',
      },
      {
        label: 'Constant Core (DSA, Core CS & Design)',
        items:
          'DSA in Java (NeetCode 150 → Striver SDE Sheet), Raw SQL (JOINs, CTEs, Window Functions), DBMS (ACID, Indexing, Normalization), Operating Systems (Processes, Threads, Deadlocks), Computer Networks (HTTP/HTTPS, TCP/IP, DNS), OOP & SOLID, Low-Level Design (Clean API & Database Schema Design)',
      },
    ],
  },
  {
    id: 'track-3',
    shortTitle: 'Track 3: Mass Recruiters / Service',
    title: 'Track 3: MASS RECRUITERS / SERVICE-BASED',
    subtitle: '₹7–10+ LPA Tracks — Month 7+ Java Full-Stack Positioning',
    categories: [
      {
        label: 'Languages',
        items: 'Java, SQL, JavaScript (ES6+), TypeScript, HTML5, CSS3',
      },
      {
        label: 'Core Java & Backend',
        items:
          'Collections, Streams, Exception Handling, Multithreading, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, Spring Security, REST APIs, Node.js, Express.js, Maven',
      },
      {
        label: 'Frontend',
        items: 'React.js, Next.js, Tailwind CSS, Redux Toolkit',
      },
      {
        label: 'Databases',
        items:
          'PostgreSQL, MySQL, MongoDB, Redis, Joins, Subqueries, Window Functions, Indexing',
      },
      {
        label: 'Cloud & Tools',
        items:
          'AWS (EC2, S3, RDS, IAM), Azure Fundamentals (AZ-900 optional badge), Docker, Git, GitHub, GitHub Actions, Linux, Postman, Swagger, JUnit 5, Mockito',
      },
      {
        label: 'AI Integration',
        items:
          'LLM APIs (Gemini, OpenAI), Retrieval-Augmented Generation (RAG)',
      },
      {
        label: 'Core Computer Science',
        items:
          'Data Structures and Algorithms, OOP, DBMS, Operating Systems, Computer Networks, SDLC, Agile',
      },
    ],
    prepChecklist: {
      title: 'What to Prepare (Track 3 Dedicated Checklist)',
      items: [
        {
          label: 'DSA in Java (highest priority)',
          detail:
            '~250 problems, comfortable with mediums (Arrays, Strings, Hashing, Two Pointers, Sliding Window, Binary Search, Stacks, Queues, Linked Lists, Recursion, Trees, Heaps, Graphs, Greedy, DP; harder problems for Infosys SP)',
        },
        {
          label: 'Quantitative Aptitude',
          detail:
            'Percentages, ratios, profit & loss, time & work, probability under time pressure',
        },
        {
          label: 'Logical Reasoning',
          detail:
            'Puzzles, series, arrangements, data interpretation + game-based cognitive rounds (Capgemini)',
        },
        {
          label: 'Verbal & Spoken English',
          detail:
            'Grammar, comprehension, clear speaking (Cognizant audio / Deloitte Versant B1 — wired headset, silent room)',
        },
        {
          label: 'Core CS & Pseudocode',
          detail:
            'OOP, DBMS, OS, CN at interview depth + pseudocode tracing & debugging (Automata Fix)',
        },
        {
          label: 'SQL',
          detail:
            'Joins, grouping, subqueries, Window Functions (ROW_NUMBER, RANK, DENSE_RANK)',
        },
        {
          label: 'Core Java & Spring Boot',
          detail:
            'Core Java + Collections for tests; deployed Spring Boot project gives strong edge in ₹7–10 LPA TR rounds',
        },
        {
          label: 'Projects',
          detail: 'Two deployed projects you can explain end-to-end',
        },
      ],
    },
  },
  {
    id: 'track-4',
    shortTitle: 'Track 4: MNCs & GCCs (1–2 YOE)',
    title: 'Track 4: MNCs & GCCs (1–2 YOE)',
    subtitle: 'Core Backend Java SDE-1 + Microservices + Cloud',
    categories: [
      {
        label: 'Programming Languages',
        items:
          'Java (17 / 21 LTS — Primary for DSA, OOP, LLD & Backend), SQL, TypeScript / JavaScript (Secondary from Internship)',
      },
      {
        label: 'Core Backend & Java Frameworks',
        items:
          'Spring Boot 3+, Spring MVC (REST APIs), Spring Data JPA / Hibernate, Spring Security (JWT, OAuth 2.0, RBAC), Bean Validation, Global Exception Handling, Apache Maven / Gradle, Apache Tomcat',
      },
      {
        label: 'Microservices & Distributed Architecture',
        items:
          'Spring Cloud Gateway, Netflix Eureka (Service Discovery), OpenFeign, Resilience4j (Circuit Breakers, Retries, Rate Limiters), gRPC & Protocol Buffers (Basics), Distributed Locks, Saga & Outbox Patterns, Idempotency Keys',
      },
      {
        label: 'Databases & Caching',
        items:
          'PostgreSQL (Primary — Raw SQL, Indexing, EXPLAIN ANALYZE, ACID Transactions), MySQL, Redis (Cache-Aside, Write-Through, TTL, Distributed Rate Limiting), Elasticsearch (Full-Text Search Basics — Stage 2)',
      },
      {
        label: 'Messaging & Event Streaming',
        items:
          'Apache Kafka (Topics, Partitions, Consumer Groups, Event-Driven Microservices, Dead-Letter Queues), RabbitMQ / AWS SQS',
      },
      {
        label: 'Cloud, Containers & Orchestration',
        items:
          'Docker, Docker Compose, Kubernetes / K8s (Pods, Deployments, Services, Ingress, HPA Autoscaling — Stage 2), AWS (EC2, RDS, S3, IAM, VPC, Subnets, Security Groups, Application Load Balancer), Terraform (IaC — Stage 2), Linux CLI, Nginx (Reverse Proxy & L4/L7 Load Balancing)',
      },
      {
        label: 'CI/CD & DevOps Automation',
        items:
          'Git, GitHub, GitHub Actions, Jenkins (Enterprise CI/CD), Blue-Green & Canary Deployment Concepts',
      },
      {
        label: 'Testing, API Docs & Observability',
        items:
          'JUnit 5, Mockito, Postman, OpenAPI / Swagger, Apache JMeter (Load Testing), Spring Boot Actuator, Prometheus & Grafana, ELK Stack / OpenTelemetry',
      },
      {
        label: 'System Design (LLD & HLD)',
        items:
          'LLD (SDE-1 Core — OOP, SOLID, Strategy/Factory/Observer/Singleton, Java Machine Coding: Parking Lot, Booking System, Splitwise) | HLD (SDE-1 Awareness → SDE-2 Core — Load Balancing, Caching, DB Read Replicas & Sharding, Message Queues, CDN, Rate Limiting, CAP Theorem)',
      },
      {
        label: 'Applied GenAI Add-On',
        items:
          'LLM API Integration in Java (Spring AI / REST), Structured JSON Outputs, PostgreSQL pgvector (RAG)',
      },
      {
        label: 'Frontend (Working Knowledge) & Constant Core CS',
        items:
          'React.js, Tailwind CSS | DSA in Java (~200–250 Curated Problems), DBMS, OS, Computer Networks',
      },
    ],
  },
]

export const MARKET_REALITY_DATA = {
  fresherJobTitles: [
    'Software Development Engineer (SDE-1)',
    'Backend Developer / Java Backend Developer',
    'Software Engineer (Entry-Level / Associate)',
    'Java Full-Stack Developer (leveraging React/TS internship exposure)',
  ],
  highVolumeLanes: [
    'Backend / SDE-1 at Product Companies & GCCs',
    'Java Full-Stack (Spring Boot + React) across Bengaluru, Pune, Hyderabad & NCR',
    'Higher-tier IT coding tracks (Infosys SP/DSE, TCS Prime/Digital, EPAM, HashedIn, Deloitte) as a high-paying floor.',
  ],
  salaryProgressionMath:
    'Starting at ₹4 LPA in service-based companies with 6% annual hikes leaves you at ~₹5 LPA after 4 years. Meanwhile, an engineer who builds real production skills and switches after 2 years to a product company or GCC routinely jumps to ₹10–16 LPA in a single move. One year at a solid product startup gives more real engineering exposure (DBs, auth, deployments, scaling bugs) than 3 years on an IT support project.',
  titleEquivalencies: [
    { company: 'LTIMindtree', title: 'GET' },
    { company: 'TCS', title: 'Assistant Systems Engineer / Ninja' },
    { company: 'Infosys', title: 'Systems Engineer' },
    { company: 'Wipro', title: 'Project Engineer / Elite' },
    { company: 'Accenture', title: 'Associate Software Engineer' },
    { company: 'Cognizant', title: 'Programmer Analyst Trainee / GenC' },
    { company: 'Capgemini', title: 'Analyst' },
  ] satisfies TitleEquivalencyRow[],
  basicLearningOrder: {
    mainStackOrder:
      'JS async → TypeScript → React & Next.js → Node/Express REST → SQL/Postgres/Prisma → JWT/RBAC + Deploy Project 1 → Testing/Docker/CI-CD → Redis/WebSockets/AI via Project 2',
    runningAlongside: 'Java DSA, Core CS, Database, Cloud',
    laterAfterInternship: 'Spring Boot, Aptitude, LLD',
  },
}

// =====================================================================
// PAGE 2: TECH STACK LADDER (L1 -> L4)
// =====================================================================

export const TECH_STACK_LADDER: LadderDomain[] = [
  {
    id: 'frontend',
    title: '1. FRONTEND',
    rows: [
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'HTML5',
        description:
          'Defines the structural skeleton of a webpage (headings, forms, buttons, links).',
      },
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'CSS3',
        description:
          'Controls layout, spacing, colors, responsive grids (Flexbox/Grid), and visual styling.',
      },
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'JavaScript (ES6+)',
        description:
          'Adds interactivity, DOM manipulation, events, and fetch/async logic in the browser.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'TypeScript',
        description:
          'JavaScript with strict data types—catches bugs before code reaches users; standard in modern teams.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Tailwind CSS & Shadcn UI',
        description:
          'Utility-first CSS + copy-paste accessible components to build clean UIs fast without writing raw CSS files.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'React.js',
        description:
          'Component-based library for building dynamic, interactive Single Page Applications (SPAs).',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'React Hook Form + Zod',
        description:
          'Manages complex user forms and strictly validates input data against schemas before sending API requests.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Next.js (App Router)',
        description:
          'Full-featured React framework adding Server-Side Rendering (SSR), SEO, routing, and server actions.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'TanStack Query & Zustand',
        description:
          'TanStack handles API fetching, caching, and syncing cleanly; Zustand handles lightweight global UI state.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Vitest / Jest & Playwright',
        description:
          'Automated testing—Vitest/Jest test components and logic; Playwright tests full user flows in real browsers.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Angular / Vue.js',
        description:
          'Enterprise frontend alternatives to React (Angular is widely used in banking, consulting, and large MNC portals).',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Redux Toolkit / RxJS',
        description:
          'Heavyweight, strictly structured state and reactive data management for massive multi-team apps.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Micro-Frontends & Monorepos (Turborepo / Nx)',
        description:
          'Splits a massive frontend into independent apps owned by separate teams (used by Amazon, Flipkart, large GCCs).',
      },
    ],
  },
  {
    id: 'backend',
    title: '2. BACKEND',
    rows: [
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'HTTP, REST APIs & JSON',
        description:
          'The foundational language of the web—request/response cycles, status codes (200, 401, 500), headers, and JSON payloads.',
      },
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'Node.js + Express.js',
        description:
          'Lightweight JavaScript/TypeScript server runtime and minimal framework; fastest path to building REST APIs.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Auth (JWT, OAuth 2.0, RBAC)',
        description:
          'Verifies user identity (tokens, Google login) and enforces role permissions (Admin vs. Member).',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'WebSockets & Webhooks',
        description:
          'WebSockets keep live two-way connections open (chat, live boards); Webhooks receive async callbacks (Razorpay/Stripe confirmations).',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Python (FastAPI / Django)',
        description:
          'Dominant backend stack for AI-first startups (FastAPI) and rapid batteries-included web apps (Django).',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'NestJS',
        description:
          "Opinionated, enterprise-structured TypeScript backend framework built on Node.js (mirrors Spring Boot's architecture).",
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'GraphQL',
        description:
          'Query language letting frontends request exact data fields in one call, avoiding over-fetching across complex UIs.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Applied LLM APIs (Vercel AI SDK / Spring AI)',
        description:
          'Production AI engineering—streaming responses, structured JSON outputs, tool calling, rate limits, and token-cost tracking.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Java (17 / 21 / 25 LTS) + Spring Boot (3.x / 4.x)',
        description:
          'The #1 enterprise backend stack across banking, fintech, product giants, and Indian GCCs—strict typing, multithreading, Spring Security, JPA, Maven/Gradle.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Go (Golang) / C# (.NET)',
        description:
          'Go powers ultra-fast cloud/infra services and high-concurrency microservices; .NET dominates Microsoft-ecosystem enterprises.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'gRPC & Protocol Buffers',
        description:
          'High-speed binary communication protocol used for internal microservice-to-microservice calls instead of slower JSON REST.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology:
          'Microservices (Spring Cloud Gateway, Eureka, OpenFeign, Resilience4j)',
        description:
          'Splits one giant backend into independent services with API routing, service discovery, circuit breakers, retries, and idempotency keys.',
      },
    ],
  },
  {
    id: 'database',
    title: '3. DATABASE',
    rows: [
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'SQL Fundamentals (CRUD, JOINs, GROUP BY)',
        description:
          'Storing structured data in tables with primary/foreign keys and combining records across tables.',
      },
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'MongoDB (NoSQL)',
        description:
          'Flexible JSON-document database; fast to start with in early MERN prototypes where schemas change rapidly.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'PostgreSQL & MySQL',
        description:
          'Production-grade relational databases guaranteeing ACID transactions and strict data integrity (PostgreSQL is the modern industry default).',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'ORMs (Prisma / Drizzle / Hibernate-JPA)',
        description:
          'Lets backend code interact with SQL databases using typed objects instead of writing repetitive boilerplate queries.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Supabase / Firebase',
        description:
          'Managed Backend-as-a-Service platforms bundling database, auth, and file storage to ship MVPs fast.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology:
          'Advanced SQL (Indexing, CTEs, Window Functions, EXPLAIN ANALYZE)',
        description:
          'Diagnosing slow queries, preventing full table scans, and handling concurrency locks (SELECT FOR UPDATE).',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Redis',
        description:
          'Ultra-fast in-memory (RAM) key-value store used for caching hot reads, storing sessions, distributed locks, and API rate limiting.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Vector Databases (pgvector / Pinecone)',
        description:
          'Stores numerical text embeddings to power semantic search and RAG (Retrieval-Augmented Generation) over documents.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Elasticsearch / OpenSearch',
        description:
          'Specialized distributed search engine for instant full-text search, autocomplete, and log analytics across millions of records.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Database Replication, Partitioning & Sharding',
        description:
          'Splitting read/write traffic across Read Replicas and distributing massive tables across multiple physical servers.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Apache Cassandra / DynamoDB',
        description:
          'Wide-column / NoSQL distributed databases built for massive write throughput and global multi-region uptime.',
      },
    ],
  },
  {
    id: 'dsa',
    title: '4. DSA & PROBLEM SOLVING',
    rows: [
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'Language Core, Complexity (O(N)) & Arrays/Strings',
        description:
          'Loops, recursion basics, Big-O time/space analysis, and manipulating basic arrays and strings.',
      },
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'Hashing (HashMap / HashSet) & Sorting',
        description:
          'Turning slow O(N^2) lookups into O(1) lookups—the single most tested pattern in startup coding rounds.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Two Pointers, Sliding Window & Binary Search',
        description:
          'Core optimization patterns for subarrays, substrings, and sorted search spaces (clears most internship OAs).',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Linked Lists, Stacks & Queues',
        description:
          'Pointer manipulation, monotonic stacks, and LIFO/FIFO structures used in parsers, undo systems, and scheduling.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Trees (BST, DFS/BFS), Recursion & Backtracking',
        description:
          'Hierarchical data traversal, decision trees, combinations/permutations—standard bar for ₹8–12 LPA product rounds.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Heaps (Priority Queues) & Greedy Algorithms',
        description:
          'Top-K problems, scheduling, merging sorted streams, and making optimal local choices.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Graphs (BFS/DFS, Topological Sort, Dijkstra, Union-Find)',
        description:
          'Modeling networks, shortest paths, dependencies, and connected components (heavily tested in MNC/GCC OAs).',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Dynamic Programming (1D/2D DP, Knapsack, LCS)',
        description:
          'Breaking overlapping subproblems down via memoization/tabulation—the classic filter for top product & FAANG OAs.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Tries, Segment Trees & Bit Manipulation',
        description:
          'Specialized structures for autocomplete engines, fast range queries, and low-level competitive coding rounds.',
      },
    ],
  },
  {
    id: 'scaling',
    title: '5. SCALING, CLOUD, INFRA & SYSTEM DESIGN',
    rows: [
      {
        level: 'L1',
        levelLabel: 'L1: Basic',
        technology: 'Git, GitHub & PaaS (Vercel / Render)',
        description:
          'Version control (branches, Pull Requests) and one-click cloud hosting to get apps off localhost.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Linux CLI & Networking Basics',
        description:
          'Managing Ubuntu servers via SSH, reading logs, ports, DNS, HTTPS/TLS, and configuring Nginx as a reverse proxy.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Docker & Docker Compose',
        description:
          'Packages your app and dependencies into identical portable containers; Compose runs API + Postgres + Redis together with one command.',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'Core Cloud (AWS EC2, S3, RDS, IAM)',
        description:
          'Renting virtual servers (EC2), managed databases (RDS), file storage (S3), and controlling cloud permissions (IAM).',
      },
      {
        level: 'L2',
        levelLabel: 'L2: Startup',
        technology: 'CI/CD Pipelines (GitHub Actions)',
        description:
          'Automatically runs tests, builds Docker images, and deploys live every time you push code to GitHub.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Low-Level Design (LLD — OOP, SOLID, Patterns)',
        description:
          'Writing clean, extensible class/module designs (Parking Lot, Booking Engine, Splitwise)—core round for SDE-1 interviews.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Message Queues (BullMQ / RabbitMQ / AWS SQS)',
        description:
          'Offloads slow background work (emails, PDFs, video processing) to worker processes so user requests stay fast.',
      },
      {
        level: 'L3',
        levelLabel: 'L3: Production',
        technology: 'Load Balancers (ALB / Nginx) & CDNs (CloudFront / Cloudflare)',
        description:
          'Distributes traffic across multiple backend servers and caches static content physically closer to global users.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Apache Kafka',
        description:
          'High-throughput distributed event-streaming platform connecting microservices asynchronously at massive enterprise scale (topics, partitions, consumer groups).',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Kubernetes (K8s / EKS) & Jenkins',
        description:
          'Orchestrates, auto-scales, and self-heals hundreds of Docker containers across server clusters; Jenkins is the common enterprise CI/CD runner.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Terraform (Infrastructure as Code)',
        description:
          'Defines and reproduces entire AWS/cloud networks, servers, and databases using version-controlled config files instead of manual clicking.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'Observability (Prometheus, Grafana, ELK, OpenTelemetry)',
        description:
          'Live dashboards, alerts, centralized logs, and distributed request tracing so teams know why a microservice failed at 3 AM.',
      },
      {
        level: 'L4',
        levelLabel: 'L4: MNC',
        technology: 'High-Level System Design (HLD)',
        description:
          'Architecting multi-region distributed systems—CAP theorem, consistent hashing, Saga/Outbox patterns, rate limiters, and capacity math (core SDE-2+ skill).',
      },
    ],
  },
]

export const LOCKED_GRADUATION_TECH_CHOICE: GraduationTechChoiceRow[] = [
  {
    layer: 'Core Language',
    choice: 'Java',
    whyItWins:
      'Single language for DSA, OOP, LLD, and Backend—dominant across Indian MNCs, GCCs, and large product firms.',
  },
  {
    layer: 'DSA & Problem Solving',
    choice: 'Java (LeetCode 150 → Striver SDE Sheet)',
    whyItWins:
      'Clears automated OAs and live coding rounds for both product firms and premium IT tracks.',
  },
  {
    layer: 'Backend Framework',
    choice: 'Spring Boot 3+',
    whyItWins:
      'Real, production-ready backend engineering that separates you from basic CRUD freshers.',
  },
  {
    layer: 'Relational Database',
    choice: 'PostgreSQL',
    whyItWins:
      'Master raw SQL first (JOINs, GROUP BY, CTEs, Window Functions), normalization, ACID transactions, indexing, and EXPLAIN ANALYZE query plans.',
  },
  {
    layer: 'Caching & Async (Scale Layer)',
    choice: 'Redis + Apache Kafka (or RabbitMQ)',
    whyItWins:
      'Build caching (Cache-Aside, TTL, rate limiting) with Redis, and async background jobs/event queues with Kafka in your flagship project.',
  },
  {
    layer: 'Cloud & DevOps (20% Edge)',
    choice: 'Linux CLI, Git/GitHub, Docker, GitHub Actions, AWS',
    whyItWins:
      'Containerize Spring Boot + Postgres + Redis with Docker Compose; automate CI/CD via GitHub Actions; deploy live on AWS (EC2, RDS, S3, IAM, VPC basics). Add K8s basics only after AWS + Docker are solid.',
  },
  {
    layer: 'System Design Foundation',
    choice: 'LLD (Java) + HLD Fundamentals',
    whyItWins:
      'Wins Technical Rounds 1 & 2 once DSA clears the screening test.',
  },
  {
    layer: 'Practical AI Add-On (Non-Math)',
    choice: '1 real LLM API integration',
    whyItWins:
      'Add 1 genuine AI feature (Gemini/OpenAI API with structured JSON outputs + PostgreSQL pgvector RAG).',
  },
]

export const ENGINEERING_PRINCIPLES = [
  {
    title: 'Why Specialization Exists',
    description:
      'Small companies hire generalists (Full-Stack); big companies split work into specialists because mistakes at scale cost crores.',
  },
  {
    title: 'Fundamentals Rule',
    description:
      'Frameworks change every few years, but languages and fundamentals stay—if you only copy framework syntax without knowing async/await, closures, OOP, types, and memory, you get stuck the moment a real bug appears.',
  },
]

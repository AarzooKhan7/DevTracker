import type { FlagshipOptionId } from '#/types/tracker'

// =====================================================================
// PAGE 3: HIRING PLAYBOOK & PORTALS
// =====================================================================

export const CTO_TESTS_CARDS = [
  {
    number: 1,
    title: 'End-to-End Ownership Without Hand-Holding',
    description:
      'Take a rough feature idea, design DB tables, write validated Express/Node APIs, connect cleanly to React/TypeScript, handle loading & error states, and deploy live.',
  },
  {
    number: 2,
    title: 'Real SQL & Database Thinking',
    description:
      'Design relational schemas (users, orders, bookings, foreign keys) and write clean JOINs and queries instead of guessing with an ORM.',
  },
  {
    number: 3,
    title: 'Calm Debugging & Code Hygiene',
    description:
      'When an API returns 500 or React state bugs out, read network tabs, server logs, and unfamiliar files to isolate the root cause yourself.',
  },
  {
    number: 4,
    title: 'Basic Problem-Solving Logic + Practical AI',
    description:
      'Clean Easy–Medium logic (arrays/strings/maps) plus plugging in LLM APIs cleanly with error handling and structured JSON outputs.',
  },
]

export const CRITICAL_WARNINGS = [
  {
    id: 'golden-resume',
    tone: 'amber' as const,
    title: 'The Golden Resume Rule',
    description:
      'Every keyword on your resume is permission for a 15-minute grill. Stuffing 30+ buzzwords (Kafka, Kubernetes, GraphQL, NestJS, RabbitMQ, Terraform) onto a college intern resume screams "copied from a YouTube roadmap." Founders intentionally grill the heaviest keyword first—admitting "I haven\'t built with it" destroys credibility on React/Node/PostgreSQL too. Keep a separate "Familiar With: Kafka, Kubernetes" line ONLY after building a tiny demo and knowing what it solves and when NOT to use it—include on startup resumes only if the JD asks.',
  },
  {
    id: 'ai-dependence',
    tone: 'rose' as const,
    title: 'Where "AI Dependence" Kills You',
    description:
      'Many startups allow AI during take-homes, then immediately run a live screen-share code review ("Why did you structure this route this way? Now add a search filter or fix this bug live"). Freezing on AI-written code means instant rejection.',
  },
]

export const STARTUP_HIRING_BAR_PARTS = [
  {
    part: 'Part 1',
    title: 'Lean Resume Stack (12–16 High-Signal Tools, Not 35) & Verifiable Proof',
    items: [
      'Languages: TypeScript, JavaScript (ES6+), SQL, Java (for DSA)',
      'Frontend: React.js, Next.js, Tailwind CSS, Shadcn UI, TanStack Query, Zod',
      'Backend & DB: Node.js, Express.js, REST APIs, WebSockets, PostgreSQL, Prisma, Redis (once built)',
      'Infra & AI: Git/GitHub, Docker, GitHub Actions, AWS (EC2, S3, RDS), Vercel, LLM APIs / RAG (once built)',
      'Proof: Verifiable production internship work (real PRs, real users) + 2–3 live deployed projects with clean incremental Git commit history and a clear README explaining technical trade-offs.',
    ],
  },
  {
    part: 'Part 2',
    title: 'Technical & Execution Bar (Gets You Through the Interview)',
    items: [
      'Independent End-to-End Feature Delivery within a 24–72 hour take-home window.',
      'Debugging Unfamiliar Code Out Loud (stack traces, logs, network tabs without pasting whole repo into AI).',
      'Core CS, Web, JS & SQL Fundamentals (multi-table JOINs/GROUP BY/indexing; Event Loop/Promises/async-await/race conditions; HTTP/status codes/CORS/cookies vs JWT/OAuth/RBAC).',
      'Practical DSA Floor (Easy + core Medium: arrays, strings, hash maps, two pointers, sliding window, basic trees/recursion for 45-min coding filters).',
      'Deep Ownership of Your Own Work (walk through internship PRs & projects—what broke, how you diagnosed it, trade-offs like PostgreSQL vs MongoDB).',
      'Working Team Hygiene (clean Git branches/PRs, asking clarifying questions BEFORE coding, shipping a crisp 60–90 second Loom walkthrough with assignments or cold pitches).',
    ],
  },
  {
    part: 'Part 3',
    title: 'Distribution & Outreach Reality (Gets Your Resume Seen)',
    items: [
      'Consistent volume across Wellfound, LinkedIn recent hiring posts, YC Work at a Startup, direct DMs to founders/engineering leads, cold emails with live links + 60-sec Loom, referrals, and polite follow-ups after 4–5 days.',
    ],
  },
]

export const KEYWORD_TACTICS = [
  {
    number: 1,
    title: 'System-Thinking Conversational Move',
    description:
      'Leave Kafka/K8s off your intern resume; drop them in conversation ("For this scale I kept it simple with Postgres/Redis; at higher volume I\'d decouple background jobs with BullMQ/RabbitMQ or stream via Kafka").',
  },
  {
    number: 2,
    title: 'Match Real JD Keywords',
    description:
      'Pull 10 live ₹15k–25k Full-Stack Intern JDs—ensure exact repeated strings appear in standard single-column format under standard titles like Full-Stack Engineering Intern.',
  },
  {
    number: 3,
    title: 'Put Keywords Inside Project & Internship Bullets',
    description:
      'ATS and AI screeners rank contextual bullets ("Built validated REST APIs in Node.js, Express, and PostgreSQL with JWT RBAC and GitHub Actions CI/CD") far higher than isolated 35-word skills walls.',
  },
  {
    number: 4,
    title: 'Tailor Per JD (Never Bloat One Resume)',
    description:
      "Leaving Kubernetes off never hurts if the JD doesn't ask; tailor specifically only when a JD explicitly mentions it.",
  },
]

export const INTERNSHIP_CRACKING_STEPS = [
  {
    step: 1,
    title: 'Maintain 1 Master Doc, Export Targeted 1-Page Resumes',
    description: '10–15 skills, every skill proven inside a bullet.',
  },
  {
    step: 2,
    title: 'Apply Fast & Bypass the ATS Crowd',
    description:
      'LinkedIn Easy Apply hits 500–1,500 applicants; apply within the first 2–6 hours + direct founder DM/email with 2 live URLs + 60-sec demo.',
  },
  {
    step: 3,
    title: 'Use the "Small-Build" Compromise for Extra Keywords',
    description:
      'Spend 1–2 weekends building a real small working prototype on GitHub so you can explain the exact bug you hit—zero bluffing.',
  },
  {
    step: 4,
    title: 'Lead With Proof Over Buzzwords',
    description:
      'Live production internship PRs, real users, AWS > extra PDF buzzwords.',
  },
]

export const SELECTION_GATES = [
  {
    gate: 'Gate 1',
    title: 'Speed Aptitude & Cognitive Filtering',
    bullets: [
      'TCS NQT (190 mins total): 75-min Foundation (Numerical, Verbal, Reasoning) + 115-min Advanced Section (mandatory for Digital/Prime: 25-min Advanced Quant/Reasoning + 90-min Advanced Coding). No negative marking, no revisiting finished sections, on-screen rough work only.',
      'Accenture & Deloitte: 90-minute combined Cognitive + Technical MCQs (abstract reasoning, bitwise pseudocode tracing, networking, cloud basics) before coding unlocks.',
    ],
  },
  {
    gate: 'Gate 2',
    title:
      'Timed DSA & Practical Coding Under Strict Hidden Test Cases (The Salary Decider)',
    bullets: [
      'TCS Digital / Prime: Solving 2 Advanced Coding problems cleanly in 90 minutes decides Ninja vs Digital vs Prime.',
      'Infosys DSE / SP (180 mins, 3 problems): Q1 (Arrays/Strings/Sliding Window/Prefix Sum) + Q2 (Medium DP/Graphs/Trees/Heaps) → DSE (₹6.25L–7L+); Q1 + Q2 + strong partial/full Q3 → Specialist Programmer (₹11–21 LPA).',
    ],
  },
]

export const OFFICIAL_PORTALS = [
  {
    id: 'portal-tcs',
    name: 'TCS NextStep',
    detail: 'Register under IT category & remember to click "Apply For Drive"',
  },
  {
    id: 'portal-superset',
    name: 'Superset',
    detail: 'Covers Capgemini Exceller, Cognizant GenC Next & Wipro',
  },
  {
    id: 'portal-infosys',
    name: 'Infosys Careers & Naukri Official Posts',
    detail: 'Plus College T&P registration for HackWithInfy',
  },
  {
    id: 'portal-accenture-deloitte',
    name: 'Accenture & Deloitte USI',
    detail:
      'Accenture enforces strictly 1 active application; Deloitte USI enforces a 6-month cooldown',
  },
  {
    id: 'portal-hcl',
    name: 'HCLTech AMP',
    detail: 'Official campus/off-campus registration',
  },
]

export const HIRING_WINDOWS_TIMELINE = [
  {
    window: 'Early Feb 2027',
    event: 'Infosys HackWithInfy',
    detail: 'Pre-Final Year registration; Round 1 March, Round 2 April–May',
  },
  {
    window: 'Mid-to-Late June 2027',
    event: 'Flipkart GRiD',
    detail: '90-min proctored coding test for 2028 grads',
  },
  {
    window: 'July–August 2027',
    event: '7th-Semester Campus Season',
    detail: 'Siemens, Capgemini, Infosys, TCS, HCL',
  },
  {
    window: 'Feb–March 2028',
    event: 'TCS Free All-India NQT Drive',
    detail: 'Paid TCS iON NQT open year-round',
  },
]

export const STACK_COMPARISON_TABLE = [
  {
    dimension: 'MNCs, GCCs & Large Product Firms',
    optionA:
      'Option A is dominant across JPMorgan, Goldman, Walmart, SAP, Flipkart, Amazon, Deloitte, EPAM, HashedIn, Infosys SP',
    optionB:
      'Option B is accepted at SDE-1 if DSA + Core CS + LLD are strong, though less aligned with traditional enterprise/banking GCCs.',
  },
  {
    dimension: 'Frontend / Design Pressure',
    optionA:
      'Option A stays 80–90% in backend logic with internship React as bonus',
    optionB: 'Option B often expects polished UI screens too.',
  },
  {
    dimension: 'Europe Scope (Germany Priority)',
    optionA: 'Option A is top-tier across European enterprise & SaaS',
    optionB:
      'Option B is strong in Berlin/Munich startups, slightly narrower in traditional German Mittelstand.',
  },
]

export const THREE_REAL_DIFFERENCES = [
  {
    number: 1,
    title: 'How They Screen You',
    description:
      'MNCs/GCCs screen on timed DSA OAs + Core CS + LLD/HLD; Startups weigh 48-hour practical take-homes, live debugging, clean GitHub repos, and shipping speed.',
  },
  {
    number: 2,
    title: 'Role Scope',
    description:
      'MNCs hire cleanly separated Backend SDEs; Startups expect end-to-end feature ownership including UI wiring.',
  },
  {
    number: 3,
    title: 'Hiring Volume by Stack',
    description:
      'Seed–Series A startups skew TypeScript/Node or Python for MVP speed; MNCs, GCCs & large Indian unicorns skew Java + Spring Boot.',
  },
]

export const REWARDED_IN_2026 = [
  {
    title: 'Month-1 Contributors',
    description:
      'Budgets go to candidates who ship immediately, not blank-slate trainees',
  },
  {
    title: 'Startups',
    description:
      'Actively hire juniors at ₹6–12 LPA with internship experience, deployed apps & practical AI',
  },
  {
    title: 'GCCs & AI Roles',
    description:
      'Heavily prefer proven job-readiness via internships, DSA & fundamentals',
  },
  {
    title: 'Aptitude vs DSA Filter',
    description:
      'Product firms & GCCs skip aptitude for DSA + Core CS + Projects; Service companies keep aptitude even for ₹7–11L tiers due to applicant volume',
  },
]

export const HIDDEN_STARTUP_TRAPS = [
  {
    number: 1,
    title: 'No-Mentor Trap',
    description:
      'Being the lone junior dev ingrains sloppy habits (weak DB design, no tests, poor security) that hurt ₹12–20 LPA interviews later. Always check for real senior engineers reviewing PRs.',
  },
  {
    number: 2,
    title: 'Agency Trap',
    description: 'Prefer real product companies over cheap outsourcing shops.',
  },
  {
    number: 3,
    title: 'Prep Starvation Trap',
    description:
      'Chaotic 10–12 hour workdays drain energy—stopping DSA & System Design for a year traps you inside early startups.',
  },
  {
    number: 4,
    title: 'Title Inflation Trap',
    description:
      'A "Senior Dev" or "Tech Lead" title at 1.5 YOE at a 15-person startup raises eyebrows; big companies level you strictly on scale, ownership & interview performance.',
  },
  {
    number: 5,
    title: 'Early Switch Trap',
    description:
      'Avoid hopping every 8–10 months (recruiters flag 3-jobs-in-5-years); aim for ~1.5–2.5+ years per full-time role where you genuinely learn.',
  },
]

// =====================================================================
// PAGE 4: PILLARS & PROJECTS
// =====================================================================

export interface HiringPillar {
  id: 'pillar-1' | 'pillar-2' | 'pillar-3' | 'pillar-4'
  shortTitle: string
  title: string
  sections: { heading: string; content: string[] }[]
  commonTrap?: string
}

export const HIRING_PILLARS: HiringPillar[] = [
  {
    id: 'pillar-1',
    shortTitle: 'Pillar 1: DSA',
    title: 'Pillar 1: DSA (The Screening Gatekeeper)',
    sections: [
      {
        heading: '2026 India Salary Bands',
        content: [
          'Standard IT (TCS Ninja, Infosys SE, Wipro, Cognizant GenC): ₹3.36–4.5 LPA | Premium IT (TCS Digital/Prime ₹7–11.5 LPA; Infosys DSE ₹7 LPA & SP L1–L3 ₹11–21 LPA) | Product Firms & GCCs: ₹8–22+ LPA | Top Startups / Big Tech: ₹22–50 LPA.',
        ],
      },
      {
        heading:
          '5 Curated Sheets (Target ~190–250 problems; Pattern Mastery > Grinding)',
        content: [
          '1) NeetCode 150 (150 problems, 18 topics) — Best balanced starting sheet',
          "2) Striver's SDE Sheet (191 problems) — Targeted interview classic",
          '3) NeetCode 250 (250 problems) — Strong depth for product/GCC targets',
          "4) Striver's A2Z Sheet (~433–455 problems) — Comprehensive for 6+ months",
          '5) Blind 75 (75 problems: 19 Easy, 49 Medium, 7 Hard) — Final-month revision only',
        ],
      },
      {
        heading: 'Must-Master Topics',
        content: [
          'Arrays & Hashing, Two Pointers, Sliding Window, Binary Search, Linked Lists, Stacks & Queues, Trees & BST, Heaps/Priority Queues, Graphs (BFS/DFS & shortest path basics), Recursion/Backtracking, Intervals, Greedy, standard 1D/2D DP. (Skip rare CP topics like Segment Trees/Fenwick Trees unless targeting extreme CP.)',
        ],
      },
      {
        heading: 'Interview Format & Rules',
        content: [
          'Timed OAs (60–90 mins, 2–3 Medium/Easy-Hard) + live coding graded on clarifying constraints, Big-O, dry-runs, and bug-free Java code. Target solving unseen Medium cold in 25–30 mins using the 20-minute No-AI struggle rule.',
        ],
      },
    ],
    commonTrap: 'Reading solutions or watching videos without coding cold.',
  },
  {
    id: 'pillar-2',
    shortTitle: 'Pillar 2: Core CS',
    title: 'Pillar 2: Core CS Fundamentals (The "Are You a Real Engineer?" Filter)',
    sections: [
      {
        heading: 'SQL & DBMS (Highest ROI)',
        content: [
          'INNER/LEFT/RIGHT/SELF JOINs, fixing duplicate rows after 1:N JOINs, GROUP BY vs HAVING, UNION vs UNION ALL, CTEs (WITH & recursive), correlated subqueries vs JOINs, Window Functions (ROW_NUMBER, RANK, DENSE_RANK, PARTITION BY). Internals: ACID properties, Normalization (1NF–BCNF) & when to denormalize, Indexes (read speed vs write overhead), Views vs Materialized Views, Transactions & Isolation Levels.',
        ],
      },
      {
        heading: 'Operating Systems',
        content: [
          'Processes vs Threads, Concurrency & Synchronization (mutexes, semaphores, race conditions), Deadlocks (4 necessary conditions & prevention/avoidance), CPU scheduling basics, Context Switching, Memory Management (Stack vs Heap, Virtual Memory, Paging).',
        ],
      },
      {
        heading: 'Computer Networks',
        content: [
          'Full URL-to-Browser lifecycle (DNS → TCP socket → TCP 3-way handshake SYN/SYN-ACK/ACK → TLS handshake → HTTP req/res), TCP vs UDP, HTTP/HTTPS methods & status codes, REST vs WebSockets vs SSE, CORS, Cookies/Sessions, IP/DNS basics.',
        ],
      },
      {
        heading: 'OOP & Clean Design',
        content: [
          'Encapsulation, Abstraction, Inheritance, Polymorphism, Composition vs Inheritance, Interfaces vs Abstract Classes, SOLID basics, domain object modeling (direct LLD foundation).',
        ],
      },
    ],
    commonTrap:
      'Memorizing textbook definitions instead of tying them to real software (e.g., ACID via payment transfer, Indexes via slow query).',
  },
  {
    id: 'pillar-3',
    shortTitle: 'Pillar 3: Practical AI',
    title: 'Pillar 3: Practical AI Integration (2026 Full-Stack Baseline)',
    sections: [
      {
        heading: '2026 Salary Benchmarks',
        content: [
          'Standard freshers without AI integration: ₹3.5–6 LPA | Full-stack freshers with 1 real AI-integrated project: ₹5–10 LPA | Freshers with strong RAG/LLM deployment projects: ₹8–12+ LPA.',
        ],
      },
      {
        heading:
          '3 Tiers of AI Competence (Aim for Tier 1 + Tier 2 + one Tier 3 project)',
        content: [
          'Tier 1 — LLM API Integration (Baseline): Gemini/OpenAI/Claude APIs in Node/Next.js (Vercel AI SDK: streamText, generateObject, streamObject, useChat) or FastAPI; system prompts, few-shot examples, Zod structured JSON outputs, tool/function calling.',
          'Tier 2 — Production AI Plumbing (Differentiator): Streaming UI (SSE vs WebSockets), timeouts, rate limiting, retries, fallback providers, conversation history/context-window management, token/cost logging (onFinish), prompt-injection sanitization.',
          'Tier 3 — Applied AI Architecture (High-Signal Bonus): Full RAG pipeline—document parsing, chunking large PDFs without losing context, embeddings, vector stores (pgvector, Pinecone, ChromaDB), hybrid/semantic search, retrieval evaluation & hallucination guardrails (+ optional MCP server).',
        ],
      },
      {
        heading: 'AI-Assisted Coding Literacy',
        content: [
          'Productive use of Claude Code, Cursor & Copilot—graded on breaking tasks into small verifiable steps, reading every generated line, catching edge-case bugs, and defending every change.',
        ],
      },
      {
        heading: 'High-Signal Project Ideas (No ChatGPT Clones)',
        content: [
          'Document Q&A with RAG + citations + chunking rationale; memory-enabled streaming assistant with rate limits & token-cost tracking; structured-output code/resume reviewer using Zod & tool calling.',
        ],
      },
    ],
    commonTrap:
      'Thin API wrapper with zero streaming, error handling, cost monitoring, or validation.',
  },
  {
    id: 'pillar-4',
    shortTitle: 'Pillar 4: Proof & Comm',
    title:
      'Pillar 4: Proof of Production Work, GitHub Hygiene & Spoken Communication',
    sections: [
      {
        heading: 'Why Tutorial Clones Yield Zero Leverage',
        content: [
          'Recruiters assume Netflix/Spotify/to-do clones were copied or 1-prompt AI generated. Verifiable ownership of decisions, deployments, and real bugs wins offers.',
        ],
      },
      {
        heading: 'What Makes a Project "Production-Grade" (2–3 Deep > 10 Shallow)',
        content: [
          'Live fast URL (30-sec recruiter check) + Architecture README (problem statement, architecture diagram, trade-offs, local setup, known limitations) + Auth/RBAC, relational schema with migrations, strict validation/error handling, justified caching/async jobs, clean incremental Git commit history (never 2 giant AI dumps) + bonus unit/API tests, Docker, GitHub Actions CI.',
        ],
      },
      {
        heading: 'How Interviewers Test Projects',
        content: [
          '"Why PostgreSQL instead of MongoDB?", "What breaks if 5,000 users hit this route?", "Walk me through a hard bug you isolated and fixed", or live feature-extension/debugging on screen.',
        ],
      },
      {
        heading: 'Leveraging Internship Experience',
        content: [
          'Proves collaborative Git PRs, code reviews, staging/cloud deployments, and live user constraints—clearly distinguish personal ownership vs team ownership.',
        ],
      },
      {
        heading: 'Spoken Communication & "Thinking Out Loud"',
        content: [
          'Solving silently fails live rounds (clarify constraints → trade-offs → dry-run). Indian MNCs/Big 4 test spoken English (Deloitte Versant B1, Cognizant audio round — always use wired headset in silent room).',
        ],
      },
    ],
  },
]

export const LOCKED_TWO_PROJECT_STRATEGY = [
  {
    id: 'project-1',
    title: 'Project 1 — Simple Core Build',
    timebox: 'Hard Time Box: 3–4 Weeks Max in Month 2',
    stack:
      'TypeScript, React/Next.js, Tailwind/Shadcn, React Hook Form + Zod, Node.js, Express, PostgreSQL, Prisma, JWT/RBAC, Postman, deployed live.',
    guardrail:
      'NO Redis, Docker, WebSockets, or AI—goal is raw backend/DB fluency without AI crutches + an early V1 resume live link.',
  },
  {
    id: 'project-2',
    title: 'Project 2 — Flagship Scalable System',
    timebox: '8–10 Weeks in Months 3–4',
    stack:
      'Full production system adding Redis (caching, TTL locks, rate limiting), WebSockets or Razorpay webhooks, Docker + Docker Compose, GitHub Actions CI/CD, AWS (EC2/S3/RDS/IAM), Vitest/Playwright tests, and Applied AI (pgvector RAG, SSE streaming, Zod structured JSON, optional MCP server).',
    guardrail:
      'Stateless design so 1 module can later be extracted into Spring Boot in Month 7+.',
  },
]

export const BUILD_THEN_SCALE_LOOP = [
  {
    step: 1,
    text: 'Freeze the stack (no NestJS, GraphQL, Kafka, K8s until core ships)',
  },
  {
    step: 2,
    text: 'Pick 1 flagship domain with real concurrency, relational data & scaling tension',
  },
  {
    step: 3,
    text: 'Ship V1 Core Stack (Months 1–2) without AI crutches → update V1 resume',
  },
  {
    step: 4,
    text: 'Scale to V2 Differentiators (Months 3–4) → add keywords only AFTER shipping live → launch outreach',
  },
  {
    step: 5,
    text: 'Run Constant Core daily (Java DSA + Core CS + CGPA protection)',
  },
]

export interface FlagshipCandidate {
  id: FlagshipOptionId
  badge: string
  badgeTone: 'indigo' | 'emerald' | 'amber'
  title: string
  subtitle: string
  description: string
}

export const FLAGSHIP_CANDIDATES: FlagshipCandidate[] = [
  {
    id: 'option-1',
    badge: 'Recommended #1 — Widest Appeal',
    badgeTone: 'indigo',
    title: 'Multi-Tenant SaaS Workspace & AI Ops Desk',
    subtitle: 'Linear/Jira + Team Knowledge Base',
    description:
      'Widest appeal across funded SaaS, AI startups & Big-Company SDE internships; proves multi-tenant data isolation (org A never reads org B), RBAC, real-time collaboration, billing webhooks, and org-scoped RAG search.',
  },
  {
    id: 'option-2',
    badge: 'Strongest Backend Concurrency',
    badgeTone: 'emerald',
    title: 'High-Concurrency Event Ticketing & Slot Booking Engine',
    subtitle: 'BookMyShow / Eventbrite',
    description:
      'Strongest backend concurrency & system design talking point ("two users clicked Seat A12 at the same millisecond" solved with Redis TTL locks, DB transactions & idempotency keys).',
  },
  {
    id: 'option-3',
    badge: 'Strongest Commerce & Ops',
    badgeTone: 'amber',
    title: 'Real-Time D2C Order, Inventory & Support Control Tower',
    subtitle: 'Commerce & Fintech Ops',
    description:
      'Intuitive commerce/fintech domain showcasing Razorpay/payment webhooks, inventory concurrency locks, and merchant analytics.',
  },
]

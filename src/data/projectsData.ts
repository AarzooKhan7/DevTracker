export interface ProjectSchemaTable {
  name: string
  columns: string
  note?: string
}

export interface DsaCoreCsItem {
  topic: string
  detail: string
}

export interface BuildMilestone {
  id: string
  label: string
}

export interface ProjectLevel {
  id: string
  badge: string
  badgeTone: 'indigo' | 'emerald' | 'amber'
  title: string
  timeline: string
  techStack: string[]
  dsaAndCoreCs: DsaCoreCsItem[]
  milestones: BuildMilestone[]
  resumeBullets: string[]
}

export interface StructuredTechStackItem {
  name: string
  role: string
}

export interface StructuredTechStackCategory {
  category: string
  items: StructuredTechStackItem[]
}

export interface ResumeImpactItem {
  id: string
  issue: string
  tech: string[]
  bullet: string
}

export interface ProjectSpec {
  id: 'tiffino' | 'opspulse'
  tabTitle: string
  tabSubtitle: string
  title: string
  targetWindow: string
  realWorldProblem: string
  guardrail?: string
  schemaNote: string
  schemaTables: ProjectSchemaTable[]
  structuredTechStack: StructuredTechStackCategory[]
  resumeImpactMap: ResumeImpactItem[]
  levels: ProjectLevel[]
}

export const PROJECTS_DATA: ProjectSpec[] = [
  {
    id: 'tiffino',
    tabTitle: 'Project 1: Tiffino (Core Build)',
    tabSubtitle: 'Month 2 | Hard Cap: 3–4 Weeks',
    title: 'PROJECT 1: TIFFINO — SMART TIFFIN & MESS SUBSCRIPTION MANAGER',
    targetWindow: 'Month 2 (3–4 Weeks Hard Cap)',
    realWorldProblem:
      'Student tiffin/mess providers track daily lunches/dinners on paper registers, deal with last-minute meal skips, duplicate QR scans, and messy end-of-month billing disputes.',
    guardrail:
      'Keep it strictly focused on core full-stack fluency (NO Redis, Docker, WebSockets, or AI crutches in L1).',
    schemaNote: 'Core DB Schema (PostgreSQL + Prisma)',
    schemaTables: [
      {
        name: 'users',
        columns: 'id, name, email, password_hash, role: ADMIN | STUDENT, created_at',
      },
      {
        name: 'meal_plans',
        columns: 'id, name, monthly_price, meals_per_day, active',
      },
      {
        name: 'subscriptions',
        columns: 'id, user_id FK, plan_id FK, start_date, end_date, status',
      },
      {
        name: 'meal_logs',
        columns:
          'id, user_id FK, date, meal_type: LUNCH | DINNER, status: CONSUMED | SKIPPED, scanned_at',
        note: 'UNIQUE(user_id, date, meal_type)',
      },
      {
        name: 'monthly_bills',
        columns:
          'id, user_id FK, month, total_meals, skipped_meals, amount_due, paid_status',
      },
    ],
    levels: [
      {
        id: 'tiffino-l1',
        badge: 'L1: Foundation',
        badgeTone: 'indigo',
        title: 'Level 1 — Core Full-Stack MVP',
        timeline: 'Month 2 | Weeks 1–4',
        techStack: [
          'TypeScript',
          'React.js / Next.js',
          'Tailwind CSS',
          'Shadcn UI',
          'React Hook Form + Zod',
          'Node.js',
          'Express.js',
          'PostgreSQL',
          'Prisma ORM',
          'JWT (HttpOnly Cookies)',
          'RBAC',
          'Postman',
          'Vercel + Render',
        ],
        dsaAndCoreCs: [
          {
            topic: 'Hash Map / Lookup Sets',
            detail:
              'Fast grouping of daily meal attendance counts by student and date (O(N) aggregation instead of nested loops).',
          },
          {
            topic: 'Date/Interval Logic',
            detail:
              'Cutoff-time validation (e.g., blocking lunch skips after 10:30 AM IST) and subscription date-range overlaps.',
          },
          {
            topic: 'DBMS & Constraints',
            detail:
              'UNIQUE(user_id, date, meal_type) constraint preventing double QR scans at the database level + Foreign Keys + ACID transactions for monthly bill generation.',
          },
          {
            topic: 'Auth & HTTP',
            detail:
              'Password hashing (bcrypt), JWT expiry & refresh flow, role middleware (ADMIN vs STUDENT), REST status codes (409 Conflict on duplicate scan, 403 Forbidden on cutoff violation).',
          },
        ],
        milestones: [
          {
            id: 'tif-l1-1',
            label:
              'Set up PostgreSQL + Prisma schema & seed sample plans/students',
          },
          {
            id: 'tif-l1-2',
            label: 'Build JWT Auth + RBAC (ADMIN vs STUDENT middleware)',
          },
          {
            id: 'tif-l1-3',
            label:
              'Implement static QR generation & scan API with UNIQUE constraint double-scan protection',
          },
          {
            id: 'tif-l1-4',
            label:
              'Enforce meal-skip cutoff logic (10:30 AM lunch / 5:30 PM dinner) via Zod + server-side check',
          },
          {
            id: 'tif-l1-5',
            label:
              'Build automated monthly ledger calculation endpoint + admin billing dashboard',
          },
          {
            id: 'tif-l1-6',
            label:
              'Write clean Architecture README (ER diagram + trade-offs + local setup) & deploy live',
          },
        ],
        resumeBullets: [
          'Built Tiffino, a full-stack tiffin & mess subscription manager (TypeScript, React, Node.js, Express, PostgreSQL, Prisma) with JWT/RBAC authentication separating Admin and Student workflows.',
          'Engineered duplicate-proof QR attendance check-ins using a composite PostgreSQL UNIQUE(user_id, date, meal_type) constraint returning idempotent 409 Conflict handling for repeat scans.',
          'Automated server-validated meal-skip cutoffs and monthly billing ledgers with Zod validation and transactional SQL aggregations, eliminating manual register tracking.',
        ],
      },
      {
        id: 'tiffino-l2',
        badge: 'L2: Production',
        badgeTone: 'emerald',
        title:
          'Level 2 — Optional Polish (Only if finishing early — Skip if Month 3 starts)',
        timeline: 'Optional End of Month 2',
        techStack: [
          'Vitest / Supertest',
          'GitHub Actions CI',
          'CSV/PDF Bill Export',
        ],
        dsaAndCoreCs: [
          {
            topic: 'Boundary & Concurrency Integration Tests',
            detail:
              'Automated integration testing for boundary timestamps and concurrent duplicate-scan requests.',
          },
        ],
        milestones: [
          {
            id: 'tif-l2-1',
            label:
              'Write 5+ Supertest API tests covering cutoff rules, RBAC denials & double-scan conflicts',
          },
          {
            id: 'tif-l2-2',
            label: 'Add 1-click CSV/PDF monthly invoice download',
          },
          {
            id: 'tif-l2-3',
            label:
              'Add GitHub Actions CI workflow running typecheck + tests on every PR',
          },
        ],
        resumeBullets: [
          'Added automated API integration tests (Vitest/Supertest) and a GitHub Actions CI pipeline validating RBAC rules, cutoff timestamps, and duplicate QR scan rejection on every PR.',
        ],
      },
    ],
    structuredTechStack: [
      {
        category: 'Frontend',
        items: [
          {
            name: 'TypeScript',
            role: 'End-to-end type safety across meal logs, plans, and API responses.',
          },
          {
            name: 'React.js / Next.js',
            role: 'Student QR pass view and Admin daily attendance/billing dashboard.',
          },
          {
            name: 'Tailwind CSS + Shadcn UI',
            role: 'Clean, responsive tables, modals, and status badges.',
          },
          {
            name: 'React Hook Form + Zod',
            role: 'Client/server validation for meal-skip cutoff forms and plan creation.',
          },
        ],
      },
      {
        category: 'Backend & APIs',
        items: [
          {
            name: 'Node.js + Express.js',
            role: 'Layered REST API (routes -> controllers -> services -> repositories).',
          },
          {
            name: 'JWT (HttpOnly Cookies) + bcrypt',
            role: 'Stateless auth separating ADMIN and STUDENT roles (RBAC).',
          },
        ],
      },
      {
        category: 'Database & ORM',
        items: [
          {
            name: 'PostgreSQL',
            role: 'Relational schema with Foreign Keys, ACID transactions, and composite UNIQUE constraints.',
          },
          {
            name: 'Prisma ORM',
            role: 'Type-safe migrations, CRUD queries, and transactional monthly bill generation.',
          },
        ],
      },
      {
        category: 'Testing, CI/CD & Deployment (L2 Polish)',
        items: [
          {
            name: 'Vitest + Supertest',
            role: 'Integration tests for cutoff timestamps, RBAC, and double-scan conflicts.',
          },
          {
            name: 'GitHub Actions',
            role: 'Automated typecheck + test pipeline on every Pull Request.',
          },
          {
            name: 'Vercel + Render / Railway',
            role: 'Live public deployment with managed PostgreSQL.',
          },
        ],
      },
    ],
    resumeImpactMap: [
      {
        id: 'tif-imp-1',
        issue: 'Duplicate QR Attendance Scans',
        tech: ['PostgreSQL UNIQUE Constraint', 'REST API (409 Conflict)', 'Prisma'],
        bullet:
          'Eliminated duplicate meal check-ins (X) with 0 double-counted meals across repeat QR scans (Y) by enforcing a composite PostgreSQL UNIQUE(user_id, date, meal_type) constraint returning idempotent 409 Conflict responses (Z).',
      },
      {
        id: 'tif-imp-2',
        issue: 'Last-Minute Meal Skip Disputes',
        tech: ['Node.js', 'Express.js', 'Zod', 'Server-Side Date Validation'],
        bullet:
          'Prevented late meal-cancellation losses (X) by enforcing 100% server-validated IST cutoff windows (10:30 AM lunch / 5:30 PM dinner) (Y) using Zod schemas and Express service-layer timestamp checks (Z).',
      },
      {
        id: 'tif-imp-3',
        issue: 'Error-Prone Manual Monthly Billing',
        tech: [
          'PostgreSQL Transactions ($transaction)',
          'SQL Aggregations',
          'Hash Map Grouping',
        ],
        bullet:
          'Automated end-of-month student billing ledgers (X), cutting manual tally time from hours to under [1 second] per batch (Y) via transactional Prisma/PostgreSQL aggregations over consumed and skipped meal logs (Z).',
      },
      {
        id: 'tif-imp-4',
        issue: 'Unauthorized Admin Access',
        tech: ['JWT (HttpOnly Cookies)', 'bcrypt', 'RBAC Middleware'],
        bullet:
          'Secured student and billing endpoints against unauthorized access (X) across ADMIN and STUDENT roles (Y) by implementing bcrypt password hashing, HttpOnly JWT sessions, and role-checking Express middleware (Z).',
      },
      {
        id: 'tif-imp-5',
        issue: 'Uncaught Regressions on Cutoff Rules (L2)',
        tech: ['Vitest', 'Supertest', 'GitHub Actions CI'],
        bullet:
          'Prevented regression bugs on billing and cutoff logic (X) across [5+] critical edge cases (Y) by adding Supertest API integration tests triggered automatically via GitHub Actions on every PR (Z).',
      },
    ],
  },
  {
    id: 'opspulse',
    tabTitle: 'Project 2: OpsPulse (Flagship)',
    tabSubtitle: 'Months 3–6+ | Customized Phone Cases',
    title:
      'PROJECT 2: OPSPULSE — D2C RETURN, DISPATCH & SUPPORT CONTROL TOWER (CUSTOMIZED PHONE CASES)',
    targetWindow: 'Months 3–6+ (Flagship Scalable System)',
    realWorldProblem:
      'Built directly for Customized Phone Cases (customizedphonecase.in) — handles custom phone model & personalization lines, COD fake-order risk, partial stockouts on popular models (e.g., iPhone 16 / OnePlus), NDR (Non-Delivery Report) retries, Razorpay/Shiprocket webhook mismatches, and repetitive "Where is my order?" support messages.',
    schemaNote: 'Core DB Schema (PostgreSQL + Prisma)',
    schemaTables: [
      {
        name: 'workspaces',
        columns: 'id, name, slug, created_at',
        note: 'Multi-tenant isolation (Customized Phone Cases, future brands)',
      },
      {
        name: 'users',
        columns:
          'id, workspace_id FK, email, password_hash, role: OWNER | SUPPORT_AGENT | DISPATCH',
      },
      {
        name: 'skus',
        columns:
          'id, workspace_id FK, phone_model, case_type, stock_qty, reserved_qty, reorder_level',
      },
      {
        name: 'orders',
        columns:
          'id, workspace_id FK, external_order_id, customer_name, payment_mode: PREPAID | COD, risk_score, status, personalization_text, created_at',
      },
      {
        name: 'order_items',
        columns: 'id, order_id FK, sku_id FK, qty, unit_price',
      },
      {
        name: 'ndr_events',
        columns:
          'id, order_id FK, attempt_no, reason, status: OPEN | REATTEMPT | RTO, next_action_at',
      },
      {
        name: 'webhook_logs',
        columns:
          'id, workspace_id FK, provider: RAZORPAY | SHIPROCKET, idempotency_key UNIQUE, payload_json, status, received_at',
      },
      {
        name: 'policy_chunks',
        columns: 'id, workspace_id FK, source_doc, content, embedding vector(768)',
        note: 'Added in L3 AI',
      },
    ],
    levels: [
      {
        id: 'opspulse-l1',
        badge: 'L1: Foundation',
        badgeTone: 'indigo',
        title: 'Level 1 — V1 Core Multi-Tenant Platform',
        timeline: 'Months 3–4',
        techStack: [
          'TypeScript',
          'Next.js (App Router)',
          'Tailwind CSS',
          'Shadcn UI',
          'TanStack Query',
          'Zustand',
          'React Hook Form + Zod',
          'Node.js',
          'Express.js',
          'PostgreSQL',
          'Prisma ORM',
          'JWT + RBAC',
        ],
        dsaAndCoreCs: [
          {
            topic: 'Multi-Tenant Isolation & Indexing',
            detail:
              'Composite B-Tree indexes on (workspace_id, status, created_at) so Org A never queries Org B and dashboard filters stay fast (EXPLAIN ANALYZE).',
          },
          {
            topic: 'SQL Aggregations & Window Functions',
            detail:
              'Revenue, COD-vs-Prepaid ratio, and NDR recovery rate grouped by phone model and week.',
          },
          {
            topic: 'Search, Filtering & Sorting',
            detail:
              'Cursor/offset pagination, debounced search, and multi-filter query builders.',
          },
          {
            topic: 'State Machines',
            detail:
              'Valid order lifecycle transitions (PLACED -> PACKED -> SHIPPED -> NDR -> DELIVERED | RTO) preventing invalid status jumps.',
          },
        ],
        milestones: [
          {
            id: 'ops-l1-1',
            label:
              'Design multi-tenant PostgreSQL schema (workspaces, skus, orders, ndr_events, webhook_logs)',
          },
          {
            id: 'ops-l1-2',
            label:
              'Build RBAC (OWNER, SUPPORT_AGENT, DISPATCH) ensuring strict workspace_id scoping on every query',
          },
          {
            id: 'ops-l1-3',
            label:
              'Build Orders & Custom Phone Model Inventory CRUD + state-machine status transitions',
          },
          {
            id: 'ops-l1-4',
            label:
              'Build Next.js App Router dashboard with TanStack Query caching, filters, pagination & Zustand UI state',
          },
          {
            id: 'ops-l1-5',
            label:
              'Add NDR follow-up tracker for failed delivery attempts with priority sorting',
          },
        ],
        resumeBullets: [
          'Architected OpsPulse, a multi-tenant D2C order, inventory, and NDR control tower (Next.js App Router, TypeScript, Node.js, Express, PostgreSQL, Prisma) built for Customized Phone Cases with strict workspace-scoped RBAC.',
          'Modeled a relational order-lifecycle state machine with composite PostgreSQL indexes on (workspace_id, status, created_at), TanStack Query caching, and cursor-paginated filtering across custom phone model SKUs.',
        ],
      },
      {
        id: 'opspulse-l2',
        badge: 'L2: Production',
        badgeTone: 'emerald',
        title: 'Level 2 — V2 Scale, Concurrency, Cloud & CI/CD',
        timeline: 'Month 5',
        techStack: [
          'Redis (Caching, Locks, Rate Limiting)',
          'BullMQ (Background Queues)',
          'Webhooks (HMAC Verification & Idempotency)',
          'Docker & Docker Compose',
          'GitHub Actions CI/CD',
          'AWS (EC2, RDS, S3 Presigned URLs, IAM)',
          'Vitest / Playwright',
        ],
        dsaAndCoreCs: [
          {
            topic: 'Concurrency & Distributed Locks',
            detail:
              'Redis SET NX EX lock + PostgreSQL SELECT FOR UPDATE / $transaction preventing overselling the last phone case SKU when two orders hit simultaneously.',
          },
          {
            topic: 'Hash-Based Idempotency',
            detail:
              'Deduplicating retried Razorpay/Shiprocket webhooks using unique idempotency_key hashes + HMAC-SHA256 signature verification.',
          },
          {
            topic: 'Rate Limiting (Sliding/Fixed Window)',
            detail:
              'Redis counters protecting public order-tracking endpoints from abuse.',
          },
          {
            topic: 'Priority Queue / Background Jobs',
            detail:
              'BullMQ scheduling delayed NDR retry reminders and low-stock alerts off the main request thread.',
          },
          {
            topic: 'Cloud & Containers',
            detail:
              'Multi-stage Dockerfiles, Compose healthchecks (api + postgres + redis), automated CI/CD deploy to AWS EC2 + RDS, and S3 presigned URLs for damaged-case return photo uploads.',
          },
        ],
        milestones: [
          {
            id: 'ops-l2-1',
            label:
              'Implement HMAC-verified Razorpay/Shiprocket webhook handler with idempotency_key deduplication',
          },
          {
            id: 'ops-l2-2',
            label:
              'Add Redis SET NX EX lock + DB transaction preventing concurrent SKU overselling',
          },
          {
            id: 'ops-l2-3',
            label:
              'Add Redis rate limiting on public tracking API + BullMQ queue for NDR follow-up jobs',
          },
          {
            id: 'ops-l2-4',
            label:
              'Add S3 presigned URL upload flow for customer damaged-case return proof images',
          },
          {
            id: 'ops-l2-5',
            label:
              'Containerize api + postgres + redis with multi-stage Dockerfile & Docker Compose healthchecks',
          },
          {
            id: 'ops-l2-6',
            label:
              'Set up GitHub Actions CI/CD (typecheck -> Vitest/Playwright -> Docker build -> AWS deploy)',
          },
        ],
        resumeBullets: [
          'Prevented concurrent inventory overselling and duplicate webhook updates by combining Redis SET NX EX locks, PostgreSQL transactions, HMAC-SHA256 verification, and unique idempotency keys for Razorpay/Shiprocket events.',
          'Offloaded NDR follow-up reminders and low-stock alerts to BullMQ (Redis) background queues and protected public tracking APIs with Redis rate limiting.',
          'Containerized the full stack with Docker Compose (API, PostgreSQL, Redis), automated builds/tests via GitHub Actions CI/CD, and deployed to AWS (EC2, RDS, S3 presigned URLs).',
        ],
      },
      {
        id: 'opspulse-l3',
        badge: 'L3: Enterprise / Scale',
        badgeTone: 'amber',
        title: 'Level 3 — V2.5 Applied AI & V3 Enterprise Java Extraction',
        timeline: 'Month 6 → Month 7+',
        techStack: [
          'Gemini / OpenAI API',
          'Vercel AI SDK (SSE Streaming)',
          'PostgreSQL pgvector (RAG)',
          'Zod Structured JSON',
          'Spring Boot 3 (Java — Month 7+)',
          'Apache Kafka (Month 7+)',
        ],
        dsaAndCoreCs: [
          {
            topic: 'Vector Similarity Search (Cosine Distance)',
            detail:
              'Chunking real return/shipping policy PDFs into embeddings inside pgvector for grounded top-K retrieval.',
          },
          {
            topic: 'Structured Output & Guardrails',
            detail:
              'Zod-validated COD risk scoring ({ riskScore: 0-100, tier, reasons[], recommendedAction }), prompt-injection sanitization, token/cost logging, and fallback handling on LLM timeouts.',
          },
          {
            topic: 'Event-Driven Microservices (Month 7+)',
            detail:
              'Extracting the Inventory & Order Engine into a standalone Java + Spring Boot 3 service communicating via Apache Kafka topics (order.placed, inventory.reserved, ndr.triggered).',
          },
        ],
        milestones: [
          {
            id: 'ops-l3-1',
            label:
              'Build PDF ingestion & chunking pipeline storing embeddings in PostgreSQL pgvector',
          },
          {
            id: 'ops-l3-2',
            label:
              'Build streaming SSE support assistant drafting return/shipping replies with grounded policy citations',
          },
          {
            id: 'ops-l3-3',
            label:
              'Add Zod-validated AI COD risk scorer with token/cost logging & fallback handling',
          },
          {
            id: 'ops-l3-4',
            label:
              '(Month 7+ MNC Upgrade) Extract Order & Inventory module into standalone Java Spring Boot 3 service + Kafka events',
          },
        ],
        resumeBullets: [
          'Integrated a RAG support copilot (Gemini API + PostgreSQL pgvector + SSE streaming) over real return/shipping policy PDFs with grounded citations, token-cost tracking, and fallback error handling.',
          'Built a structured-output COD risk scorer (Zod JSON) flagging high-risk orders prior to dispatch with actionable verification prompts.',
          '(After Month 7) Extracted the core Order & Inventory engine into a Java 21 + Spring Boot 3 microservice decoupled via Apache Kafka event topics (order.placed, inventory.reserved, ndr.triggered).',
        ],
      },
    ],
    structuredTechStack: [
      {
        category: 'Frontend',
        items: [
          {
            name: 'TypeScript + Next.js (App Router)',
            role: 'Multi-tenant merchant workspace, layouts, and server/client data fetching.',
          },
          {
            name: 'Tailwind CSS + Shadcn UI',
            role: 'Order tables, NDR queues, SKU inventory alerts, and responsive control tower UI.',
          },
          {
            name: 'TanStack Query',
            role: 'Cached API fetching, background refetching, cursor pagination, and optimistic updates.',
          },
          {
            name: 'Zustand',
            role: 'Lightweight global UI state (active workspace switcher, filters, drawer state).',
          },
          {
            name: 'React Hook Form + Zod',
            role: 'Strict validation for custom phone model SKUs, personalization text, and return forms.',
          },
        ],
      },
      {
        category: 'Backend, APIs & Messaging',
        items: [
          {
            name: 'Node.js + Express.js',
            role: 'Layered TypeScript backend with order lifecycle state machine & centralized error handling.',
          },
          {
            name: 'JWT + RBAC (Workspace-Scoped)',
            role: 'Strict isolation between OWNER, SUPPORT_AGENT, and DISPATCH roles.',
          },
          {
            name: 'HMAC Webhooks',
            role: 'Verified Razorpay & Shiprocket webhook ingestion with unique idempotency keys.',
          },
          {
            name: 'BullMQ (Redis)',
            role: 'Async background job queues for NDR follow-up reminders and low-stock alerts.',
          },
        ],
      },
      {
        category: 'Database & Caching',
        items: [
          {
            name: 'PostgreSQL + Prisma ORM',
            role: 'Multi-tenant schema with composite B-Tree indexes & pgvector embeddings (L3).',
          },
          {
            name: 'Redis',
            role: 'SET NX EX distributed locks (anti-overselling), sliding-window rate limiting, and hot-query caching.',
          },
        ],
      },
      {
        category: 'Cloud, DevOps & Testing',
        items: [
          {
            name: 'Docker & Docker Compose',
            role: 'Multi-stage Dockerfile orchestrating API + PostgreSQL + Redis with healthchecks.',
          },
          {
            name: 'AWS (EC2, RDS, S3 Presigned URLs, IAM)',
            role: 'Cloud hosting, managed DB, and direct damaged-return photo uploads.',
          },
          {
            name: 'GitHub Actions CI/CD',
            role: 'Automated lint, typecheck, Vitest/Playwright tests, Docker build, and deploy pipeline.',
          },
        ],
      },
      {
        category: 'Applied AI & Enterprise Scale (L3 / Month 7+)',
        items: [
          {
            name: 'Gemini / OpenAI API + Vercel AI SDK',
            role: 'Streaming SSE support copilot and Zod-structured COD risk scoring.',
          },
          {
            name: 'PostgreSQL pgvector (RAG)',
            role: 'Grounded return/shipping policy retrieval with exact citations.',
          },
          {
            name: 'Java 21 + Spring Boot 3 + Apache Kafka (Month 7+)',
            role: 'Extracted Order & Inventory microservice communicating via async events.',
          },
        ],
      },
    ],
    resumeImpactMap: [
      {
        id: 'ops-imp-1',
        issue: 'Multi-Tenant Data Leaks & Slow Order Filters',
        tech: ['PostgreSQL Composite Indexes', 'Prisma', 'EXPLAIN ANALYZE', 'RBAC'],
        bullet:
          'Ensured strict multi-tenant data isolation and cut filtered order-query latency by [X%] (to <[Y]ms) across custom phone model SKUs by scoping every query to workspace_id with composite B-Tree indexes on (workspace_id, status, created_at) (Z).',
      },
      {
        id: 'ops-imp-2',
        issue: 'Concurrent Inventory Overselling on Hot Models',
        tech: ['Redis (SET NX EX)', 'PostgreSQL Transactions ($transaction)'],
        bullet:
          'Eliminated overselling race conditions on last-unit SKUs (X) under simulated concurrent checkouts (Y) by pairing Redis SET NX EX distributed locks with atomic PostgreSQL transactions (Z).',
      },
      {
        id: 'ops-imp-3',
        issue: 'Duplicate / Spoofed Razorpay & Shiprocket Webhooks',
        tech: ['HMAC-SHA256', 'Idempotency Keys', 'Express.js'],
        bullet:
          'Prevented duplicate order status updates and spoofed payment callbacks (X) with 100% idempotent webhook processing (Y) using HMAC-SHA256 signature verification and unique idempotency_key database constraints (Z).',
      },
      {
        id: 'ops-imp-4',
        issue: 'Public Tracking Abuse & Main-Thread NDR Delays',
        tech: ['Redis Rate Limiting', 'BullMQ Background Queues'],
        bullet:
          'Protected public order-tracking endpoints from traffic spikes and offloaded NDR follow-up jobs off the main thread (X), maintaining responsive API latency under [Y req/s] (Y) via Redis rate limiting and BullMQ retry queues (Z).',
      },
      {
        id: 'ops-imp-5',
        issue: 'Manual Deployment & Damaged-Return Photo Uploads',
        tech: [
          'Docker Compose',
          'GitHub Actions CI/CD',
          'AWS (EC2, RDS, S3 Presigned URLs)',
        ],
        bullet:
          'Standardized reproducible deployments and bypassed API server bandwidth bottlenecks for return-proof images (X) across api + postgres + redis (Y) using multi-stage Docker Compose, GitHub Actions CI/CD, and AWS S3 presigned URLs (Z).',
      },
      {
        id: 'ops-imp-6',
        issue: 'Repetitive "Where Is My Order?" Support & COD Risk (L3 AI)',
        tech: [
          'Gemini API',
          'PostgreSQL pgvector (RAG)',
          'Vercel AI SDK (SSE)',
          'Zod JSON',
        ],
        bullet:
          'Automated policy-grounded support replies and high-risk COD flagging (X) with structured risk tiers and source citations (Y) by building a streaming SSE RAG copilot over pgvector and Zod-validated LLM outputs with fallback handling (Z).',
      },
      {
        id: 'ops-imp-7',
        issue: 'Monolith Bottleneck Under Scale (L3 — Month 7+ Java Upgrade)',
        tech: ['Java 21', 'Spring Boot 3', 'Apache Kafka'],
        bullet:
          'Decoupled high-churn inventory updates from the core control tower (X) via async event processing (order.placed, inventory.reserved, ndr.triggered) (Y) by extracting a standalone Java Spring Boot 3 microservice integrated with Apache Kafka (Z).',
      },
    ],
  },
]

export type SyllabusSource = 'W3Schools' | 'Official Docs'

export type StackId =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'typescript'
  | 'java'
  | 'java-internals'
  | 'dsa'
  | 'react'
  | 'nextjs'
  | 'frontend-startup-ui'
  | 'redux-toolkit'
  | 'nodejs'
  | 'express-apis'
  | 'nestjs-graphql'
  | 'sql'
  | 'postgresql'
  | 'mysql'
  | 'mongodb'
  | 'prisma-drizzle'
  | 'redis'
  | 'git'
  | 'bash-linux'
  | 'docker'
  | 'aws-core'
  | 'cicd'
  | 'applied-ai'
  | 'testing-js'
  | 'core-cs'
  | 'spring-boot'
  | 'mass-recruiter-gates'
  | 'microservices-kafka'
  | 'k8s-terraform-obs'
  | 'lld-hld'

export interface StackTopic {
  id: string
  order: number
  title: string
}

export interface StackSyllabus {
  id: StackId
  name: string
  source: SyllabusSource
  url: string
  topics: StackTopic[]
}

export interface SyllabusTrackGroup {
  category: string
  stackIds: StackId[]
}

export interface SyllabusTrack {
  id: 'track-1' | 'track-2' | 'track-3' | 'track-4'
  tabTitle: string
  subtitle: string
  groups: SyllabusTrackGroup[]
}

function makeStack(
  id: StackId,
  name: string,
  source: SyllabusSource,
  url: string,
  rawTopics: string[],
): StackSyllabus {
  return {
    id,
    name,
    source,
    url,
    topics: rawTopics.map((title, idx) => ({
      id: `${id}::${idx + 1}`,
      order: idx + 1,
      title,
    })),
  }
}

export const STACK_SYLLABI: Record<StackId, StackSyllabus> = {
  html5: makeStack('html5', 'HTML5', 'W3Schools', 'https://www.w3schools.com/html/', [
    'HTML Introduction',
    'HTML Editors & Basic Structure',
    'HTML Elements',
    'HTML Attributes',
    'Headings & Paragraphs',
    'HTML Styles & Formatting',
    'Links & Images',
    'Tables',
    'Lists (Ordered/Unordered/Description)',
    'Block & Inline Elements',
    'Classes & Id',
    'HTML Forms & Form Elements',
    'Input Types & Input Attributes',
    'Semantic HTML5 Elements',
    'HTML Accessibility Basics',
  ]),

  css3: makeStack('css3', 'CSS3', 'W3Schools', 'https://www.w3schools.com/css/', [
    'CSS Syntax & Selectors',
    'Colors & Backgrounds',
    'Borders, Margins & Padding',
    'Box Model (Height/Width/Outline)',
    'Typography & Fonts',
    'Display & Visibility',
    'Positioning (static, relative, absolute, fixed, sticky)',
    'Z-index & Overflow',
    'Pseudo-classes & Pseudo-elements',
    'CSS Flexbox',
    'CSS Grid Layout',
    'Media Queries (Responsive Web Design)',
    'CSS Variables (--var)',
    'Transitions & Animations',
  ]),

  javascript: makeStack(
    'javascript',
    'JavaScript (ES6+)',
    'W3Schools',
    'https://www.w3schools.com/js/',
    [
      'JS Introduction & Output',
      'Statements, Syntax & Comments',
      'Variables (let, const, var)',
      'Operators & Arithmetic',
      'Data Types',
      'Functions',
      'Objects (Properties, Methods, Constructors)',
      'Events',
      'Strings, String Methods & Templates',
      'Numbers, BigInt & Number Methods',
      'Arrays & Array Methods',
      'Array Search, Sort & Iteration (map, filter, reduce)',
      'Dates, Math & Random',
      'Booleans, Comparisons & Conditionals (if/else, switch)',
      'Loops (for, for in, for of, while, break/continue)',
      'Iterables, Sets & Maps',
      'typeof & Type Conversion',
      'Destructuring & Spread/Rest',
      'RegExp',
      'Errors (try/catch/throw)',
      'Scope, Hoisting & Strict Mode',
      'this Keyword & Arrow Functions',
      'Object Prototypes & Getters/Setters',
      'Function call(), apply(), bind() & Closures',
      'JS Classes (Intro, Inheritance, Static)',
      'JS Modules (import/export)',
      'JS JSON (parse/stringify)',
      'JS Callbacks',
      'JS Asynchronous & Event Loop (Microtasks vs Macrotasks)',
      'JS Promises (then, catch, Promise.all/allSettled)',
      'JS async/await',
      'HTML DOM (Methods, Document, Elements, CSS/HTML)',
      'DOM Events, addEventListener & Event Delegation',
      'Browser BOM (window, location, setTimeout/setInterval, Cookies)',
      'Web Storage API (localStorage/sessionStorage)',
      'Web Fetch API & Error Handling',
      'JS Debugging (DevTools & Network Tab)',
    ],
  ),

  typescript: makeStack(
    'typescript',
    'TypeScript',
    'W3Schools',
    'https://www.w3schools.com/typescript/',
    [
      'TS Introduction',
      'TS Get Started (tsconfig.json, strict: true)',
      'TS Simple Types (string, number, boolean)',
      'TS Special Types (any, unknown, never, undefined, null)',
      'TS Arrays (readonly)',
      'TS Tuples',
      'TS Object Types (Optional Properties & Index Signatures)',
      'TS Enums',
      'TS Type Aliases & Interfaces',
      'TS Union Types & Type Narrowing (Discriminated Unions)',
      'TS Functions (Return, Parameter, Optional, Rest)',
      'TS Casting (as, <>)',
      'TS Classes (Modifiers, readonly, Inheritance, implements, Abstract)',
      'TS Basic Generics',
      'TS Utility Types (Partial, Required, Record, Omit, Pick, Exclude, ReturnType)',
      'TS keyof',
      'TS Null & Undefined (Optional Chaining ?., Nullish Coalescing ??)',
      'TS Definitely Typed (@types)',
      'TS 5.x Updates',
    ],
  ),

  java: makeStack(
    'java',
    'Java (Core + Collections)',
    'W3Schools',
    'https://www.w3schools.com/java/',
    [
      'Java Intro & Get Started (JDK 17/21)',
      'Java Syntax, Output & Comments',
      'Java Variables & Data Types',
      'Java Type Casting',
      'Java Operators',
      'Java Strings & StringBuilder',
      'Java Math & Booleans',
      'Java if...else & Switch',
      'Java Loops (while, for, for-each, break/continue)',
      'Java Arrays & Multi-Dimensional Arrays',
      'Java Methods, Parameters & Overloading',
      'Java Scope & Recursion',
      'Java OOP (Classes & Objects)',
      'Class Attributes, Methods & Constructors',
      'Java Modifiers (Access & Non-Access)',
      'Java Encapsulation (getters/setters)',
      'Java Packages & API',
      'Java Inheritance (extends, super)',
      'Java Polymorphism (Overloading vs Overriding)',
      'Java Inner Classes',
      'Java Abstraction & Interfaces',
      'Java Enums',
      'User Input (Scanner) & Date/Time',
      'Java ArrayList & LinkedList',
      'Java List Sorting (Comparable & Comparator)',
      'Java HashMap, LinkedHashMap & TreeMap',
      'Java HashSet, TreeSet & Iterator',
      'PriorityQueue & ArrayDeque (DSA Toolkit)',
      'Java Wrapper Classes & Autoboxing',
      'Java Exceptions (try/catch/finally/throw/throws)',
      'Java RegEx',
      'Java Threads (Thread vs Runnable)',
      'Java Lambda Expressions',
      'Java File Handling',
    ],
  ),

  'java-internals': makeStack(
    'java-internals',
    'Core Java Internals (Month 7+ / Enterprise)',
    'Official Docs',
    'https://docs.oracle.com/en/java/',
    [
      'HashMap Internal Working (Hashing, Buckets, Treeify, equals() & hashCode())',
      'Java Streams API (map, filter, flatMap, reduce, collect, groupingBy)',
      'Optional & Functional Interfaces',
      'JVM Architecture (ClassLoader, Heap/Stack/Metaspace, Garbage Collection)',
      'Multithreading & Concurrency (ExecutorService, CompletableFuture, synchronized, volatile, ConcurrentHashMap)',
      'Java 17/21 Modern Features (Records, Sealed Classes, Pattern Matching, Virtual Threads)',
    ],
  ),

  dsa: makeStack('dsa', 'DSA (in Java)', 'W3Schools', 'https://www.w3schools.com/dsa/', [
    'DSA Introduction',
    'Simple Algorithm (Fibonacci — Loop & Recursion)',
    'DSA Arrays',
    'DSA Bubble Sort',
    'DSA Selection Sort',
    'DSA Insertion Sort',
    'DSA Quick Sort',
    'DSA Counting Sort',
    'DSA Radix Sort',
    'DSA Merge Sort',
    'DSA Linear Search',
    'DSA Binary Search',
    'DSA Linked Lists (In Memory, Singly/Doubly/Circular Types)',
    'Linked List Operations (Traverse, Insert, Delete, Reverse)',
    'DSA Stacks',
    'DSA Queues',
    'DSA Hash Tables (Hash Functions & Collisions)',
    'DSA Hash Sets',
    'DSA Hash Maps',
    'DSA Trees & Binary Trees',
    'Binary Tree Traversals (Pre-order, In-order, Post-order)',
    'Binary Tree Array Implementation & Level-Order BFS',
    'DSA Binary Search Trees (Search, Insert, Delete, Lowest Value)',
    'DSA AVL Trees (Balance Factor & Rotations)',
    'DSA Graphs & Representations (Adjacency Matrix vs List)',
    'Graph Traversal (DFS & BFS)',
    'Graph Cycle Detection',
    "Shortest Path — Dijkstra's Algorithm",
    'Shortest Path — Bellman-Ford Algorithm',
    "Minimum Spanning Tree (Prim's & Kruskal's)",
    'Maximum Flow Basics',
    'Dynamic Programming (Memoization, Tabulation, 0/1 Knapsack, LCS)',
    'DSA Time & Space Complexity (Big-O Audit)',
    'NeetCode 150 / Striver SDE Timed Practice (Two Pointers, Sliding Window, Heaps, Backtracking, Greedy)',
  ]),

  react: makeStack('react', 'React.js', 'W3Schools', 'https://www.w3schools.com/react/', [
    'React Intro & Get Started (Vite + TS)',
    'React ES6 Refresher',
    'React Render HTML & JSX',
    'React Components (Functional)',
    'React Props & Composition',
    'React Events',
    'React Conditionals',
    'React Lists & Keys',
    'React Forms (Controlled Components)',
    'React Router',
    'React Memo',
    'React CSS Styling',
    'What is a Hook?',
    'useState Hook',
    'useEffect Hook (Dependencies, Cleanup, AbortController)',
    'useContext Hook',
    'useRef Hook',
    'useReducer Hook',
    'useCallback Hook',
    'useMemo Hook',
    'Custom Hooks (useDebounce, useLocalStorage)',
    'Error Boundaries & Performance Profiling',
  ]),

  nextjs: makeStack(
    'nextjs',
    'Next.js (App Router)',
    'Official Docs',
    'https://nextjs.org/docs',
    [
      'App Router Project Structure & File-Based Routing',
      'Nested Layouts (layout.tsx) & Route Groups',
      'Dynamic & Catch-All Routes ([id])',
      'Navigation (<Link>, useRouter, redirect)',
      'Server Components vs Client Components ("use client")',
      'Data Fetching, Caching & Revalidation (SSR, SSG, ISR)',
      'Streaming & Suspense (loading.tsx)',
      'Error Handling (error.tsx, not-found.tsx)',
      'Route Handlers (app/api/.../route.ts)',
      'Server Actions & Form Mutations',
      'Middleware (middleware.ts)',
      'Environment Variables (NEXT_PUBLIC_ vs Server-only) & SEO Metadata',
    ],
  ),

  'frontend-startup-ui': makeStack(
    'frontend-startup-ui',
    'Tailwind, Shadcn, TanStack Query, Zustand, RHF & Zod',
    'Official Docs',
    'https://tailwindcss.com/docs',
    [
      'Tailwind CSS Utility-First Layout (Flexbox, Grid, Responsive Breakpoints, Dark Mode)',
      'Shadcn UI & Radix Accessibility Primitives (Dialog, Table, Dropdown, Toast)',
      'Zod Schema Validation (z.object, .refine(), z.infer, safeParse)',
      'React Hook Form (useForm, zodResolver, Field Errors & Loading States)',
      'TanStack Query (QueryClient, useQuery, staleTime/gcTime, Pagination)',
      'TanStack Mutations (useMutation, invalidateQueries, Optimistic Updates)',
      'TanStack Table / Router Basics',
      'Zustand Global UI State (Typed Stores, Selectors, Persist Middleware)',
    ],
  ),

  'redux-toolkit': makeStack(
    'redux-toolkit',
    'Redux Toolkit (Enterprise React)',
    'Official Docs',
    'https://redux-toolkit.js.org/',
    [
      'Redux Architecture (Store, Actions, Reducers, Unidirectional Flow)',
      'configureStore & createSlice (Immer Immutability)',
      'useSelector & useDispatch with TypeScript',
      'Async Logic with createAsyncThunk',
      'RTK Query Basics for API Caching',
    ],
  ),

  nodejs: makeStack('nodejs', 'Node.js', 'W3Schools', 'https://www.w3schools.com/nodejs/', [
    'Node.js Introduction & Get Started',
    'Node.js Modules (CommonJS vs ESM)',
    'Node.js HTTP Module',
    'Node.js File System (fs Async/Promises)',
    'Node.js URL Module & Path Module',
    'Node.js NPM & package.json',
    'Node.js Events (EventEmitter)',
    'Streams, Buffers & Process Environment (dotenv)',
    'Node.js Event Loop & Non-Blocking I/O',
  ]),

  'express-apis': makeStack(
    'express-apis',
    'Express.js, REST APIs, Auth & Real-Time',
    'Official Docs',
    'https://expressjs.com/',
    [
      'Express + TypeScript Setup (tsx)',
      'Layered Architecture (routes -> controllers -> services -> repositories)',
      'Custom Middleware & Request Lifecycle',
      'Centralized Error Handling (AppError + Async Wrapper)',
      'Zod Request Validation Middleware',
      'Security Headers (Helmet, CORS, Rate Limiting, Logging)',
      'REST API Design (Pagination, Filtering, Sorting, Idempotency Keys)',
      'Password Hashing (bcrypt/argon2)',
      'JWT Access & Refresh Token Rotation (HttpOnly Cookies)',
      'OAuth 2.0 (Google Login)',
      'Role-Based Access Control (RBAC)',
      'WebSockets (Socket.io / ws) Real-Time Updates',
      'Server-Sent Events (SSE)',
      'Webhooks (HMAC Signature Verification & Idempotency)',
      'Payment Gateway Integration (Razorpay / PayU / Stripe)',
    ],
  ),

  'nestjs-graphql': makeStack(
    'nestjs-graphql',
    'NestJS & GraphQL (Startup Scale)',
    'Official Docs',
    'https://docs.nestjs.com/',
    [
      'NestJS Architecture (Modules, Controllers, Providers, Dependency Injection)',
      'Pipes, Guards, Interceptors & Exception Filters',
      'NestJS + Prisma/TypeORM & JWT Auth',
      'GraphQL Basics (Schemas, Queries, Mutations, Resolvers, Avoiding N+1 with DataLoader)',
    ],
  ),

  sql: makeStack('sql', 'SQL (ANSI SQL)', 'W3Schools', 'https://www.w3schools.com/sql/', [
    'SQL Syntax, SELECT & SELECT DISTINCT',
    'WHERE, ORDER BY, AND/OR/NOT',
    'INSERT INTO, NULL Values, UPDATE & DELETE',
    'SELECT TOP / LIMIT',
    'Aggregate Functions (MIN, MAX, COUNT, SUM, AVG)',
    'LIKE & Wildcards, IN, BETWEEN & Aliases (AS)',
    'SQL JOINS (INNER, LEFT, RIGHT, FULL, SELF)',
    'UNION & UNION ALL',
    'GROUP BY & HAVING',
    'EXISTS, ANY/ALL & CASE',
    'Subqueries & CTEs (WITH)',
    'Window Functions (ROW_NUMBER, RANK, DENSE_RANK, PARTITION BY)',
    'DDL & Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK)',
    'CREATE INDEX, Views & SQL Injection Prevention',
  ]),

  postgresql: makeStack(
    'postgresql',
    'PostgreSQL',
    'W3Schools',
    'https://www.w3schools.com/postgresql/',
    [
      'PostgreSQL Intro, Install & psql/pgAdmin Setup',
      'CREATE TABLE & Data Types',
      'INSERT INTO, Fetch Data (SELECT)',
      'ALTER TABLE, UPDATE, DELETE & DROP TABLE',
      'PostgreSQL Operators & WHERE Filtering',
      'ORDER BY & LIMIT/OFFSET',
      'MIN/MAX, COUNT/AVG/SUM',
      'LIKE/ILIKE, IN, BETWEEN & Aliases',
      'PostgreSQL JOINS (INNER, LEFT, RIGHT, FULL, CROSS)',
      'UNION, GROUP BY, HAVING, EXISTS, ANY/ALL & CASE',
      'Production Postgres: CTEs & Window Functions',
      'B-Tree/GIN Indexes & EXPLAIN ANALYZE Query Plans',
      'ACID Transactions, Isolation Levels & Row Locks (SELECT FOR UPDATE)',
      'Connection Pooling (pg Pool)',
    ],
  ),

  mysql: makeStack('mysql', 'MySQL', 'W3Schools', 'https://www.w3schools.com/mysql/', [
    'MySQL Intro & RDBMS Basics',
    'SELECT, WHERE, AND/OR, ORDER BY, LIMIT',
    'INSERT, UPDATE, DELETE',
    'Aggregate Functions & LIKE/IN/BETWEEN',
    'MySQL JOINS, UNION, GROUP BY & HAVING',
    'Database DDL (CREATE DB, CREATE TABLE, Constraints, AUTO_INCREMENT, Indexes, Views)',
  ]),

  mongodb: makeStack(
    'mongodb',
    'MongoDB',
    'W3Schools',
    'https://www.w3schools.com/mongodb/',
    [
      'MongoDB Intro & Get Started (Atlas / mongosh)',
      'Create Database & Collection',
      'Insert Documents',
      'Find & Query Operators',
      'Update & Update Operators',
      'Delete Documents',
      'Aggregation Pipeline ($match, $group, $project, $sort, $limit, $lookup, $addFields, $count, $out)',
      'Indexing & Search',
      'Schema Validation',
      'MongoDB Node.js Driver / Mongoose Basics',
    ],
  ),

  'prisma-drizzle': makeStack(
    'prisma-drizzle',
    'Prisma ORM, Drizzle & Supabase',
    'Official Docs',
    'https://www.prisma.io/docs',
    [
      'Prisma Schema Modeling (1:1, 1:N, M:N Relations)',
      'Migrations & Prisma Client Type Safety',
      'CRUD, Filtering, Pagination & Transactions ($transaction)',
      'Preventing N+1 Queries (include/select)',
      'Drizzle ORM SQL-First Schema & Queries (Track 2)',
      'Supabase Postgres, Auth & Storage Basics (Track 2)',
    ],
  ),

  redis: makeStack(
    'redis',
    'Redis (Caching, Locks & Queues)',
    'Official Docs',
    'https://redis.io/docs/',
    [
      'Redis Data Structures (Strings, Hashes, Lists, Sets, Sorted Sets)',
      'Cache-Aside & Write-Through Patterns with TTL Expiry',
      'Session & Refresh Token Storage',
      'Distributed Locks (SET NX EX) for Concurrency/Double-Booking Prevention',
      'API Rate Limiting (Fixed/Sliding Window)',
      'BullMQ Background Job Queues & Retries (Track 2)',
    ],
  ),

  git: makeStack('git', 'Git & GitHub', 'W3Schools', 'https://www.w3schools.com/git/', [
    'Git Introduction & Get Started',
    'New Files & Staging Environment',
    'Git Commit & Atomic Commit Hygiene',
    'Git Branch & Branch Merge (Resolving Conflicts)',
    'GitHub Get Started, Push & Pull',
    'GitHub Branch, Pull Branch & Push Branch',
    'GitHub Flow, Clone, Fork & Pull Requests',
    '.gitignore & SSH Authentication',
    'Git Undo (Revert, Reset, Amend, Stash)',
    'Interactive Rebase & Code Review Etiquette',
  ]),

  'bash-linux': makeStack(
    'bash-linux',
    'Linux CLI & Bash',
    'W3Schools',
    'https://www.w3schools.com/bash/',
    [
      'Shell & Terminal Basics',
      'Directory Navigation & File Ops (ls, cd, pwd, mkdir, cp, mv, rm)',
      'File Permissions & Ownership (chmod, chown)',
      'Viewing, Filtering & Searching (cat, less, tail -f, grep, find)',
      'Pipes, Redirection & Environment Variables',
      'Bash Scripting Basics (Variables, Conditionals, Loops)',
      'Process & Port Management (ps, kill, lsof, systemd/PM2)',
      'SSH, SCP & Nginx Reverse Proxy Configuration',
    ],
  ),

  docker: makeStack(
    'docker',
    'Docker & Docker Compose',
    'Official Docs',
    'https://docs.docker.com/',
    [
      'Containers vs VMs, Images & Layers',
      'Writing Production Multi-Stage Dockerfiles (.dockerignore)',
      'Container Networking, Ports & Persistent Volumes',
      'Docker Compose (Orchestrating App + PostgreSQL + Redis Locally)',
      'Debugging Containers (docker logs, docker exec)',
      'Pushing Images to Docker Hub / AWS ECR',
    ],
  ),

  'aws-core': makeStack(
    'aws-core',
    'AWS Cloud Core',
    'W3Schools',
    'https://www.w3schools.com/aws/',
    [
      'Cloud Computing Overview & Global Infrastructure (Regions/AZs)',
      'IAM (Users, Roles, Policies, Least-Privilege Security)',
      'Amazon EC2 (Instances, Key Pairs, Security Groups, Deploying Live Backend)',
      'Amazon S3 (Buckets, Static Hosting, Presigned Upload URLs)',
      'Amazon RDS (Managed PostgreSQL Setup & Backups)',
      'CloudFront CDN & Route 53 DNS Basics',
      'AWS VPC, Subnets & Application Load Balancer (ALB)',
      'CloudWatch Logs & Billing Alerts',
    ],
  ),

  cicd: makeStack(
    'cicd',
    'CI/CD (GitHub Actions & Jenkins)',
    'Official Docs',
    'https://docs.github.com/en/actions',
    [
      'CI/CD Fundamentals',
      'GitHub Actions Workflows (Triggers, Jobs, Steps, Secrets)',
      'Automated Lint, Typecheck & Test Pipeline on Pull Requests',
      'Automated Docker Build & Cloud Deployment Pipeline',
      'Vercel Preview & Production Deployments',
      'Enterprise Jenkins Pipelines (Jenkinsfile) & Blue-Green/Canary Concepts (Track 4)',
    ],
  ),

  'applied-ai': makeStack(
    'applied-ai',
    'Applied GenAI, RAG & MCP',
    'Official Docs',
    'https://ai.google.dev/docs',
    [
      'LLM API Integration (Gemini / OpenAI / Claude REST & SDKs)',
      'System Prompts, Few-Shot Prompting & Temperature Control',
      'Zod Structured JSON Outputs',
      'Tool / Function Calling',
      'Vercel AI SDK & SSE Streaming Chat UIs',
      'Production AI Plumbing (Timeouts, Retries, Rate Limits, Token & Cost Logging, Prompt-Injection Guardrails)',
      'RAG Pipeline (Document Parsing, Chunking, Embeddings, PostgreSQL pgvector Similarity Search, Grounded Citations)',
      'Building a Lightweight MCP (Model Context Protocol) Server',
      'Responsible AI-Assisted Dev Workflow (Claude Code / Cursor / Copilot Verification)',
      'Spring AI / Java LLM Integration (Track 4)',
    ],
  ),

  'testing-js': makeStack(
    'testing-js',
    'Testing & Tooling (JS/TS)',
    'Official Docs',
    'https://vitest.dev/guide/',
    [
      'Postman Collections, Environments & Automated API Assertions',
      'Unit & API Integration Testing with Vitest / Jest + Supertest',
      'Component Testing with React Testing Library',
      'End-to-End (E2E) Critical Flow Testing with Playwright',
      'Reading & Debugging Multi-File Production Codebases',
    ],
  ),

  'core-cs': makeStack(
    'core-cs',
    'Core CS (DBMS, OS, CN, OOP)',
    'Official Docs',
    'https://www.geeksforgeeks.org/computer-science-fundamentals/',
    [
      'DBMS — ACID Properties, Normalization (1NF–BCNF), Transactions, Isolation Levels & Indexing',
      'OS — Processes vs Threads, CPU Scheduling & Context Switching',
      'OS — Concurrency (Mutex, Semaphores, Race Conditions) & Deadlocks (4 Conditions & Prevention)',
      'OS — Memory Management (Stack vs Heap, Virtual Memory, Paging)',
      'CN — Full URL Lifecycle (DNS -> TCP 3-Way Handshake -> TLS -> HTTP)',
      'CN — TCP vs UDP, HTTP/HTTPS Methods, Status Codes, REST vs WebSockets vs SSE, CORS & Cookies/Sessions',
      'OOP & Clean Design — 4 Pillars, Composition vs Inheritance, SOLID Principles',
      'SDLC & Agile/Scrum Basics',
    ],
  ),

  'spring-boot': makeStack(
    'spring-boot',
    'Spring Boot 3+ & Java Testing (Month 7+)',
    'Official Docs',
    'https://spring.io/projects/spring-boot',
    [
      'Spring Core (IoC Container, Dependency Injection, Beans & Auto-Configuration)',
      'Build Tools (Apache Maven / Gradle) & Embedded Tomcat',
      'Spring MVC REST APIs (@RestController, DTOs, Bean Validation, @ControllerAdvice Global Exception Handling)',
      'Spring Data JPA & Hibernate (Entities, Relationships, JPQL, Preventing N+1 Queries, Transactions)',
      'Spring Security 6 (Filter Chain, JWT Authentication, OAuth 2.0, RBAC)',
      'API Documentation (OpenAPI / Swagger)',
      'Unit & Mock Testing with JUnit 5 & Mockito',
      'Spring Boot Actuator & Profiles (dev/prod)',
    ],
  ),

  'mass-recruiter-gates': makeStack(
    'mass-recruiter-gates',
    'Mass Recruiter Exam Gates (Pre-Drive Sprint)',
    'Official Docs',
    'https://www.tcs.com/careers/india',
    [
      'Quantitative Aptitude (Percentages, Profit & Loss, Ratios, Averages, Time & Work, TSD, Number System, P&C, Probability, DI)',
      'Logical Reasoning (Seating Arrangements, Blood Relations, Directions, Series, Syllogisms, Data Sufficiency)',
      'Capgemini Cognitive Games (Geo-Sudo, Switch, Grid, Digit, Motion)',
      'Verbal & Automated Voice Tests (Grammar, RC, Versant B1 / Cognizant Audio — Wired Headset Practice)',
      'Pseudocode Output Tracing (Bitwise, Loops, Recursion) & Automata Fix Debugging',
      'Azure Fundamentals (AZ-900) or AWS Cloud Practitioner Optional Cert Prep',
    ],
  ),

  'microservices-kafka': makeStack(
    'microservices-kafka',
    'Microservices, Kafka & Distributed Systems (Track 4)',
    'Official Docs',
    'https://kafka.apache.org/documentation/',
    [
      'Modular Monolith vs Microservices Service Boundaries',
      'Spring Cloud Gateway (API Gateway) & Netflix Eureka (Service Discovery)',
      'Inter-Service Communication (OpenFeign, REST, gRPC & Protocol Buffers)',
      'Fault Tolerance with Resilience4j (Circuit Breakers, Retries, Rate Limiters, Bulkheads)',
      'Apache Kafka (Brokers, Topics, Partitions, Consumer Groups, Offsets, Dead-Letter Queues)',
      'RabbitMQ / AWS SQS Async Message Queues',
      'Distributed Reliability Patterns (Idempotency Keys, Distributed Locks, Transactional Outbox & Saga Patterns)',
      'Elasticsearch Full-Text Search Basics',
    ],
  ),

  'k8s-terraform-obs': makeStack(
    'k8s-terraform-obs',
    'Kubernetes, Terraform & Observability (Track 4)',
    'Official Docs',
    'https://kubernetes.io/docs/',
    [
      'Kubernetes Core Architecture (Control Plane, Nodes, Pods, Deployments, Services, ConfigMaps, Secrets)',
      'K8s Ingress, Liveness/Readiness Probes & Horizontal Pod Autoscaling (HPA)',
      'Terraform Infrastructure as Code (Providers, State, Modules for AWS VPC/EC2/RDS)',
      'Load Testing with Apache JMeter',
      'Metrics & Dashboards with Prometheus & Grafana',
      'Centralized Logging & Distributed Tracing (ELK Stack / OpenTelemetry)',
    ],
  ),

  'lld-hld': makeStack(
    'lld-hld',
    'System Design (LLD & HLD)',
    'Official Docs',
    'https://refactoring.guru/design-patterns',
    [
      'LLD — SOLID Principles & Clean API/Schema Design',
      'LLD — Core Design Patterns (Strategy, Factory, Observer, Singleton, Builder, Decorator)',
      'LLD — Java Machine Coding Classics (Parking Lot, BookMyShow Ticketing, Splitwise, Rate Limiter)',
      'HLD — Load Balancing (L4/L7), Reverse Proxy & CDN',
      'HLD — Caching Strategies, Eviction Policies & Cache Invalidation',
      'HLD — Database Scaling (Read Replicas, Partitioning, Sharding, Consistent Hashing)',
      'HLD — Async Queues, Backpressure, CAP Theorem & Capacity Estimation',
    ],
  ),
}

export const SYLLABUS_TRACKS: SyllabusTrack[] = [
  {
    id: 'track-1',
    tabTitle: 'Track 1: Internship Startup',
    subtitle: 'Months 1–6 | ₹20–25k/mo',
    groups: [
      {
        category: 'Languages',
        stackIds: ['html5', 'css3', 'javascript', 'typescript', 'java', 'sql'],
      },
      {
        category: 'Frontend',
        stackIds: ['react', 'nextjs', 'frontend-startup-ui'],
      },
      {
        category: 'Backend & APIs',
        stackIds: ['nodejs', 'express-apis'],
      },
      {
        category: 'Databases & Caching',
        stackIds: ['postgresql', 'prisma-drizzle', 'mysql', 'mongodb', 'redis'],
      },
      {
        category: 'Cloud, DevOps & Testing',
        stackIds: ['git', 'bash-linux', 'docker', 'aws-core', 'cicd', 'testing-js'],
      },
      {
        category: 'Applied AI',
        stackIds: ['applied-ai'],
      },
      {
        category: 'Core CS & DSA',
        stackIds: ['dsa', 'core-cs'],
      },
    ],
  },
  {
    id: 'track-2',
    tabTitle: 'Track 2: Product Startups',
    subtitle: 'Full-Time | ₹7–12+ LPA',
    groups: [
      {
        category: 'Languages',
        stackIds: ['typescript', 'javascript', 'java', 'sql'],
      },
      {
        category: 'Frontend Deep Dive',
        stackIds: ['react', 'nextjs', 'frontend-startup-ui'],
      },
      {
        category: 'Backend, Scale & Messaging',
        stackIds: [
          'nodejs',
          'express-apis',
          'nestjs-graphql',
          'redis',
          'microservices-kafka',
        ],
      },
      {
        category: 'Databases & ORMs',
        stackIds: ['postgresql', 'prisma-drizzle', 'mongodb'],
      },
      {
        category: 'Cloud, DevOps & Testing',
        stackIds: ['git', 'bash-linux', 'docker', 'aws-core', 'cicd', 'testing-js'],
      },
      {
        category: 'Production GenAI',
        stackIds: ['applied-ai'],
      },
      {
        category: 'Core CS, DSA & Design',
        stackIds: ['dsa', 'core-cs', 'lld-hld'],
      },
    ],
  },
  {
    id: 'track-3',
    tabTitle: 'Track 3: Mass Recruiters',
    subtitle: 'Month 7+ | ₹7–10+ LPA',
    groups: [
      {
        category: 'Languages & Core Java',
        stackIds: ['java', 'java-internals', 'sql', 'javascript', 'typescript'],
      },
      {
        category: 'Enterprise Backend',
        stackIds: ['spring-boot', 'nodejs', 'express-apis'],
      },
      {
        category: 'Frontend',
        stackIds: ['react', 'nextjs', 'redux-toolkit'],
      },
      {
        category: 'Databases & Caching',
        stackIds: ['postgresql', 'mysql', 'mongodb', 'redis'],
      },
      {
        category: 'Cloud & DevOps',
        stackIds: ['git', 'bash-linux', 'docker', 'aws-core', 'cicd'],
      },
      {
        category: 'Applied AI',
        stackIds: ['applied-ai'],
      },
      {
        category: 'Core CS, DSA & Exam Gates',
        stackIds: ['dsa', 'core-cs', 'mass-recruiter-gates'],
      },
    ],
  },
  {
    id: 'track-4',
    tabTitle: 'Track 4: MNCs & GCCs',
    subtitle: '1–2 YOE | Java Backend + Scale',
    groups: [
      {
        category: 'Languages & Java Internals',
        stackIds: ['java', 'java-internals', 'sql', 'typescript'],
      },
      {
        category: 'Core Backend & Microservices',
        stackIds: ['spring-boot', 'microservices-kafka'],
      },
      {
        category: 'Databases, Caching & Search',
        stackIds: ['postgresql', 'mysql', 'redis'],
      },
      {
        category: 'Cloud, Containers, IaC & Observability',
        stackIds: [
          'git',
          'bash-linux',
          'docker',
          'aws-core',
          'cicd',
          'k8s-terraform-obs',
        ],
      },
      {
        category: 'System Design, DSA & Core CS',
        stackIds: ['dsa', 'core-cs', 'lld-hld'],
      },
      {
        category: 'Frontend & AI Add-Ons',
        stackIds: ['react', 'applied-ai'],
      },
    ],
  },
]

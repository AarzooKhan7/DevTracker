export interface ResumeHeader {
  name: string
  title: string
  location: string
  phone: string
  email: string
  linkedin: string
  github: string
  portfolio: string
}

export interface ResumeSkillCategory {
  id: string
  category: string
  skills: string[]
}

export interface ResumeProject {
  id: string
  title: string
  techStack: string
  linkLabel: string
  linkUrl: string
  bullets: string[]
}

export interface ResumeEducation {
  id: string
  institution: string
  degree: string
  year: string
  score: string
}

export interface ResumeData {
  header: ResumeHeader
  summary: string
  skills: ResumeSkillCategory[]
  projects: ResumeProject[]
  education: ResumeEducation[]
  achievements: string[]
}

export const DEFAULT_RESUME_DATA: ResumeData = {
  header: {
    name: 'ARZOO KHAN',
    title:
      'Full-Stack Developer Intern | TypeScript · Next.js · Node.js · PostgreSQL',
    location: 'Bhopal, Madhya Pradesh, India',
    phone: '+91-9102596191',
    email: 'karzoo476@gmail.com',
    linkedin: 'linkedin.com/in/arzoo-khan77',
    github: 'github.com/AarzooKhan7',
    portfolio: 'arzookhanportfolio.vercel.app',
  },
  summary:
    'Computer Science undergraduate (graduating 2028) focused on full-stack web development using TypeScript, React, Next.js, Node.js, Express, and PostgreSQL. Experienced in building REST APIs, relational schemas, JWT/RBAC authentication, Redis caching, webhook pipelines, and Dockerized deployments with CI/CD. Strong grounding in Data Structures & Algorithms (Java) and Core CS fundamentals.',
  skills: [
    {
      id: 'languages',
      category: 'Languages',
      skills: ['TypeScript', 'JavaScript (ES6+)', 'Java', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      id: 'frontend',
      category: 'Frontend',
      skills: [
        'React.js',
        'Next.js (App Router, SSR/SSG)',
        'Tailwind CSS',
        'Shadcn UI',
        'TanStack Query',
        'Zustand',
        'React Hook Form',
        'Zod',
      ],
    },
    {
      id: 'backend',
      category: 'Backend & APIs',
      skills: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'WebSockets',
        'Webhooks',
        'JWT Authentication',
        'OAuth 2.0',
        'Role-Based Access Control (RBAC)',
        'Payment Integration (Razorpay)',
      ],
    },
    {
      id: 'databases',
      category: 'Databases & Caching',
      skills: [
        'PostgreSQL',
        'Prisma ORM',
        'MySQL',
        'MongoDB',
        'Redis (Caching, Rate Limiting)',
      ],
    },
    {
      id: 'cloud',
      category: 'Cloud & DevOps',
      skills: [
        'AWS (EC2, S3, RDS, IAM)',
        'Docker',
        'Docker Compose',
        'GitHub Actions (CI/CD)',
        'Vercel',
        'Linux CLI',
        'Git',
        'GitHub',
      ],
    },
    {
      id: 'ai',
      category: 'AI Integration',
      skills: [
        'LLM APIs (Gemini, OpenAI, Claude)',
        'Structured JSON Outputs',
        'Retrieval-Augmented Generation (RAG)',
        'pgvector',
      ],
    },
    {
      id: 'testing',
      category: 'Testing & Tooling',
      skills: [
        'Postman',
        'Vitest',
        'Jest',
        'Playwright',
        'Claude Code',
        'Cursor',
        'GitHub Copilot',
        'MCP',
      ],
    },
    {
      id: 'core-cs',
      category: 'Core CS Concepts',
      skills: [
        'Data Structures & Algorithms (Java)',
        'Object-Oriented Programming (OOP)',
        'Low-Level Design (LLD)',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-opspulse',
      title: 'OpsPulse — D2C Order, Dispatch & Support Control Tower',
      techStack:
        'Next.js (App Router), TypeScript, Node.js, Express.js, PostgreSQL, Prisma, Redis, Docker, AWS (EC2, RDS, S3), Gemini API, pgvector',
      linkLabel: 'GitHub',
      linkUrl: 'https://github.com/AarzooKhan7',
      bullets: [
        'Built a multi-tenant D2C operations platform for Customized Phone Cases to track custom phone-model SKUs, orders, and NDR (Non-Delivery Report) retries, enforcing strict workspace-scoped RBAC across Owner, Support, and Dispatch roles.',
        'Designed a relational PostgreSQL schema via Prisma ORM with composite B-Tree indexes on (workspace_id, status, created_at) and a strict order-lifecycle state machine (PLACED → PACKED → SHIPPED → NDR → DELIVERED/RTO) to prevent invalid transitions.',
        'Implemented HMAC-SHA256 verified webhooks (Razorpay & Shiprocket) with unique idempotency_key constraints to stop duplicate updates, paired with Redis rate limiting on public tracking routes and transactional inventory updates to prevent overselling.',
        'Containerized the API, PostgreSQL, and Redis stack with Docker Compose, added automated lint/typecheck/test checks in GitHub Actions (CI/CD), and deployed to AWS EC2/RDS with S3 presigned URLs for return-proof image uploads.',
        'Integrated a policy-grounded support assistant using Gemini API, PostgreSQL pgvector (RAG), and Zod-validated JSON outputs to draft return/shipping replies and flag high-risk COD orders before dispatch.',
      ],
    },
    {
      id: 'proj-tiffino',
      title: 'Tiffino — Smart Tiffin & Mess Subscription Manager',
      techStack:
        'TypeScript, React.js, Tailwind CSS, Shadcn UI, React Hook Form, Zod, Node.js, Express.js, PostgreSQL, Prisma, JWT, Vitest',
      linkLabel: 'GitHub',
      linkUrl: 'https://github.com/AarzooKhan7',
      bullets: [
        'Developed a full-stack meal subscription and attendance manager digitizing daily lunch/dinner tracking, student plans, and monthly billing workflows for local mess providers.',
        'Prevented duplicate QR check-ins by enforcing a composite PostgreSQL UNIQUE(user_id, date, meal_type) constraint returning idempotent 409 Conflict responses on repeat scans.',
        'Enforced server-validated meal-skip cutoff rules (lunch/dinner IST windows) with Zod schemas and automated monthly billing ledgers via transactional Prisma/SQL aggregations.',
        'Secured admin and student routes using bcrypt password hashing, HttpOnly JWT sessions, and role-based Express middleware; added Vitest/Supertest API integration tests covering cutoff boundaries and RBAC access control.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-btech',
      institution: 'Technocrats Institute of Technology (Excellence), Bhopal',
      degree: 'B.Tech in Computer Science Engineering',
      year: '2024–2028',
      score: '',
    },
    {
      id: 'edu-xii',
      institution: 'Farbisganj College, Bihar Board',
      degree: 'Senior Secondary (XII), PCM',
      year: '2020–2022',
      score: '78%',
    },
    {
      id: 'edu-x',
      institution: 'Araria Public School, CBSE',
      degree: 'Secondary (X)',
      year: '2020',
      score: '85%',
    },
  ],
  achievements: [
    'Solved 120+ Data Structures & Algorithms problems across LeetCode and HackerRank, focusing on arrays, sorting, searching, hashing, linked lists, trees, and complexity analysis in Java.',
    'Active member of the college technical coding club; participated in campus-level coding competitions and hackathons, shipping full-stack web applications with Git version control and CI/CD-aligned deployments.',
  ],
}

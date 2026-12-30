export type SuggestionTrack = 'startup' | 'mnc' | 'ai-scale'

export interface SkillSuggestionItem {
  name: string
  track: SuggestionTrack
}

export const SKILL_SUGGESTIONS_BY_ID: Record<string, SkillSuggestionItem[]> = {
  languages: [
    // Startup
    { name: 'Python', track: 'startup' },
    { name: 'Go (Golang)', track: 'startup' },
    { name: 'Bash / Shell Scripting', track: 'startup' },
    // MNC / GCC
    { name: 'Java 17/21 LTS', track: 'mnc' },
    { name: 'C++', track: 'mnc' },
    { name: 'PL/SQL', track: 'mnc' },
    // AI & Scale
    { name: 'Scala', track: 'ai-scale' },
    { name: 'Rust (Basics)', track: 'ai-scale' },
  ],
  frontend: [
    // Startup
    { name: 'Redux Toolkit', track: 'startup' },
    { name: 'Radix UI', track: 'startup' },
    { name: 'TanStack Table', track: 'startup' },
    { name: 'TanStack Router', track: 'startup' },
    { name: 'React Router', track: 'startup' },
    { name: 'Framer Motion', track: 'startup' },
    { name: 'Storybook', track: 'startup' },
    { name: 'Vite', track: 'startup' },
    // MNC / GCC
    { name: 'Angular', track: 'mnc' },
    { name: 'RxJS', track: 'mnc' },
    { name: 'Material UI', track: 'mnc' },
    { name: 'Core Web Vitals', track: 'mnc' },
    { name: 'WCAG Accessibility', track: 'mnc' },
    { name: 'Micro-Frontends', track: 'mnc' },
    // AI & Scale
    { name: 'Server Components (RSC)', track: 'ai-scale' },
    { name: 'Web Workers', track: 'ai-scale' },
    { name: 'Performance Profiling', track: 'ai-scale' },
  ],
  backend: [
    // Startup
    { name: 'NestJS', track: 'startup' },
    { name: 'GraphQL', track: 'startup' },
    { name: 'Server-Sent Events (SSE)', track: 'startup' },
    { name: 'Auth.js / Clerk', track: 'startup' },
    { name: 'Stripe Integration', track: 'startup' },
    { name: 'PayU Integration', track: 'startup' },
    { name: 'Swagger / OpenAPI', track: 'startup' },
    { name: 'BullMQ (Background Jobs)', track: 'startup' },
    // MNC / GCC
    { name: 'Spring Boot 3', track: 'mnc' },
    { name: 'Spring MVC', track: 'mnc' },
    { name: 'Spring Security', track: 'mnc' },
    { name: 'Spring Data JPA', track: 'mnc' },
    { name: 'Hibernate', track: 'mnc' },
    { name: 'Apache Maven', track: 'mnc' },
    { name: 'Gradle', track: 'mnc' },
    { name: 'Apache Tomcat', track: 'mnc' },
    { name: 'Spring Cloud Gateway', track: 'mnc' },
    { name: 'Netflix Eureka', track: 'mnc' },
    { name: 'OpenFeign', track: 'mnc' },
    { name: 'Resilience4j', track: 'mnc' },
    { name: 'gRPC & Protocol Buffers', track: 'mnc' },
    { name: 'RabbitMQ', track: 'mnc' },
    { name: 'Apache Kafka', track: 'mnc' },
    // AI & Scale
    { name: 'Microservices Architecture', track: 'ai-scale' },
    { name: 'Transactional Outbox Pattern', track: 'ai-scale' },
    { name: 'Saga Pattern', track: 'ai-scale' },
    { name: 'Idempotency Keys', track: 'ai-scale' },
    { name: 'Distributed Locks', track: 'ai-scale' },
  ],
  databases: [
    // Startup
    { name: 'Drizzle ORM', track: 'startup' },
    { name: 'Supabase', track: 'startup' },
    { name: 'SQLite', track: 'startup' },
    { name: 'EXPLAIN ANALYZE', track: 'startup' },
    { name: 'Query Optimization', track: 'startup' },
    { name: 'Database Indexing', track: 'startup' },
    // MNC / GCC
    { name: 'Oracle DB', track: 'mnc' },
    {
      name: 'Redis (Cache-Aside, Write-Through, Distributed Rate Limiting)',
      track: 'mnc',
    },
    { name: 'AWS DynamoDB', track: 'mnc' },
    { name: 'Elasticsearch', track: 'mnc' },
    { name: 'Read Replicas & Sharding', track: 'mnc' },
    // AI & Scale
    { name: 'Pinecone', track: 'ai-scale' },
    { name: 'ClickHouse', track: 'ai-scale' },
    { name: 'Apache Spark', track: 'ai-scale' },
    { name: 'Apache Flink', track: 'ai-scale' },
    { name: 'CDC (Debezium / Kafka Connect)', track: 'ai-scale' },
  ],
  cloud: [
    // Startup
    { name: 'AWS CloudFront', track: 'startup' },
    { name: 'Nginx (Reverse Proxy & Load Balancing)', track: 'startup' },
    { name: 'Render', track: 'startup' },
    { name: 'Railway', track: 'startup' },
    { name: 'Cloudflare', track: 'startup' },
    // MNC / GCC
    { name: 'Kubernetes (K8s)', track: 'mnc' },
    { name: 'Helm', track: 'mnc' },
    { name: 'Jenkins CI/CD', track: 'mnc' },
    { name: 'Terraform (IaC)', track: 'mnc' },
    { name: 'Microsoft Azure', track: 'mnc' },
    { name: 'Azure DevOps', track: 'mnc' },
    { name: 'AWS VPC / Subnets / Security Groups', track: 'mnc' },
    { name: 'Application Load Balancer (ALB)', track: 'mnc' },
    { name: 'AWS Lambda', track: 'mnc' },
    { name: 'AWS SQS', track: 'mnc' },
    // AI & Scale
    { name: 'Prometheus', track: 'ai-scale' },
    { name: 'Grafana', track: 'ai-scale' },
    { name: 'OpenTelemetry', track: 'ai-scale' },
    { name: 'Datadog', track: 'ai-scale' },
    { name: 'ELK Stack', track: 'ai-scale' },
    { name: 'Blue-Green & Canary Deployments', track: 'ai-scale' },
    { name: 'Apache Airflow', track: 'ai-scale' },
  ],
  ai: [
    // Startup
    { name: 'Vercel AI SDK', track: 'startup' },
    { name: 'Streaming UI (SSE)', track: 'startup' },
    { name: 'Tool / Function Calling', track: 'startup' },
    { name: 'Document Chunking & Embeddings', track: 'startup' },
    { name: 'Prompt-Injection Guardrails', track: 'startup' },
    { name: 'Token-Cost Logging', track: 'startup' },
    // MNC / GCC
    { name: 'Spring AI', track: 'mnc' },
    { name: 'AWS Bedrock', track: 'mnc' },
    { name: 'Azure OpenAI', track: 'mnc' },
    { name: 'Semantic Search', track: 'mnc' },
    { name: 'Human-in-the-Loop Workflows', track: 'mnc' },
    // AI & Scale
    { name: 'LangChain', track: 'ai-scale' },
    { name: 'LangGraph', track: 'ai-scale' },
    { name: 'CrewAI', track: 'ai-scale' },
    { name: 'Agentic Workflows', track: 'ai-scale' },
    { name: 'Hybrid Search (BM25 + Vector)', track: 'ai-scale' },
    { name: 'LLM Evals & Observability', track: 'ai-scale' },
    { name: 'MCP Server Development', track: 'ai-scale' },
  ],
  testing: [
    // Startup
    { name: 'React Testing Library', track: 'startup' },
    { name: 'Supertest', track: 'startup' },
    { name: 'Cypress', track: 'startup' },
    { name: 'ESLint / Prettier', track: 'startup' },
    { name: 'Jira', track: 'startup' },
    { name: 'Linear', track: 'startup' },
    // MNC / GCC
    { name: 'JUnit 5', track: 'mnc' },
    { name: 'Mockito', track: 'mnc' },
    { name: 'Apache JMeter (Load Testing)', track: 'mnc' },
    { name: 'Spring Boot Actuator', track: 'mnc' },
    { name: 'SonarQube', track: 'mnc' },
    { name: 'IntelliJ IDEA', track: 'mnc' },
    { name: 'VS Code', track: 'mnc' },
    // AI & Scale
    { name: 'k6 Load Testing', track: 'ai-scale' },
    { name: 'Sentry', track: 'ai-scale' },
    { name: 'TDD / Integration Testing', track: 'ai-scale' },
    { name: 'OpenAPI Codegen', track: 'ai-scale' },
  ],
  'core-cs': [
    // Startup
    { name: 'System Design (Basics)', track: 'startup' },
    { name: 'Clean API Design', track: 'startup' },
    { name: 'Database Schema Design', track: 'startup' },
    { name: 'SOLID Principles', track: 'startup' },
    { name: 'RESTful Design Patterns', track: 'startup' },
    { name: 'ACID Transactions', track: 'startup' },
    // MNC / GCC
    { name: 'High-Level Design (HLD)', track: 'mnc' },
    {
      name: 'Design Patterns (Strategy, Factory, Observer, Singleton)',
      track: 'mnc',
    },
    { name: 'Multithreading & Concurrency', track: 'mnc' },
    { name: 'Java Collections Framework', track: 'mnc' },
    { name: 'CAP Theorem', track: 'mnc' },
    { name: 'Consistent Hashing', track: 'mnc' },
    { name: 'Rate Limiting Algorithms', track: 'mnc' },
    // AI & Scale
    { name: 'Distributed Systems', track: 'ai-scale' },
    { name: 'Event-Driven Architecture', track: 'ai-scale' },
    { name: 'Fault Tolerance & Resiliency', track: 'ai-scale' },
    { name: 'Load Balancing & CDN', track: 'ai-scale' },
  ],
}

const NAME_TO_KEY: Record<string, string> = {
  languages: 'languages',
  frontend: 'frontend',
  'backend & apis': 'backend',
  'databases & caching': 'databases',
  'cloud & devops': 'cloud',
  'ai integration': 'ai',
  'testing & tooling': 'testing',
  'core cs concepts': 'core-cs',
}

export function getSkillSuggestionsForCategory(
  categoryId: string,
  categoryName: string,
): SkillSuggestionItem[] {
  if (categoryId in SKILL_SUGGESTIONS_BY_ID) {
    return SKILL_SUGGESTIONS_BY_ID[categoryId]
  }
  const normalized = categoryName.trim().toLowerCase()
  const mappedKey = NAME_TO_KEY[normalized]
  if (mappedKey && mappedKey in SKILL_SUGGESTIONS_BY_ID) {
    return SKILL_SUGGESTIONS_BY_ID[mappedKey]
  }
  return []
}

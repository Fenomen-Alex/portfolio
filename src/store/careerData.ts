export interface ProjectDetails {
  title: string;
  role: string;
  duration: string;
  techStack: string[];
  achievements: string[];
  skillIcon?: 'robot' | 'heart' | 'money' | 'shield' | 'database' | 'cloud' | 'code' | 'ai' | 'doc' | 'sync' | 'cube' | 'cart';
}

export interface CareerEra {
  companyName: string;
  roleTitle: string;
  timeframe: string;
  globalInfrastructure: string[];
  projects: ProjectDetails[];
  summary: string;
}

export const STRATEGIC_CAREER_DATA: CareerEra[] = [
  {
    companyName: 'BandaPixels',
    roleTitle: 'Front-End Developer',
    timeframe: 'Jul 2021 – Aug 2023',
    globalInfrastructure: ['Docker', 'GitHub Actions', 'Jest', 'Cypress'],
    summary: 'Redesigned core architectures in React/Next.js, achieving 45% UI load reduction. Established testing protocols reducing regression bugs by 40%.',
    projects: [
      {
        title: 'Core UI Architecture Redesign',
        role: 'Frontend Performance Lead',
        duration: '12 Months',
        techStack: ['React', 'Next.js', 'TypeScript', 'Lighthouse'],
        achievements: [
          'Redesigned core architectures in React/Next.js, achieving 45% reduction in UI load time.',
          'Optimized metadata layers to enhance crawl efficiency and SEO visibility.',
        ],
        skillIcon: 'code',
      },
      {
        title: 'Testing Infrastructure & Quality Assurance',
        role: 'QA Automation Engineer',
        duration: '8 Months',
        techStack: ['Jest', 'Cypress', 'ESLint', 'TypeScript'],
        achievements: [
          'Established rigorous Jest and Cypress testing protocols.',
          'Reduced regression bugs by 40% post-release through comprehensive test coverage.',
        ],
        skillIcon: 'shield',
      },
      {
        title: 'International Cosmetics E-Commerce Portal',
        role: 'Frontend Performance Specialist',
        duration: '6 Months',
        techStack: ['Next.js', 'Tailwind CSS', 'React', 'TypeScript'],
        achievements: [
          'Achieved 45% reduction in time-to-interactive via code-splitting and lazy loading.',
          'Optimized metadata layers to enhance crawl efficiency and SEO visibility.',
        ],
        skillIcon: 'cart',
      },
      {
        title: 'Hyper-Scale Food & Grocery Delivery Platform',
        role: 'Fullstack Feature Owner',
        duration: '6 Months',
        techStack: ['Ruby', 'React', 'React-on-Rails', 'PostgreSQL'],
        achievements: [
          'Owned end-to-end refactoring of customer onboarding flows with magic-link auth.',
          'Designed contextual recommendation widgets embedded in checkout baskets.',
        ],
        skillIcon: 'cart',
      },
      {
        title: 'Open-Source Telemetry Engine & IoT Hub for Divers',
        role: 'Frontend Team Lead / Architect',
        duration: '6 Months',
        techStack: ['Next.js', 'Firebase', 'Cloud Firestore', 'Google Maps API'],
        achievements: [
          'Directed design patterns for a distributed frontend team of 4.',
          'Engineered a custom low-level telemetry parser for diver wearable gear.',
        ],
        skillIcon: 'database',
      },
      {
        title: 'Industrial Beverage Fleet Automation Dashboards',
        role: 'Database & Backend Optimization Engineer',
        duration: '6 Months',
        techStack: ['NestJS', 'TypeORM', 'PostgreSQL', 'Angular 9+', 'AWS Kinesis'],
        achievements: [
          'Optimized high-concurrency DB queries for hardware fleet tracking.',
          'Created REST API routes linking cloud message queues with dashboard views.',
          'Executed gradual frontend rewrite from AngularJS to Angular 9+.',
        ],
        skillIcon: 'database',
      },
      {
        title: 'High-Volume Metadata Aggregator & Ad Platform',
        role: 'Data Pipeline Engineer',
        duration: '12 Months (Part-Time)',
        techStack: ['Python', 'Next.js', 'Media Stream APIs', 'JSON'],
        achievements: [
          'Authored parsing workers in Python to ingest media asset graphs.',
          'Transformed live datasets into cached static JSON, reducing origin load 60%.',
          'Redesigned programmatic ad delivery to maximize monetization yield.',
        ],
        skillIcon: 'money',
      },
    ],
  },
  {
    companyName: 'Freelance / MindSwitch',
    roleTitle: 'Full-Stack Developer',
    timeframe: 'Aug 2023 – Jan 2025',
    globalInfrastructure: ['Firebase', 'Stripe', 'GitHub Actions', 'FireCMS', 'Docker'],
    summary: 'Managed full SDLC for client projects, integrating Stripe ($100k+ annual) and building custom CMS solutions with Firebase.',
    projects: [
      {
        title: 'Healthcare Enterprise Content Management Engine',
        role: 'Core Infrastructure Engineer',
        duration: '12 Months',
        techStack: ['Firebase', 'Cloud Firestore', 'FireCMS', 'React', 'TypeScript'],
        achievements: [
          'Engineered a medical data admin platform on FireCMS for healthcare content creators.',
          'Resolved heavy format parsing with browser workers for bulk CSV/XLS uploads.',
          'Built extensible content panels with Markdown and rich-text support.',
        ],
        skillIcon: 'heart',
      },
      {
        title: 'Custom CMS & Stripe Payment Integration',
        role: 'Full-Stack Developer',
        duration: '12 Months',
        techStack: ['Firebase', 'Stripe', 'NestJS', 'TypeScript', 'FireCMS'],
        achievements: [
          'Designed and deployed type-safe APIs in NestJS, boosting type coverage 35%.',
          'Integrated certified Stripe payments processing over $100k annually.',
          'Automated CI/CD with GitHub Actions + Docker, reducing deploy time 40%.',
        ],
        skillIcon: 'money',
      },
      {
        title: 'Third-Party AI Service Integrations',
        role: 'Integration Engineer',
        duration: '6 Months',
        techStack: ['OpenAI API', 'Claude API', 'Next.js', 'WebSockets'],
        achievements: [
          'Securely integrated third-party AI services for client projects.',
          'Built real-time streaming chat interfaces with WebSocket connections.',
        ],
        skillIcon: 'ai',
      },
    ],
  },
  {
    companyName: 'Undisclosed Gen-AI Startup',
    roleTitle: 'Senior Fullstack Developer',
    timeframe: 'Mar 2025 – Dec 2025',
    globalInfrastructure: ['Google Cloud Platform', 'Kubernetes', 'GitHub Workflows', 'Docker'],
    summary: 'Architected a high-throughput gen-media platform with Go microservices and Next.js 14+, cutting API latency 35%.',
    projects: [
      {
        title: 'High-Throughput Generative Media Platform',
        role: 'Senior Systems Architect',
        duration: '9 Months',
        techStack: ['Next.js 14+ (App Router)', 'Go (Golang)', 'Prisma ORM', 'PostgreSQL', 'GCP Pub/Sub'],
        achievements: [
          'Designed Go microservice proxy between AI models and web layer.',
          'Lowered API response times 35% via DB tuning and React Server Components.',
          'Managed background file workflows with GCP Pub/Sub async workers.',
          'Optimized payment pathways to boost conversion and revenue metrics.',
        ],
        skillIcon: 'robot',
      },
    ],
  },
  {
    companyName: 'Beetechy LLC',
    roleTitle: 'Senior Fullstack Architect',
    timeframe: 'Dec 2025 – Present',
    globalInfrastructure: ['AWS (EC2, S3, Lambda)', 'BitBucket', 'Docker', 'CI/CD Pipelines'],
    summary: 'Lead architect for a multi-vertical fintech ecosystem (KYC, Tax, Mortgages, Wealth, Insurance) with enterprise HubSpot/DocuSign integrations.',
    projects: [
      {
        title: 'Distributed Enterprise Fintech Platform',
        role: 'Lead Systems Architect',
        duration: 'Present',
        techStack: ['Express.js', 'Prisma ORM', 'PostgreSQL', 'AWS Lambda', 'HubSpot API', 'DocuSign SDK', 'Conquest API'],
        achievements: [
          'Engineered complex bidirectional sync between HubSpot, DocuSign, and Conquest.',
          'Architected event-driven serverless workflows on AWS (Lambda, S3, EC2).',
          'Implemented type-safe high-concurrency data persistence with Prisma + PostgreSQL.',
          'Designed KYC, Tax, Mortgage, Wealth, and Insurance processing frameworks.',
        ],
        skillIcon: 'money',
      },
      {
        title: 'Multi-Vertical KYC & Tax Preparation Engine',
        role: 'Distributed Systems Architect',
        duration: 'Present',
        techStack: ['AWS Step Functions', 'DynamoDB', 'SQS', 'Lambda', 'TypeScript'],
        achievements: [
          'Designed event-driven state machine for KYC verification workflows.',
          'Architected tax document preparation pipeline with DocuSign e-signatures.',
          'Implemented idempotent event processing for at-least-once delivery guarantees.',
        ],
        skillIcon: 'doc',
      },
      {
        title: 'Enterprise CRM Bidirectional Sync Engine',
        role: 'Integration Architect',
        duration: 'Present',
        techStack: ['HubSpot API', 'Webhooks', 'SQS', 'PostgreSQL', 'Prisma'],
        achievements: [
          'Built bidirectional sync between local PostgreSQL and HubSpot CRM.',
          'Handled 10k+ daily sync events with conflict resolution strategies.',
          'Reduced manual data entry overhead by 70% for operations team.',
        ],
        skillIcon: 'sync',
      },
    ],
  },
  {
    companyName: 'Agentic AI Engineering',
    roleTitle: 'AI-Integrated Development Specialist',
    timeframe: '2026',
    globalInfrastructure: ['Claude Code', 'Ollama', 'WebStorm', 'OpenCode'],
    summary: 'Leveraging Claude Code and OpenCode for automated refactoring and architectural audits, increasing velocity up to 60%.',
    projects: [
      {
        title: 'AI Velocity-Multiplying Development Workflow',
        role: 'AI Workflow Engineer',
        duration: 'Ongoing',
        techStack: ['Claude Code', 'OpenCode', 'Ollama', 'WebStorm', 'TypeScript'],
        achievements: [
          'Leverage Claude Code and OpenCode for automated refactoring and architectural audits.',
          'Configure local privacy-compliant LLMs via Ollama for real-time dev assistance.',
          'Integrate agentic plugins in WebStorm for context-aware code generation.',
          'Achieve up to 60% velocity increase on complex refactoring tasks.',
        ],
        skillIcon: 'ai',
      },
    ],
  },
];

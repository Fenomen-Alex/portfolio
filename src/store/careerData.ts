export interface ProjectDetails {
  id: string;
  title: string;
  role: string;
  duration: string;
  techStack: string[];
  achievements: string[];
  skillIcon?: 'robot' | 'heart' | 'money' | 'shield' | 'database' | 'cloud' | 'code' | 'ai' | 'doc' | 'sync' | 'cube' | 'cart';
  gameplayMechanics: {
    enemyType?: string;
    unlockedSkill?: string;
    interactionType: 'collision' | 'dialogue' | 'console';
    landmarkGraphic: string;
  };
}

export interface CareerEra {
  id: string;
  companyName: string;
  roleTitle: string;
  timeframe: string;
  globalInfrastructure: string[];
  projects: ProjectDetails[];
  themeColor: number;
  summary: string;
}

export const STRATEGIC_CAREER_DATA: CareerEra[] = [
  {
    id: 'era-bandapixels',
    companyName: 'BandaPixels',
    roleTitle: 'Front-End Developer',
    timeframe: 'Jul 2021 – Aug 2023',
    globalInfrastructure: ['Docker', 'GitHub Actions', 'Jest', 'Cypress'],
    themeColor: 0x3b82f6,
    summary: 'Redesigned core architectures in React/Next.js, achieving 45% UI load reduction. Established testing protocols reducing regression bugs by 40%.',
    projects: [
      {
        id: 'bp-ui-optimization',
        title: 'Core UI Architecture Redesign',
        role: 'Frontend Performance Lead',
        duration: '12 Months',
        techStack: ['React', 'Next.js', 'TypeScript', 'Lighthouse'],
        achievements: [
          'Redesigned core architectures in React/Next.js, achieving 45% reduction in UI load time.',
          'Optimized metadata layers to enhance crawl efficiency and SEO visibility.',
        ],
        skillIcon: 'code',
        gameplayMechanics: {
          enemyType: 'Layout Shift Golem',
          interactionType: 'collision',
          unlockedSkill: 'Core Web Vitals Boost',
          landmarkGraphic: 'retail_megastore',
        },
      },
      {
        id: 'bp-quality',
        title: 'Testing Infrastructure & Quality Assurance',
        role: 'QA Automation Engineer',
        duration: '8 Months',
        techStack: ['Jest', 'Cypress', 'ESLint', 'TypeScript'],
        achievements: [
          'Established rigorous Jest and Cypress testing protocols.',
          'Reduced regression bugs by 40% post-release through comprehensive test coverage.',
        ],
        skillIcon: 'shield',
        gameplayMechanics: {
          enemyType: 'Any-Type Specter',
          interactionType: 'dialogue',
          unlockedSkill: 'Strict Compiler Blade',
          landmarkGraphic: 'security_vault',
        },
      },
      {
        id: 'bp-ecommerce',
        title: 'International Cosmetics E-Commerce Portal',
        role: 'Frontend Performance Specialist',
        duration: '6 Months',
        techStack: ['Next.js', 'Tailwind CSS', 'React', 'TypeScript'],
        achievements: [
          'Achieved 45% reduction in time-to-interactive via code-splitting and lazy loading.',
          'Optimized metadata layers to enhance crawl efficiency and SEO visibility.',
        ],
        skillIcon: 'cart',
        gameplayMechanics: {
          enemyType: 'Layout Shift Golem',
          interactionType: 'collision',
          unlockedSkill: 'Core Web Vitals Boost',
          landmarkGraphic: 'retail_megastore',
        },
      },
      {
        id: 'bp-food',
        title: 'Hyper-Scale Food & Grocery Delivery Platform',
        role: 'Fullstack Feature Owner',
        duration: '6 Months',
        techStack: ['Ruby', 'React', 'React-on-Rails', 'PostgreSQL'],
        achievements: [
          'Owned end-to-end refactoring of customer onboarding flows with magic-link auth.',
          'Designed contextual recommendation widgets embedded in checkout baskets.',
        ],
        skillIcon: 'cart',
        gameplayMechanics: {
          enemyType: 'Legacy Bug Swarm',
          interactionType: 'collision',
          unlockedSkill: 'Magic Link Projectile',
          landmarkGraphic: 'logistics_hq',
        },
      },
      {
        id: 'bp-wearable',
        title: 'Open-Source Telemetry Engine & IoT Hub for Divers',
        role: 'Frontend Team Lead / Architect',
        duration: '6 Months',
        techStack: ['Next.js', 'Firebase', 'Cloud Firestore', 'Google Maps API'],
        achievements: [
          'Directed design patterns for a distributed frontend team of 4.',
          'Engineered a custom low-level telemetry parser for diver wearable gear.',
        ],
        skillIcon: 'database',
        gameplayMechanics: {
          interactionType: 'console',
          unlockedSkill: 'Telemetry Transpiler',
          landmarkGraphic: 'marine_base',
        },
      },
      {
        id: 'bp-industrial',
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
        gameplayMechanics: {
          enemyType: 'Query Lock Deadlock',
          interactionType: 'console',
          unlockedSkill: 'Query Indexer Laser',
          landmarkGraphic: 'automation_refinery',
        },
      },
      {
        id: 'bp-adengine',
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
        gameplayMechanics: {
          interactionType: 'collision',
          unlockedSkill: 'Ad-Blocker Piercer',
          landmarkGraphic: 'media_syndicate',
        },
      },
    ],
  },
  {
    id: 'era-freelance',
    companyName: 'Freelance / MindSwitch',
    roleTitle: 'Full-Stack Developer',
    timeframe: 'Aug 2023 – Jan 2025',
    globalInfrastructure: ['Firebase', 'Stripe', 'GitHub Actions', 'FireCMS', 'Docker'],
    themeColor: 0x10b981,
    summary: 'Managed full SDLC for client projects, integrating Stripe ($100k+ annual) and building custom CMS solutions with Firebase.',
    projects: [
      {
        id: 'free-healthcare',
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
        gameplayMechanics: {
          interactionType: 'console',
          unlockedSkill: 'Bulk Data Transpiler',
          landmarkGraphic: 'medical_cloud_hub',
        },
      },
      {
        id: 'free-cms',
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
        gameplayMechanics: {
          interactionType: 'collision',
          unlockedSkill: 'Payment Gateway Shield',
          landmarkGraphic: 'fintech_hq',
        },
      },
      {
        id: 'free-ai',
        title: 'Third-Party AI Service Integrations',
        role: 'Integration Engineer',
        duration: '6 Months',
        techStack: ['OpenAI API', 'Claude API', 'Next.js', 'WebSockets'],
        achievements: [
          'Securely integrated third-party AI services for client projects.',
          'Built real-time streaming chat interfaces with WebSocket connections.',
        ],
        skillIcon: 'ai',
        gameplayMechanics: {
          interactionType: 'dialogue',
          unlockedSkill: 'AI Stream Bridge',
          landmarkGraphic: 'ai_mainframe',
        },
      },
    ],
  },
  {
    id: 'era-genai',
    companyName: 'Undisclosed Gen-AI Startup',
    roleTitle: 'Senior Fullstack Developer',
    timeframe: 'Mar 2025 – Dec 2025',
    globalInfrastructure: ['Google Cloud Platform', 'Kubernetes', 'GitHub Workflows', 'Docker'],
    themeColor: 0x8b5cf6,
    summary: 'Architected a high-throughput gen-media platform with Go microservices and Next.js 14+, cutting API latency 35%.',
    projects: [
      {
        id: 'genai-media',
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
        gameplayMechanics: {
          enemyType: 'Concurrency Overflow',
          interactionType: 'collision',
          unlockedSkill: 'Go Routine Shield',
          landmarkGraphic: 'neural_cluster_datacenter',
        },
      },
    ],
  },
  {
    id: 'era-beetechy',
    companyName: 'Beetechy LLC',
    roleTitle: 'Senior Fullstack Architect',
    timeframe: 'Dec 2025 – Present',
    globalInfrastructure: ['AWS (EC2, S3, Lambda)', 'BitBucket', 'Docker', 'CI/CD Pipelines'],
    themeColor: 0xf59e0b,
    summary: 'Lead architect for a multi-vertical fintech ecosystem (KYC, Tax, Mortgages, Wealth, Insurance) with enterprise HubSpot/DocuSign integrations.',
    projects: [
      {
        id: 'bee-fintech',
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
        gameplayMechanics: {
          enemyType: 'Out-of-Sync Exception',
          interactionType: 'console',
          unlockedSkill: 'Serverless Lambda Blade',
          landmarkGraphic: 'fintech_hq',
        },
      },
      {
        id: 'bee-kyc',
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
        gameplayMechanics: {
          interactionType: 'console',
          unlockedSkill: 'State Machine Weaver',
          landmarkGraphic: 'security_vault',
        },
      },
      {
        id: 'bee-sync',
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
        gameplayMechanics: {
          interactionType: 'collision',
          unlockedSkill: 'Data Sync Pulse',
          landmarkGraphic: 'logistics_hq',
        },
      },
    ],
  },
  {
    id: 'era-agentic',
    companyName: 'Agentic AI Engineering',
    roleTitle: 'AI-Integrated Development Specialist',
    timeframe: '2026',
    globalInfrastructure: ['Claude Code', 'Ollama', 'WebStorm', 'OpenCode'],
    themeColor: 0xec4899,
    summary: 'Leveraging Claude Code and OpenCode for automated refactoring and architectural audits, increasing velocity up to 60%.',
    projects: [
      {
        id: 'ai-velocity',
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
        gameplayMechanics: {
          interactionType: 'dialogue',
          unlockedSkill: 'Agentic Auto-Refactor',
          landmarkGraphic: 'ai_mainframe',
        },
      },
    ],
  },
];

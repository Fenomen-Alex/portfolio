export interface ProjectDetails {
  id: string;
  title: string;
  role: string;
  duration: string;
  techStack: string[];
  achievements: string[];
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
}

export const STRATEGIC_CAREER_DATA: CareerEra[] = [
  {
    id: 'era-freelance',
    companyName: 'Freelance',
    roleTitle: 'Frontend UI Developer',
    timeframe: '2020 - 2021',
    globalInfrastructure: ['Git', 'Figma Automation Platforms'],
    projects: [
      {
        id: 'free-layout',
        title: 'High-Fidelity Component Implementations',
        role: 'Frontend Developer',
        duration: '12 Months',
        techStack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React'],
        achievements: [
          'Transformed complex, multi-layered Figma layouts into code.',
          'Maintained strict layout alignment across legacy and modern viewports.',
        ],
        gameplayMechanics: {
          interactionType: 'collision',
          unlockedSkill: 'Figma Shield',
          landmarkGraphic: 'monolith_design_studio',
        },
      },
    ],
  },
  {
    id: 'era-bandapixels',
    companyName: 'BandaPixels',
    roleTitle: 'Fullstack / Frontend Engineer',
    timeframe: '2021 - 2023',
    globalInfrastructure: ['Docker', 'GitHub Actions', 'GitLab CI', 'Jest', 'Cypress'],
    projects: [
      {
        id: 'bp-monolith',
        title: 'International Hyper-Scale Food & Grocery Delivery Monolith',
        role: 'Fullstack Feature Owner',
        duration: '6 Months',
        techStack: ['Ruby', 'React', 'React-on-Rails Framework'],
        achievements: [
          'Owned end-to-end refactoring of core customer onboarding flows with magic-link auth.',
          'Designed contextual item recommendation widgets embedded within checkout baskets.',
        ],
        gameplayMechanics: {
          enemyType: 'Legacy Bug Swarm',
          interactionType: 'collision',
          unlockedSkill: 'Magic Link Projectile',
          landmarkGraphic: 'logistics_hq',
        },
      },
      {
        id: 'bp-cybersec',
        title: 'Enterprise Cyberhygiene & Threat Mitigation Application',
        role: 'Refactoring Lead',
        duration: '1 Month',
        techStack: ['Next.js', 'TypeScript', 'Jest'],
        achievements: [
          'Spearheaded a codebase migration to strict compiler standards across the product.',
          'Eliminated loose type declarations raising compilation safety bounds.',
        ],
        gameplayMechanics: {
          enemyType: 'Any-Type Specter',
          interactionType: 'dialogue',
          unlockedSkill: 'Strict Compiler Blade',
          landmarkGraphic: 'security_vault',
        },
      },
      {
        id: 'bp-ecommerce',
        title: 'International Cosmetics & E-Commerce Web Portal',
        role: 'Frontend Performance Specialist',
        duration: '6 Months',
        techStack: ['Next.js', 'Tailwind CSS', 'Lighthouse Automation Tools'],
        achievements: [
          'Achieved a 45% reduction in time-to-interactive metric curves.',
          'Optimized metadata layers to enhance crawling efficiency and search visibility.',
        ],
        gameplayMechanics: {
          enemyType: 'Layout Shift Golem',
          interactionType: 'collision',
          unlockedSkill: 'Core Web Vitals Boost',
          landmarkGraphic: 'retail_megastore',
        },
      },
      {
        id: 'bp-wearable',
        title: 'Open-Source Telemetry Engine & IoT Hub for Divers',
        role: 'Frontend Team Lead / Architect',
        duration: '6 Months',
        techStack: ['Next.js', 'Firebase', 'Cloud Firestore', 'Google Cloud APIs (Maps)'],
        achievements: [
          'Directed design patterns for a distributed frontend team.',
          'Engineered a custom low-level telemetry parser for diver wearable gear.',
        ],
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
        techStack: ['NestJS', 'TypeORM', 'PostgreSQL', 'Angular 9+', 'AWS Streams'],
        achievements: [
          'Optimized high-concurrency database queries for hardware fleet systems.',
          'Created Rest API routes in NestJS linking cloud message queues with views.',
          'Executed gradual frontend rewrite from AngularJS to Angular 9+.',
        ],
        gameplayMechanics: {
          enemyType: 'Query Lock Deadlock',
          interactionType: 'console',
          unlockedSkill: 'Query Indexer Laser',
          landmarkGraphic: 'automation_refinery',
        },
      },
      {
        id: 'bp-ai-widget',
        title: 'Embeddable Conversational AI Customer Support Interface',
        role: 'Widget Systems Engineer',
        duration: '3 Months',
        techStack: ['Preact', 'Next.js', 'Vite', 'Websockets'],
        achievements: [
          'Built a lightweight embeddable conversational widget using Preact.',
          'Engineered an admin dashboard for customization of live agent responses.',
        ],
        gameplayMechanics: {
          interactionType: 'dialogue',
          unlockedSkill: 'Asynchronous Socket Bridge',
          landmarkGraphic: 'ai_mainframe',
        },
      },
      {
        id: 'bp-adengine',
        title: 'High-Volume Metadata Aggregator & Programmatic Ad Host',
        role: 'Data Pipeline Engineer',
        duration: '12 Months (Part-Time / ~10h)',
        techStack: ['Python', 'Next.js', 'Third-Party Media Streams'],
        achievements: [
          'Authored parsing workers in Python to ingest media asset graphs.',
          'Transformed live datasets into cached static JSON files.',
          'Redesigned programmatic ad delivery layers to maximize monetization.',
        ],
        gameplayMechanics: {
          interactionType: 'collision',
          unlockedSkill: 'Ad-Blocker Piercer',
          landmarkGraphic: 'media_syndicate',
        },
      },
    ],
  },
  {
    id: 'era-mindswitch',
    companyName: 'Mindswitch',
    roleTitle: 'Core Fullstack Developer',
    timeframe: '2023 - 2025',
    globalInfrastructure: ['Firebase Suite', 'CI/CD Deployment Pipelines'],
    projects: [
      {
        id: 'ms-healthcare',
        title: 'Healthcare Enterprise Content Management Engine',
        role: 'Core Infrastructure Engineer',
        duration: '18 Months',
        techStack: ['Firebase', 'Cloud Firestore', 'FireCMS', 'React', 'TypeScript'],
        achievements: [
          'Engineered a medical data admin platform on FireCMS for healthcare creators.',
          'Resolved heavy format parsing with browser workers for bulk CSV/XLS uploads.',
          'Built extensible content panels with Markdown and rich-text support.',
        ],
        gameplayMechanics: {
          interactionType: 'console',
          unlockedSkill: 'Bulk Data Transpiler',
          landmarkGraphic: 'medical_cloud_hub',
        },
      },
    ],
  },
  {
    id: 'era-genai',
    companyName: 'Undisclosed (Gen-AI Startup)',
    roleTitle: 'Senior Fullstack Architect',
    timeframe: '2025',
    globalInfrastructure: ['Google Cloud Platform', 'Kubernetes', 'GitHub Workflows'],
    projects: [
      {
        id: 'genai-media',
        title: 'High-Throughput Generative Media Application Engine',
        role: 'Senior Systems Architect',
        duration: '9 Months',
        techStack: [
          'Next.js 14+ (App Router)',
          'Go (Golang)',
          'Prisma ORM',
          'PostgreSQL',
          'GCP Pub/Sub',
        ],
        achievements: [
          'Designed a Go microservice proxy between AI models and web layer.',
          'Lowered API response times by 35% via DB tuning and Server Components.',
          'Managed background file workflows with GCP Pub/Sub async workers.',
          'Optimized payment pathways to boost conversion and revenue metrics.',
        ],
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
    roleTitle: 'Senior Lead Fullstack Engineer',
    timeframe: '2025 - Present',
    globalInfrastructure: ['AWS Cloud Infrastructure', 'Terraform', 'Bitbucket Pipelines', 'Docker'],
    projects: [
      {
        id: 'bee-wealth',
        title: 'Distributed Enterprise Wealth Management Fintech Hub',
        role: 'Lead Systems Architect',
        duration: 'Present',
        techStack: [
          'Express.js',
          'Prisma ORM',
          'PostgreSQL',
          'Playwright',
          'Next.js',
          'AWS Lambda',
          'HubSpot API',
          'DocuSign SDK',
          'Conquest API',
        ],
        achievements: [
          'Engineered core KYC processing and financial planning frameworks.',
          'Built API bridge to transfer config data to Conquest modeling platform.',
          'Designed bidirectional sync engine between local DB and HubSpot CRM.',
          'Constructed serverless AWS Lambda tasks for automated cron jobs.',
        ],
        gameplayMechanics: {
          enemyType: 'Out-of-Sync Exception',
          interactionType: 'console',
          unlockedSkill: 'Serverless Lambda Blade',
          landmarkGraphic: 'fintech_hq',
        },
      },
    ],
  },
];

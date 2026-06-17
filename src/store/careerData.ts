export interface ProjectRecord {
  id: string;
  type: 'project' | 'milestone';
  title: string;
  role: string;
  duration: string;
  techStack: string[];
  metrics: string[];
  narrative: string;
}

export interface CareerEra {
  id: string;
  employer: string;
  timeframe: string;
  coreCompetencies: string[];
  projects: ProjectRecord[];
}

export const CAREER_DATA_MATRIX: CareerEra[] = [
  {
    id: "era-freelance",
    employer: "Freelance",
    timeframe: "2020 - 2021",
    coreCompetencies: ["Figma-to-Code", "Component Architecture", "Semantic Markup", "Responsive Design"],
    projects: [
      {
        id: "free-ui",
        type: "project",
        title: "High-Fidelity Interface Interfaces",
        role: "Frontend UI Developer",
        duration: "12 Months",
        techStack: ["HTML5", "CSS3", "JavaScript (ES6+)", "React"],
        metrics: [
          "Successfully translated highly intricate Figma compositions into semantic, cross-browser compliant applications.",
          "Maintained responsive layouts scaling cleanly from small mobile screens to widescreen viewports."
        ],
        narrative: "Engineered scalable presentation layers for external digital marketing entities under strict confidentiality agreements, prioritizing clean component composition."
      }
    ]
  },
  {
    id: "era-bandapixels",
    employer: "BandaPixels",
    timeframe: "2021 - 2023",
    coreCompetencies: ["Distributed Monoliths", "TypeScript Migrations", "SEO Optimization", "IoT Stream Parsing", "Database Optimization"],
    projects: [
      {
        id: "bp-proj-a",
        type: "project",
        title: "International Food & Groceries Delivery Pipeline",
        role: "Fullstack Engineer",
        duration: "6 Months",
        techStack: ["Ruby", "React", "React-on-Rails Monolith"],
        metrics: [
          "Spearheaded redesign of core checkout flow and transaction system screens, improving total user conversion metrics.",
          "Architected security updates for authentication infrastructure including magic-link token logic and automated transaction emails.",
          "Designed smart contextual cross-sell/up-sell elements directly inside active shopping baskets to grow platform monetization loops."
        ],
        narrative: "Owned critical optimization and authentication streams within a massive, international multi-tenant marketplace platform."
      },
      {
        id: "bp-proj-b",
        type: "project",
        title: "Enterprise Cybersecurity & Cyberhygiene Suite",
        role: "Lead Refactoring Engineer",
        duration: "1 Month",
        techStack: ["Next.js", "TypeScript", "Jest"],
        metrics: [
          "Migrated an entire enterprise codebase over to strict compiler configurations (`tsconfig.json` strict mode).",
          "Fixed lingering structural vulnerabilities, increasing build-time runtime safety bounds and reducing regression vectors."
        ],
        narrative: "Retained by a major insurance group to isolate and repair loose typing patterns across an expansive multi-developer codebase."
      },
      {
        id: "bp-proj-c",
        type: "project",
        title: "E-Commerce Cosmetics & Health Portal",
        role: "Frontend Performance Engineer",
        duration: "6 Months",
        techStack: ["Next.js", "Tailwind CSS", "Lighthouse API"],
        metrics: [
          "Achieved a 45% aggregate reduction in application load time and time-to-interactive scores.",
          "Re-engineered meta layouts and semantic tags to boost global search index visibility and crawler ingestion profiles."
        ],
        narrative: "Drove deep performance profile changes on a highly trafficked retail web application targeting international consumer bases."
      },
      {
        id: "bp-proj-d",
        type: "project",
        title: "Open-Source Telemetry Interface for Scuba Divers",
        role: "Frontend Team Lead",
        duration: "6 Months",
        techStack: ["Next.js", "Firebase", "Cloud Firestore", "Google Cloud APIs (Maps)"],
        metrics: [
          "Directed design directions and mentored active software developers on application architecture guidelines.",
          "Personally authored an automated low-level data extraction tool to decode binary files direct from diver wearable equipment.",
          "Automated form initialization with extracted telemetry including depth metrics and breathing oxygen levels."
        ],
        narrative: "Led a software team constructing telemetry charting engines integrating with real-time mapping platforms."
      },
      {
        id: "bp-proj-e",
        type: "project",
        title: "Industrial Beverage IoT Automation Infrastructure",
        role: "Backend Database Specialist",
        duration: "6 Months",
        techStack: ["NestJS", "TypeORM", "PostgreSQL", "Angular 9+", "AWS IoT Core"],
        metrics: [
          "Optimized relational query execution models inside TypeORM to scale through heavy historical machine datasets.",
          "Created modular API pathways inside NestJS to stream device statuses fetched from cloud messaging queues.",
          "Managed a gradual architectural frontend rewrite, updating legacy AngularJS configurations over to modern Angular 9+ layers."
        ],
        narrative: "Optimized data processing layers handling continuous sensory information from fleet hardware automation setups."
      },
      {
        id: "bp-proj-f",
        type: "project",
        title: "Conversational AI Embedded Chat Widget",
        role: "Widget Architecture Engineer",
        duration: "3 Months",
        techStack: ["Preact", "Next.js", "Vite", "Websockets"],
        metrics: [
          "Developed an embeddable customer chat widget utilizing Preact to keep bundle sizes minimal and preserve host site loading times.",
          "Created a management panel using Next.js for client modification of chatbot responses and training configurations."
        ],
        narrative: "Built modular, lightweight embed scripts capable of injecting conversational tools into global client environments seamlessly."
      },
      {
        id: "bp-proj-g",
        type: "project",
        title: "Automated Metadata Parsing & Ad Optimization System",
        role: "Data Systems Engineer",
        duration: "12 Months (Part-Time)",
        techStack: ["Python", "Next.js", "Rest APIs (Spotify / Apple Music / Deezer / SoundCloud)"],
        metrics: [
          "Authored robust data scrapers in Python to continuously fetch and ingest media data arrays from upstream streaming targets.",
          "Generated structured, cached files to optimize Next.js frontend load behaviors.",
          "Optimized banner display parameters and layout layers, driving higher ad-click click-through-rates and inventory value."
        ],
        narrative: "Created an autonomous media content parser focused on programmatic ad placement monetization metrics."
      }
    ]
  },
  {
    id: "era-mindswitch",
    employer: "Mindswitch",
    timeframe: "2023 - 2025",
    coreCompetencies: ["Healthcare Architecture", "FireCMS Modding", "Data Parsing Pipelines", "In-Browser Rich-Text Processing"],
    projects: [
      {
        id: "ms-cms",
        type: "project",
        title: "Healthcare/Mental Health Platform CMS Suite",
        role: "Core Fullstack Developer",
        duration: "18 Months",
        techStack: ["Firebase", "Cloud Firestore", "FireCMS", "React", "TypeScript"],
        metrics: [
          "Designed a custom web CMS via FireCMS allowing non-technical medical personnel to organize operational data objects.",
          "Engineered file parsing streams resolving high-throughput `.csv` and `.xls` system import/export tasks smoothly.",
          "Engineered customizable rich-text, HTML, and Markdown block editors running inside the browser view."
        ],
        narrative: "Constructed compliant backend administrative portals built to feed configuration values out to a network of healthcare services."
      }
    ]
  },
  {
    id: "era-genai",
    employer: "Undisclosed (Gen-AI Startup)",
    timeframe: "2025",
    coreCompetencies: ["Generative Pipelines", "Go Middleware", "Pub/Sub Messaging", "Subscription Engine Scaling"],
    projects: [
      {
        id: "ai-core",
        type: "project",
        title: "High-Throughput Generative Media Platform",
        role: "Senior Fullstack Architect",
        duration: "9 Months",
        techStack: ["Next.js 14+ (App Router)", "Go", "Prisma ORM", "PostgreSQL", "Google Cloud Pub/Sub"],
        metrics: [
          "Architected an intermediate Go messaging service between artificial intelligence engine layers and the public application tier.",
          "Lowered total system API processing latencies by 35% through query tuning and server component streaming.",
          "Managed asynchronous job processing using Google Cloud Pub/Sub workers for heavy tasks, including watermarking pipelines.",
          "Redesigned billing screens and checkouts to drive greater user conversion and subscription earnings."
        ],
        narrative: "Engineered scalable pipeline wrappers around heavy generative media logic to handle spikes over 10,000 daily active users."
      }
    ]
  },
  {
    id: "era-beetechy",
    employer: "Beetechy LLC",
    timeframe: "2025 - Present",
    coreCompetencies: ["Fintech Architecture", "KYC Automated Engines", "CRM Bidirectional Synchronization", "Serverless Infrastructure Orchestration"],
    projects: [
      {
        id: "bee-fintech",
        type: "project",
        title: "Distributed North American Wealth Management Ecosystem",
        role: "Senior Fullstack Architect / Lead Developer",
        duration: "Present",
        techStack: ["Express.js", "Prisma ORM", "PostgreSQL", "Next.js", "AWS Lambda", "HubSpot API", "DocuSign SDK", "Conquest API"],
        metrics: [
          "Engineered core system workflows: a secure KYC processing module and an automated financial modeling connector.",
          "Integrated an API pipeline bridging client questionnaires with advanced financial engines.",
          "Created a bidirectional data sync service connecting HubSpot CRM with local assets to update records instantly.",
          "Built event-driven background handlers using AWS Lambda, cron routines, and system scripts to maintain multi-source alignment."
        ],
        narrative: "Lead engineer establishing security, structure, and automated integrations for a highly critical wealth asset toolset."
      }
    ]
  }
];

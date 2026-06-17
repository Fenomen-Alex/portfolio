# SYSTEM COMPILER SPECIFICATION: MULTI-MODE INTERACTIVE PORTFOLIO ENGINE

## System Role & Execution Context

You are an expert autonomous software engineer agent tasked with executing the end-to-end (E2E) scaffolding, implementation, data serialization, and testing orchestration of an interactive cross-platform portfolio application.

### Core System Stack

* **UI Framework:** SolidJS (Fine-grained reactivity, zero virtual DOM)
* **Graphics Engine:** PixiJS (v8) (WebGPU native layer with WebGL automated fallback)
* **Build Utility & Bundler:** Vite
* **Styling System:** Tailwind CSS
* **Cross-Platform Runtimes:** Tauri (Native Desktop Wrapper via Rust) & Capacitor (Native Mobile Webview Engine)

---

## 1. Directory Architecture Blueprint

Execute code-generation according to this strict directory layout:

```text
├── .config/
│   ├── tauri.conf.json         # Desktop runtime wrapper specifications
│   └── capacitor.config.ts     # Mobile runtime environment configurations
├── src/
│   ├── assets/                 # Lightweight CC0 base tilesets and sprite sheets
│   ├── components/             # Shared HTML/Tailwind CSS HUD overlays and Modals
│   │   ├── NavigationHeader.tsx# Universal HUD persistent navigation bar
│   │   ├── ResumeModal.tsx     # Comprehensive, readable fallback plain-text CV
│   │   └── ViewportContainer.tsx# Smart aspect-ratio wrapper for canvas
│   ├── game/                   # PixiJS Canvas Engine Subsystem
│   │   ├── EngineCore.ts       # PixiJS Application initialization and resizing
│   │   ├── InputController.ts  # Universal touch, pointer, and keyboard hook mapper
│   │   ├── Mode1Runner.ts      # Horizontal Endless Runner logic pipeline
│   │   ├── Mode2VisualNovel.ts # Dialogue engine, choices graph, and scene state
│   │   └── Mode3RPG.ts         # Top-down tilemap and collision matrix tracker
│   ├── store/
│   │   ├── GlobalStore.tsx     # Central SolidJS Context providing game state
│   │   └── careerData.ts       # Anonymized enterprise asset data engine source
│   ├── index.tsx               # Application root bootstrap
│   └── App.tsx                 # Main State Screen Switcher Routing Matrix
├── tests/
│   ├── unit/                   # Vitest business logic and state checks
│   ├── e2e-web/                # Playwright Web browser validation suites
│   ├── e2e-desktop/            # Playwright + Tauri automation tests
│   └── e2e-mobile/             # Device emulator configuration verification scripts
├── package.json                # Complex multi-platform script definition matrix
├── tailwind.config.js          # Design system utility mapping
└── vite.config.ts              # Absolute path alias and target compiler setup

```

---

## 2. Core Career Data Source Serialization (`src/store/careerData.ts`)

Embed this sanitized, exhaustive payload inside the system data store. To preserve non-disclosure agreements, do not expose end-client brands or proprietary code patterns outside of the parent agency/employer nodes (`Freelance`, `BandaPixels`, `Mindswitch`, `Undisclosed Gen-AI Startup`, `Beetechy LLC`).

```typescript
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
    coreCompetencies: ["Figma-to-Code", "Component Architecture", "Semantic Markup", "Responsive Design"][cite: 1],
    projects: [
      {
        id: "free-ui",
        type: "project",
        title: "High-Fidelity Interface Interfaces",
        role: "Frontend UI Developer",
        duration: "12 Months",
        techStack: ["HTML5", "CSS3", "JavaScript (ES6+)", "React"][cite: 1],
        metrics: [
          "Successfully translated highly intricate Figma compositions into semantic, cross-browser compliant applications[cite: 1].",
          "Maintained responsive layouts scaling cleanly from small mobile screens to widescreen viewports."
        ],
        narrative: "Engineered scalable presentation layers for external digital marketing entities under strict confidentiality agreements, prioritizing clean component composition[cite: 1]."
      }
    ]
  },
  {
    id: "era-bandapixels",
    employer: "BandaPixels",
    timeframe: "2021 - 2023",
    coreCompetencies: ["Distributed Monoliths", "TypeScript Migrations", "SEO Optimization", "IoT Stream Parsing", "Database Optimization"][cite: 1],
Monolithic Frameworks  },
    projects: [
      {
        id: "bp-proj-a",
        type: "project",
        title: "International Food & Groceries Delivery Pipeline",
        role: "Fullstack Engineer",
        duration: "6 Months",
        techStack: ["Ruby", "React", "React-on-Rails Monolith"][cite: 1],
        metrics: [
          "Spearheaded redesign of core checkout flow and transaction system screens, improving total user conversion metrics[cite: 1].",
          "Architected security updates for authentication infrastructure including magic-link token logic and automated transaction emails[cite: 1].",
          "Designed smart contextual cross-sell/up-sell elements directly inside active shopping baskets to grow platform monetization loops[cite: 1]."
        ],
        narrative: "Owned critical optimization and authentication streams within a massive, international multi-tenant marketplace platform[cite: 1]."
      },
      {
        id: "bp-proj-b",
        type: "project",
        title: "Enterprise Cybersecurity & Cyberhygiene Suite",
        role: "Lead Refactoring Engineer",
        duration: "1 Month",
        techStack: ["Next.js", "TypeScript", "Jest"][cite: 1],
        metrics: [
          "Migrated an entire enterprise codebase over to strict compiler configurations (`tsconfig.json` strict mode)[cite: 1].",
          "Fixed lingering structural vulnerabilities, increasing build-time runtime safety bounds and reducing regression vectors[cite: 1]."
        ],
        narrative: "Retained by a major insurance group to isolate and repair loose typing patterns across an expansive multi-developer codebase[cite: 1]."
      },
      {
        id: "bp-proj-c",
        type: "project",
        title: "E-Commerce Cosmetics & Health Portal",
        role: "Frontend Performance Engineer",
        duration: "6 Months",
        techStack: ["Next.js", "Tailwind CSS", "Lighthouse API"][cite: 1],
        metrics: [
          "Achieved a 45% aggregate reduction in application load time and time-to-interactive scores[cite: 1].",
          "Re-engineered meta layouts and semantic tags to boost global search index visibility and crawler ingestion profiles[cite: 1]."
        ],
        narrative: "Drove deep performance profile changes on a highly trafficked retail web application targeting international consumer bases[cite: 1]."
      },
      {
        id: "bp-proj-d",
        type: "project",
        title: "Open-Source Telemetry Interface for Scuba Divers",
        role: "Frontend Team Lead",
        duration: "6 Months",
        techStack: ["Next.js", "Firebase", "Cloud Firestore", "Google Cloud APIs (Maps)"][cite: 1],
        metrics: [
          "Directed design directions and mentored active software developers on application architecture guidelines[cite: 1].",
          "Personally authored an automated low-level data extraction tool to decode binary files direct from diver wearable equipment[cite: 1].",
          "Automated form initialization with extracted telemetry including depth metrics and breathing oxygen levels[cite: 1]."
        ],
        narrative: "Led a software team constructing telemetry charting engines integrating with real-time mapping platforms[cite: 1]."
      },
      {
        id: "bp-proj-e",
        type: "project",
        title: "Industrial Beverage IoT Automation Infrastructure",
        role: "Backend Database Specialist",
        duration: "6 Months",
        techStack: ["NestJS", "TypeORM", "PostgreSQL", "Angular 9+", "AWS IoT Core"][cite: 1],
        metrics: [
          "Optimized relational query execution models inside TypeORM to scale through heavy historical machine datasets[cite: 1].",
          "Created modular API pathways inside NestJS to stream device statuses fetched from cloud messaging queues[cite: 1].",
          "Managed a gradual architectural frontend rewrite, updating legacy AngularJS configurations over to modern Angular 9+ layers[cite: 1]."
        ],
        narrative: "Optimized data processing layers handling continuous sensory information from fleet hardware automation setups[cite: 1]."
      },
      {
        id: "bp-proj-f",
        type: "project",
        title: "Conversational AI Embedded Chat Widget",
        role: "Widget Architecture Engineer",
        duration: "3 Months",
        techStack: ["Preact", "Next.js", "Vite", "Websockets"][cite: 1],
        metrics: [
          "Developed an embeddable customer chat widget utilizing Preact to keep bundle sizes minimal and preserve host site loading times[cite: 1].",
          "Created a management panel using Next.js for client modification of chatbot responses and training configurations[cite: 1]."
        ],
        narrative: "Built modular, lightweight embed scripts capable of injecting conversational tools into global client environments seamlessly[cite: 1]."
      },
      {
        id: "bp-proj-g",
        type: "project",
        title: "Automated Metadata Parsing & Ad Optimization System",
        role: "Data Systems Engineer",
        duration: "12 Months (Part-Time)",
        techStack: ["Python", "Next.js", "Rest APIs (Spotify / Apple Music / Deezer / SoundCloud)"][cite: 1],
        metrics: [
          "Authored robust data scrapers in Python to continuously fetch and ingest media data arrays from upstream streaming targets[cite: 1].",
          "Generated structured, cached files to optimize Next.js frontend load behaviors[cite: 1].",
          "Optimized banner display parameters and layout layers, driving higher ad-click click-through-rates and inventory value[cite: 1]."
        ],
        narrative: "Created an autonomous media content parser focused on programmatic ad placement monetization metrics[cite: 1]."
      }
    ]
  },
  {
    id: "era-mindswitch",
    employer: "Mindswitch",
    timeframe: "2023 - 2025",
    coreCompetencies: ["Healthcare Architecture", "FireCMS Modding", "Data Parsing Pipelines", "In-Browser Rich-Text Processing"][cite: 1],
    projects: [
      {
        id: "ms-cms",
        type: "project",
        title: "Healthcare/Mental Health Platform CMS Suite",
        role: "Core Fullstack Developer",
        duration: "18 Months",
        techStack: ["Firebase", "Cloud Firestore", "FireCMS", "React", "TypeScript"][cite: 1],
        metrics: [
          "Designed a custom web CMS via FireCMS allowing non-technical medical personnel to organize operational data objects[cite: 1].",
          "Engineered file parsing streams resolving high-throughput `.csv` and `.xls` system import/export tasks smoothly[cite: 1].",
          "Engineered customizable rich-text, HTML, and Markdown block editors running inside the browser view[cite: 1]."
        ],
        narrative: "Constructed compliant backend administrative portals built to feed configuration values out to a network of healthcare services[cite: 1]."
      }
    ]
  },
  {
    id: "era-genai",
    employer: "Undisclosed (Gen-AI Startup)",
    timeframe: "2025",
    coreCompetencies: ["Generative Pipelines", "Go Middleware", "Pub/Sub Messaging", "Subscription Engine Scaling"][cite: 1],
    projects: [
      {
        id: "ai-core",
        type: "project",
        title: "High-Throughput Generative Media Platform",
        role: "Senior Fullstack Architect",
        duration: "9 Months",
        techStack: ["Next.js 14+ (App Router)", "Go", "Prisma ORM", "PostgreSQL", "Google Cloud Pub/Sub"][cite: 1],
        metrics: [
          "Architected an intermediate Go messaging service between artificial intelligence engine layers and the public application tier[cite: 1].",
          "Lowered total system API processing latencies by 35% through query tuning and server component streaming[cite: 1].",
          "Managed asynchronous job processing using Google Cloud Pub/Sub workers for heavy tasks, including watermarking pipelines[cite: 1].",
          "Redesigned billing screens and checkouts to drive greater user conversion and subscription earnings[cite: 1]."
        ],
        narrative: "Engineered scalable pipeline wrappers around heavy generative media logic to handle spikes over 10,000 daily active users[cite: 1]."
      }
    ]
  },
  {
    id: "era-beetechy",
    employer: "Beetechy LLC",
    timeframe: "2025 - Present",
    coreCompetencies: ["Fintech Architecture", "KYC Automated Engines", "CRM Bidirectional Synchronization", "Serverless Infrastructure Orchestration"][cite: 1],
    projects: [
      {
        id: "bee-fintech",
        type: "project",
        title: "Distributed North American Wealth Management Ecosystem",
        role: "Senior Fullstack Architect / Lead Developer",
        duration: "Present",
        techStack: ["Express.js", "Prisma ORM", "PostgreSQL", "Next.js", "AWS Lambda", "HubSpot API", "DocuSign SDK", "Conquest API"][cite: 1],
        metrics: [
          "Engineered core system workflows: a secure KYC processing module and an automated financial modeling connector[cite: 1].",
          "Integrated an API pipeline bridging client questionnaires with advanced financial engines[cite: 1].",
          "Created a bidirectional data sync service connecting HubSpot CRM with local assets to update records instantly[cite: 1].",
          "Built event-driven background handlers using AWS Lambda, cron routines, and system scripts to maintain multi-source alignment[cite: 1]."
        ],
        narrative: "Lead engineer establishing security, structure, and automated integrations for a highly critical wealth asset toolset[cite: 1]."
      }
    ]
  }
];

```

---

## 3. End-to-End Application State & Routing Matrix

### Core App Shell Architecture (`src/App.tsx`)

Implement a root screen switcher managed via reactive primitives. A persistent navigation header must provide single-click transitions between the core interactive modes and a standard plaintext resume view.

```tsx
import { Component, createSignal, Switch, Match, createContext } from 'solid-js';
import { GlobalStoreProvider } from './store/GlobalStore';
import NavigationHeader from './components/NavigationHeader';
import ModeSelector from './components/ModeSelector';
import FastTrackRunner from './components/FastTrackRunner';
import InterviewSim from './components/InterviewSim';
import DeepDiveRPG from './components/DeepDiveRPG';
import ResumeModal from './components/ResumeModal';

export const [activeScreen, setActiveScreen] = createSignal<'menu' | 'runner' | 'interview' | 'rpg' | 'resume'>('menu');

const App: Component = () => {
  return (
    <GlobalStoreProvider>
      <div class="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-50 font-sans select-none">
        <NavigationHeader currentScreen={activeScreen()} onNavigate={setActiveScreen} />
        
        <main class="w-full h-full pt-16">
          <Switch>
            <Match when={activeScreen() === 'menu'}>
              <ModeSelector onSelect={setActiveScreen} />
            </Match>
            <Match when={activeScreen() === 'runner'}>
              <FastTrackRunner />
            </Match>
            <Match when={activeScreen() === 'interview'}>
              <InterviewSim />
            </Match>
            <Match when={activeScreen() === 'rpg'}>
              <DeepDiveRPG />
            </Match>
            <Match when={activeScreen() === 'resume'}>
              <ResumeModal onClose={() => setActiveScreen('menu')} />
            </Match>
          </Switch>
        </main>
      </div>
    </GlobalStoreProvider>
  );
};

export default App;

```

---

## 4. Subsystem Implementation Requirements

### 4.1 PixiJS Graphics Engine Bridge (`src/game/EngineCore.ts`)

Implement an object-oriented class lifecycle managing Canvas bootstrapping, device-pixel normalization, and event subscription loop bindings.

```typescript
import { Application, Container } from 'pixi.js';

export class EngineCore {
  public app!: Application;
  public stageContainer!: Container;
  private resizeObserver!: ResizeObserver;

  async initialize(targetCanvas: HTMLCanvasElement, containerEl: HTMLElement): Promise<void> {
    this.app = new Application();
    
    // PixiJS v8 automatic configuration interface discovery
    await this.app.init({
      view: targetCanvas,
      resizeTo: containerEl,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
      backgroundColor: 0x020617, // Slate 950
      antialias: true,
    });

    this.stageContainer = new Container();
    this.app.stage.addChild(this.stageContainer);
    
    this.setupResizeHandler(containerEl);
  }

  private setupResizeHandler(containerEl: HTMLElement): void {
    this.resizeObserver = new ResizeObserver(() => {
      this.app.resize();
      this.centerStage();
    });
    this.resizeObserver.observe(containerEl);
  }

  private centerStage(): void {
    // Implement uniform container mapping scale metrics here
  }

  public destroy(): void {
    this.resizeObserver.disconnect();
    this.app.destroy(true, { children: true, texture: true });
  }
}

```

### 4.2 Gameplay Mechanics Specifications

#### Mode 1: Fast Track (Hyper-Casual Endless Runner)

* **Physics Loop:** Implement a simple vertical velocity logic engine ($y_{velocity} += gravity$).
* **Input Bindings:** Map keyboard space, mouse button down, and screen taps to check ground collisions and set jumping impulses ($y_{velocity} = -jumpStrength$).
* **Procedural Content Generation:** Stream interactive block arrays mapping to metrics stored inside `CAREER_DATA_MATRIX`.


* **Collision Detection:** Apply Axis-Aligned Bounding Box (AABB) checks against the runner sprite bounds.
* **UX Event:** Colliding with blocks pushes temporary notifications containing role information via SolidJS context directly to an HTML HUD layer.

#### Mode 2: Interview Simulation (Visual Novel Dialogue System)

* **State Machine:** Construct a directed acyclic graph (DAG) where nodes map directly to interview inquiries and values inside the career matrix.


* **Presentation Layer:** Render high-contrast pixel avatars using PixiJS. Map branching option elements using accessible Tailwind HTML templates overlaid above the canvas.
* **Interaction Model:** Clicking answers triggers simple motion scripts on the canvas elements, followed by a detailed metrics panel detailing your engineering results.



#### Mode 3: Deep Dive (Top-Down 2D Interactive RPG)

* **Map Geometry:** Configure a grid model mapping physical rooms to companies inside `CAREER_DATA_MATRIX`.


* **Collision System:** Evaluate tile-grid intersection arrays to block character sprite movement past bounds.
* **Interaction Zones:** Define proximity circles around terminals or consoles. Approaching a node triggers an alert box over the character sprite: `[Press E to access Project Records]`. Pressing it opens an extensive presentation modal.

---

## 5. Automated E2E & Cross-Platform Testing Strategy

```text
       ┌────────────────────────────────────────────────────────┐
       │             PLAYWRIGHT WEB DRIVER TESTS                │
       │  - Checks DOM elements & viewport layouts across sizes │
       └───────────────────────────┬────────────────────────────┘
                                   │
         ┌─────────────────────────┴─────────────────────────┐
         ▼                                                   ▼
┌─────────────────────────────────┐               ┌─────────────────────────────────┐
│     TAURI DESKTOP TESTING       │               │     CAPACITOR MOBILE TESTING    │
│ - Launches native desktop app   │               │ - Launches Android/iOS emulator │
│ - injects Playwright contexts   │               │ - Injects mobile webview drivers│
│ - Asserts system file paths     │               │ - Validates touch event inputs  │
└─────────────────────────────────┘               └─────────────────────────────────┘

```

### 5.1 Comprehensive Web E2E Suite (`tests/e2e-web/portfolio.spec.ts`)

```typescript
import { test, expect } from '@playwright/test';

test.describe('Interactive Portfolio E2E Web Core Verification Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('Application must render main menu and support screen navigation', async ({ page }) => {
    await expect(page.locator('text=Select Experience Mode')).toBeVisible();
    
    // Verify fallbacks for quick parsing
    const resumeBtn = page.locator('button:has-text("Plain Text CV")');
    await expect(resumeBtn).toBeVisible();
    await resumeBtn.click();
    
    await expect(page.locator('text=Senior Fullstack Engineer')).toBeVisible();
    await page.locator('button:has-text("Close")').click();
  });

  test('Mode 1 Endless Runner can handle jump events and report metrics', async ({ page }) => {
    await page.click('button:has-text("Fast Track")');
    const gameCanvas = page.locator('canvas');
    await expect(gameCanvas).toBeVisible();

    // Emulate interaction inputs
    await gameCanvas.click();
    await page.keyboard.press('Space');

    // Confirm core game mechanics don't throw runtime exceptions
    const hudScore = page.locator('#hud-xp-display');
    await expect(hudScore).toBeDefined();
  });

  test('Mode 2 Dialogue Interface resolves question pathways', async ({ page }) => {
    await page.click('button:has-text("Interview Simulation")');
    await expect(page.locator('text=AI Recruiter')).toBeVisible();
    
    const choiceNode = page.locator('.dialogue-choice-btn').first();
    await expect(choiceNode).toBeVisible();
    await choiceNode.click();
    
    // Ensure data details render to the screen
    await expect(page.locator('.metric-card-item')).toBeVisible();
  });
});

```

### 5.2 Desktop App Testing Bridge (`tests/e2e-desktop/tauri.spec.ts`)

Utilize Playwright to test the compiled desktop bundle by connecting direct to the Core webview layer via custom ports.

```typescript
import { _electron as electron, test, expect } from '@playwright/test';
import { spawn } from 'child_process';
import path from 'path';

test('Tauri Desktop Native Application Engine Sanity Boot Audit', async () => {
  // Start local app server instance
  const tauriProcess = spawn('cargo', ['tauri', 'dev', '--config', '{"tauri":{"bundle":{"identifier":"com.portfolio.test"}}}'], {
    stdio: 'inherit',
    shell: true,
  });

  // Delay for internal system compilation loops to map out view ports
  await new Promise((resolve) => setTimeout(resolve, 12000));
  
  // Connect external test context directly to port instances
  const browserContext = await test.createWebDriverContext({
    browserName: 'chromium',
    connectTo: 'http://localhost:1420' 
  });

  const appPage = await browserContext.newPage();
  await expect(appPage.locator('canvas')).toBeVisible();
  
  tauriProcess.kill();
});

```

### 5.3 Mobile App Emulation Bridge (`tests/e2e-mobile/capacitor.spec.ts`)

Validate responsive views and touch interactions by setting up simulated mobile profiles inside the testing pipeline.

```typescript
import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 14 Pro Max'],
  hasTouch: true,
  isMobile: true
});

test('Capacitor Mobile Emulation Viewport Test Loop', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  // Verify visibility across small mobile displays
  const mobileMenuBtn = page.locator('#mobile-navigation-toggle');
  if (await mobileMenuBtn.isVisible()) {
    await mobileMenuBtn.click();
  }
  
  // Confirm canvas displays properly under touch parameters
  await page.click('button:has-text("Fast Track")');
  await page.touchscreen.tap(200, 300);
  
  await expect(page.locator('canvas')).toBeVisible();
});

```

---

## 6. Execution Script Configuration (`package.json`)

Configure your environment settings to run individual platform builds and verification flows cleanly.

```json
{
  "name": "interactive-game-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build:web": "vite build",
    "preview": "vite preview",
    "test:unit": "vitest run",
    "test:e2e": "playwright test tests/e2e-web",
    "tauri:dev": "tauri dev",
    "tauri:build": "tauri build",
    "test:desktop": "playwright test tests/e2e-desktop",
    "android:sync": "vite build && cap sync android",
    "android:open": "cap open android",
    "test:mobile": "playwright test tests/e2e-mobile"
  },
  "dependencies": {
    "@capacitor/core": "^6.0.0",
    "pixi.js": "^8.0.0",
    "solid-js": "^1.8.0"
  },
  "devDependencies": {
    "@capacitor/cli": "^6.0.0",
    "@playwright/test": "^1.44.0",
    "@tauri-apps/cli": "^1.6.0",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "typescript": "^5.4.5",
    "vite": "^5.2.11",
    "vitest": "^1.6.5"
  }
}

```

---

## 7. Operational Checklist for AI Agent Implementation

1. **Dependency Setup:** Run installation loops matching dependencies listed in your configuration scripts.
2. **Environment Audit:** Ensure Vite compiles standard static outputs without generating runtime exceptions.
3. **Data Isolation:** Audit compile logs to ensure zero client-sensitive identifiers escape the boundaries of your configuration source objects (`careerData.ts`).


4. **Test Run:** Execute the test commands to confirm code coverage across the web app before generating your production cross-platform builds.

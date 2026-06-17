# SYSTEM SPECIFICATION AND REFACTORING BLUEPRINT: MULTI-MODE INTERACTIVE PORTFOLIO ENGINE

## EXECUTION CONTEXT & MANDATE

You are an advanced, autonomous engineering agent specializing in creative technology, system architecture, and hardware-accelerated rendering pipelines. You are tasked with implementing a highly interactive, gameified portfolio application from scratch using a single code repository.

The engine uses a single shared career dataset to drive three distinct user experience modes tailored for technical and non-technical recruiters. The application must build as a static single-page application (SPA) optimized for GitHub Pages, while maintaining full compatibility with desktop wrappers (Tauri via Rust/Webview2/WebKit) and mobile engines (Capacitor wrapper projects).

### Core Architecture Stack

* **UI Framework:** SolidJS (Fine-grained reactivity, signals, no Virtual DOM overhead)
* **Graphics Engine:** PixiJS (v8) (WebGPU-native rendering layer with automatic WebGL pipeline fallbacks)
* **Bundler & Orchestrator:** Vite + TypeScript (Strict mode)
* **Styles & Design Tokens:** Tailwind CSS
* **Target Environments:** Web (GitHub Pages static host), Desktop (Tauri binary), Mobile (Capacitor iOS/Android wrappers)

---

## 1. COMPREHENSIVE ANONYMIZED CAREER MATRIX (`src/store/careerData.ts`)

You must parse and ingest this exhaustive, sanitized industry track into the global reactive store context. Under strict non-disclosure compliance protocols, all underlying client brand-identities are scrubbed and abstracted into generic technical descriptions. Only the parent agency or employer structures (**Freelance, BandaPixels, Mindswitch, Undisclosed Gen-AI Startup, Beetechy LLC**) are legally exposed.

```typescript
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
    id: "era-freelance",
    companyName: "Freelance",
    roleTitle: "Frontend UI Developer",
    timeframe: "2020 - 2021",
    globalInfrastructure: ["Git", "Figma Automation Platforms"],
    projects: [
      {
        id: "free-layout",
        title: "High-Fidelity Component Implementations",
        role: "Frontend Developer",
        duration: "12 Months",
        techStack: ["HTML5", "CSS3", "JavaScript (ES6+)", "React"],
        achievements: [
          "Transformed complex, multi-layered Figma layouts into high-performance, responsive, semantic component code representations.",
          "Maintained strict layout alignment and cross-browser consistency across legacy and modern rendering viewports."
        ],
        gameplayMechanics: {
          interactionType: "collision",
          unlockedSkill: "Figma Shield",
          landmarkGraphic: "monolith_design_studio"
        }
      }
    ]
  },
  {
    id: "era-bandapixels",
    companyName: "BandaPixels",
    roleTitle: "Fullstack / Frontend Engineer",
    timeframe: "2021 - 2023",
    globalInfrastructure: ["Docker", "GitHub Actions", "GitLab CI", "Jest", "Cypress"],
    projects: [
      {
        id: "bp-monolith",
        title: "International Hyper-Scale Food & Grocery Delivery Monolith",
        role: "Fullstack Feature Owner",
        duration: "6 Months",
        techStack: ["Ruby", "React", "React-on-Rails Framework"],
        achievements: [
          "Owned end-to-end refactoring of core customer onboarding flows, launching secure magic-link email authentication modules and layout screens.",
          "Designed and shipped high-conversion contextual item recommendation widgets embedded directly within active checkout baskets, boosting client platform monetization loops."
        ],
        gameplayMechanics: {
          enemyType: "Legacy Bug Swarm",
          interactionType: "collision",
          unlockedSkill: "Magic Link Projectile",
          landmarkGraphic: "logistics_hq"
        }
      },
      {
        id: "bp-cybersec",
        title: "Enterprise Cyberhygiene & Threat Mitigation Application",
        role: "Refactoring Lead",
        duration: "1 Month",
        techStack: ["Next.js", "TypeScript", "Jest"],
        achievements: [
          "Spearheaded a codebase migration to strict compiler standards (`tsconfig.json` strict mode) across the distributed product application.",
          "Eliminated loose type declarations and implicit any parameters, raising compilation safety bounds and cutting production runtime exceptions."
        ],
        gameplayMechanics: {
          enemyType: "Any-Type Specter",
          interactionType: "dialogue",
          unlockedSkill: "Strict Compiler Blade",
          landmarkGraphic: "security_vault"
        }
      },
      {
        id: "bp-ecommerce",
        title: "International Cosmetics & E-Commerce Web Portal",
        role: "Frontend Performance Specialist",
        duration: "6 Months",
        techStack: ["Next.js", "Tailwind CSS", "Lighthouse Automation Tools"],
        achievements: [
          "Redesigned structural interface architectures in Next.js, achieving an absolute 45% reduction in time-to-interactive metric curves.",
          "Optimized metadata layers, schema marks, and document semantics to enhance crawling efficiency and search visibility."
        ],
        gameplayMechanics: {
          enemyType: "Layout Shift Golem",
          interactionType: "collision",
          unlockedSkill: "Core Web Vitals Boost",
          landmarkGraphic: "retail_megastore"
        }
      },
      {
        id: "bp-wearable",
        title: "Open-Source Telemetry Engine & IoT Hub for Divers",
        role: "Frontend Team Lead / Architect",
        duration: "6 Months",
        techStack: ["Next.js", "Firebase", "Cloud Firestore", "Google Cloud APIs (Maps)"],
        achievements: [
          "Directed day-to-day work tasks and established structural design patterns for a distributed frontend software development team.",
          "Personally engineered a custom low-level telemetry parser capable of reading binary data packets directly from diver wearable gear to auto-fill depth and oxygen metric logs."
        ],
        gameplayMechanics: {
          interactionType: "console",
          unlockedSkill: "Telemetry Transpiler",
          landmarkGraphic: "marine_base"
        }
      },
      {
        id: "bp-industrial",
        title: "Industrial Beverage Fleet Automation Dashboards",
        role: "Database & Backend Optimization Engineer",
        duration: "6 Months",
        techStack: ["NestJS", "TypeORM", "PostgreSQL", "Angular 9+", "AWS Streams"],
        achievements: [
          "Optimized high-concurrency database queries inside TypeORM and PostgreSQL to process continuous asset streams from hardware fleet systems.",
          "Created modern Rest API routes in NestJS linking cloud message queues with client views.",
          "Executed a gradual enterprise frontend rewrite migrating legacy AngularJS files safely over to Angular 9+ wrappers."
        ],
        gameplayMechanics: {
          enemyType: "Query Lock Deadlock",
          interactionType: "console",
          unlockedSkill: "Query Indexer Laser",
          landmarkGraphic: "automation_refinery"
        }
      },
      {
        id: "bp-ai-widget",
        title: "Embeddable Conversational AI Customer Support Interface",
        role: "Widget Systems Engineer",
        duration: "3 Months",
        techStack: ["Preact", "Next.js", "Vite", "Websockets"],
        achievements: [
          "Built a lightweight, embeddable conversational widget using Preact to minimize final script payloads and protect host-site paint speeds.",
          "Engineered an administrative dashboard setup using Next.js for rapid customization of live agent responses and widget features."
        ],
        gameplayMechanics: {
          interactionType: "dialogue",
          unlockedSkill: "Asynchronous Socket Bridge",
          landmarkGraphic: "ai_mainframe"
        }
      },
      {
        id: "bp-adengine",
        title: "High-Volume Metadata Aggregator & Programmatic Ad Host",
        role: "Data Pipeline Engineer",
        duration: "12 Months (Part-Time / ~10h)",
        techStack: ["Python", "Next.js", "Third-Party Media Streams (Spotify/Apple/Deezer)"],
        achievements: [
          "Authored robust parsing workers in Python to ingest structural media asset graphs from external content provider endpoints.",
          "Transformed live datasets into cached static JSON files to support fast page updates.",
          "Redesigned frontend programmatic ad component delivery layers to maximize monetization spaces and click metrics."
        ],
        gameplayMechanics: {
          interactionType: "collision",
          unlockedSkill: "Ad-Blocker Piercer",
          landmarkGraphic: "media_syndicate"
        }
      }
    ]
  },
  {
    id: "era-mindswitch",
    companyName: "Mindswitch",
    roleTitle: "Core Fullstack Developer",
    timeframe: "2023 - 2025",
    globalInfrastructure: ["Firebase Suite", "CI/CD Deployment Pipelines"],
    projects: [
      {
        id: "ms-healthcare",
        title: "Healthcare Enterprise Content Management Engine",
        role: "Core Infrastructure Engineer",
        duration: "18 Months",
        techStack: ["Firebase", "Cloud Firestore", "FireCMS", "React", "TypeScript"],
        achievements: [
          "Engineered a medical data administration platform built on top of FireCMS, streamlining workflows for non-technical healthcare creators.",
          "Resolved heavy format parsing hurdles by writing optimized browser file workers to handle massive bulk `.csv` and `.xls` uploads.",
          "Built extensible web content panels supporting interactive Markdown, custom HTML layouts, and complex rich-text transformations."
        ],
        gameplayMechanics: {
          interactionType: "console",
          unlockedSkill: "Bulk Data Transpiler",
          landmarkGraphic: "medical_cloud_hub"
        }
      }
    ]
  },
  {
    id: "era-genai",
    companyName: "Undisclosed (Gen-AI Startup)",
    roleTitle: "Senior Fullstack Architect",
    timeframe: "2025",
    globalInfrastructure: ["Google Cloud Platform", "Kubernetes", "GitHub Workflows"],
    projects: [
      {
        id: "genai-media",
        title: "High-Throughput Generative Media Application Engine",
        role: "Senior Systems Architect",
        duration: "9 Months",
        techStack: ["Next.js 14+ (App Router)", "Go (Golang)", "Prisma ORM", "PostgreSQL", "GCP Pub/Sub"],
        achievements: [
          "Designed an intermediate Go microservice acting as a middleware proxy between core AI models and the web presentation layer.",
          "Lowered total platform API response times by 35% using database structural updates and Server Component streaming mechanics.",
          "Managed background file workflows with GCP Pub/Sub asynchronous workers to execute compute-heavy watermarking jobs.",
          "Optimized high-value payment pathways and user plan interfaces to boost user upgrades and platform revenue metrics."
        ],
        gameplayMechanics: {
          enemyType: "Concurrency Overflow",
          interactionType: "collision",
          unlockedSkill: "Go Routine Shield",
          landmarkGraphic: "neural_cluster_datacenter"
        }
      }
    ]
  },
  {
    id: "era-beetechy",
    companyName: "Beetechy LLC",
    roleTitle: "Senior Lead Fullstack Engineer",
    timeframe: "2025 - Present",
    globalInfrastructure: ["AWS Cloud Infrastructure", "Terraform", "Bitbucket Pipelines", "Docker"],
    projects: [
      {
        id: "bee-wealth",
        title: "Distributed Enterprise Wealth Management Fintech Hub",
        role: "Lead Systems Architect",
        duration: "Present",
        techStack: ["Express.js", "Prisma ORM", "PostgreSQL", "Playwright", "Next.js", "AWS Lambda", "HubSpot API", "DocuSign SDK", "Conquest API"],
        achievements: [
          "Engineered and deployed the primary application foundations: a secure, automated KYC processing system and a financial planning framework.",
          "Built a complex API bridge to securely transfer active client configuration values out to the external Conquest modeling platform.",
          "Designed a bidirectional synchronization engine mapping local database entities to the HubSpot CRM API to pre-fill security forms automatically.",
          "Constructed scalable serverless tasks via AWS Lambda, running automated cron jobs and scripts to sync financial records without service drops."
        ],
        gameplayMechanics: {
          enemyType: "Out-of-Sync Exception",
          interactionType: "console",
          unlockedSkill: "Serverless Lambda Blade",
          landmarkGraphic: "fintech_hq"
        }
      }
    ]
  }
];

```

---

## 2. DIRECTORY STRUCTURE GENERATION SPECIFICATION

Generate all source scripts according to this exact structural directory blueprint:

```text
├── .config/
│   ├── tauri.conf.json              # Tauri environment wrapper configs
│   └── capacitor.config.ts          # Mobile webview engine configurations
├── src/
│   ├── components/                  # SolidJS DOM layout wrappers & UI Overlays
│   │   ├── NavigationHeader.tsx     # Permanent route selector widget
│   │   ├── ModeSelector.tsx         # Main entry portal choice interface
│   │   ├── HUDOverlay.tsx           # Runtime game status & metric board
│   │   └── ResumeModal.tsx          # Fast plain-text traditional CV modal
│   ├── game/                        # Hardware Canvas Render Pipeline
│   │   ├── EngineCore.ts            # PixiJS Application lifecycle wrapper
│   │   ├── AssetManager.ts          # Texture packer loading and sprite caching
│   │   ├── ShaderSystem.ts          # Custom CRT/Bloom fragment configurations
│   │   ├── Mode1RunnerEngine.ts     # Collision-based endless loop runner logic
│   │   ├── Mode2NovelEngine.ts      # Dialogue-based interface graphing engine
│   │   └── Mode3RPGEngine.ts        # Top-down isometric grid collision system
│   ├── store/
│   │   ├── GlobalStore.tsx          # Context layer for active state patterns
│   │   └── careerData.ts            # Sanitized system asset track source file
│   ├── index.tsx                    # System orchestrator runtime root
│   └── App.tsx                      # Component routing tree wrapper
├── tests/
│   ├── unit/                        # Vitest logic test matrices
│   ├── e2e-web/                     # Playwright cross-browser validation layers
│   ├── e2e-desktop/                 # Playwright testing scripts for Tauri environments
│   └── e2e-mobile/                  # Playwright simulated touch interface tests

```

---

## 3. CORE COMPONENT ROUTING TREE ARCHITECTURE (`src/App.tsx`)

Implement a declarative state router utilizing primitive reactive bindings. A static header controls transitions between interactive gameplay simulations and a scannable standard CV modal.

```tsx
import { Component, createSignal, Switch, Match } from 'solid-js';
import { GlobalStoreProvider } from './store/GlobalStore';
import NavigationHeader from './components/NavigationHeader';
import ModeSelector from './components/ModeSelector';
import FastTrackRunner from './components/FastTrackRunner';
import InterviewSim from './components/InterviewSim';
import DeepDiveRPG from './components/DeepDiveRPG';
import ResumeModal from './components/ResumeModal';

export const [activeRoute, setActiveRoute] = createSignal<'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume'>('portal');

const App: Component = () => {
  return (
    <GlobalStoreProvider>
      <div class="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-50 font-sans select-none antialiased">
        <NavigationHeader active={activeRoute()} onNavigate={setActiveRoute} />

        <div class="w-full h-full pt-16">
          <Switch>
            <Match when={activeRoute() === 'portal'}>
              <ModeSelector onSelect={setActiveRoute} />
            </Match>
            <Match when={activeRoute() === 'runner'}>
              <FastTrackRunner />
            </Match>
            <Match when={activeRoute() === 'novel'}>
              <InterviewSim />
            </Match>
            <Match when={activeRoute() === 'rpg'}>
              <DeepDiveRPG />
            </Match>
            <Match when={activeRoute() === 'text-resume'}>
              <ResumeModal onClose={() => setActiveRoute('portal')} />
            </Match>
          </Switch>
        </div>
      </div>
    </GlobalStoreProvider>
  );
};

export default App;

```

---

## 4. PIXIJS V8 WEBGL/WEBGPU GRAPHICS ENGINES SPECIFICATION (`src/game/`)

You must construct highly modular, framework-agnostic engine controllers that bridge PixiJS rendering mechanics with external SolidJS state updates.

### 4.1 Base Engine Orchestrator (`src/game/EngineCore.ts`)

Implement canvas initialization matching the performance limits of the hardware layer (WebGPU native with automated WebGL pipelines).

```typescript
import { Application, Container } from 'pixi.js';

export class EngineCore {
  public app!: Application;
  public worldStage!: Container;
  private resizeListener!: ResizeObserver;

  public async boot(canvasRef: HTMLCanvasElement, wrapperRef: HTMLElement): Promise<void> {
    this.app = new Application();

    // Wire WebGPU configuration with automatic fallback steps
    await this.app.init({
      view: canvasRef,
      resizeTo: wrapperRef,
      resolution: Math.min(window.devicePixelRatio, 2),
      autoDensity: true,
      backgroundColor: 0x020617, // Tailwind Slate-950
      antialias: true,
      preference: 'webgpu'
    });

    this.worldStage = new Container();
    this.app.stage.addChild(this.worldStage);

    this.initResizeTracking(wrapperRef);
  }

  private initResizeTracking(wrapperRef: HTMLElement): void {
    this.resizeListener = new ResizeObserver(() => {
      this.app.resize();
      this.recalculateViewportBounds();
    });
    this.resizeListener.observe(wrapperRef);
  }

  private recalculateViewportBounds(): void {
    if (!this.app) return;
    // Execute matrix math to adjust drawing boundaries dynamically
  }

  public teardown(): void {
    if (this.resizeListener) this.resizeListener.disconnect();
    this.app.destroy(true, { children: true, texture: true, context: true });
  }
}

```

### 4.2 Asset & Rendering System (`src/game/AssetManager.ts` & ShaderSystem.ts)

* **Procedural Geometric Generation:** If local image assets load slow or are missing, write rendering fallback paths that construct UI panels using vectors (`new Graphics().rect()`) to guarantee instantaneous loads.
* **Post-Processing Shaders:** Inject custom fragment configurations into the root filter chain (`app.stage.filters`). The template file must declare a pipeline implementing a subtle chromatic aberration script paired with neon bloom processing layers.

---

## 5. RECRUITER-FRIENDLY GAMEPLAY ENGINE MECHANICS

Implement the three layout modules to maximize access for recruiters running on tight schedules. Text information must display inside highly styled, clean DOM overlays built above the hardware canvas layer.

### 5.1 Mode 1: The Fast Track (Casual Endless Runner)

* **Aesthetics:** High-speed horizontal 2D layout running at 60fps. The background updates smooth parallax panels representing your timeline blocks.
* **Controls:** Map mouse button triggers, keyboard space presses, and mobile screen taps to trigger jumping logic ($y_{velocity} = -jumpImpulse$).
* **Game Rules:** The character moves continuously. Floating blocks appear along the timeline track representing concrete tech choices (TypeScript, Go, React).
* **Data Layout:** Collecting a block pops up floating text particles (+1 XP). As the player passes landmarks representing parent companies, the game uses signals to slide a clean text panel into the screen showing role descriptions, completely avoiding loose popups.

### 5.2 Mode 2: Interview Simulation (Dialogue Engine Variant)

* **Aesthetics:** High-contrast retro terminal display mapping interaction components through clear conversation patterns.
* **Controls:** Simple screen clicks and finger taps on clean button interfaces.
* **Game Rules:** A virtual recruiter node presents conversational choices (`"Review current fintech projects"`, `"Inspect backend performance engineering records"`).
* **Data Layout:** Clicking options fires a neat laser effect across the canvas layer, instantly updating the DOM panel view with real project achievements, technical tools, and metrics (`35% latency reduction`, `10k daily active users`).

### 5.3 Mode 3: Deep Dive (Top-Down Isometric Office RPG)

* **Aesthetics:** Top-down 2.5D grid workspace. The map splits into different rooms categorized by calendar years.
* **Controls:** Traditional keyboard inputs (WASD/Arrows), click-to-path navigation lines, or virtual touch joysticks on mobile layouts.
* **Game Rules:** The player traverses the room network. Proximity circles protect active mainframe consoles and database cluster objects. Approaching a node fires an accessible HUD tip indicator: `[Press E or Tap to Decrypt System Logs]`.
* **Data Layout:** Engaging with nodes displays comprehensive overlay modals detailing data parsing workflows, cloud infrastructures, and leading system integrations.

---

## 6. END-TO-END MULTI-ENVIRONMENT PLATFORM TESTING SPECIFICATION

To ensure flawless stability across Web browsers, Tauri desktop containers, and Capacitor mobile wrappers, implement this robust end-to-end multi-platform verification matrix.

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
│ - Injects Playwright contexts   │               │ - Injects mobile webview drivers│
│ - Asserts system file paths     │               │ - Validates touch event inputs  │
└─────────────────────────────────┘               └─────────────────────────────────┘

```

### 6.1 Web Browser Automated Integration Suites (`tests/e2e-web/portfolio.spec.ts`)

Configure Playwright to validate core user entry pathways, canvas viewport allocations, and clean navigation changes.

```typescript
import { test, expect } from '@playwright/test';

test.describe('Portfolio Core Web Verification Engine', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('Root screen should instantiate and handle layout fallbacks properly', async ({ page }) => {
    // Assert primary entry points
    await expect(page.locator('text=Select Experience Mode')).toBeVisible();

    // Activate fallback plaintext modal layer
    const resumeTrigger = page.locator('button:has-text("Plain Text CV")');
    await expect(resumeTrigger).toBeVisible();
    await resumeTrigger.click();

    // Assert data ingestion accuracy
    await expect(page.locator('text=Senior Fullstack Architect')).toBeVisible();
    await page.locator('button:has-text("Close")').click();
  });

  test('Mode 1 Casual Runner should handle continuous inputs and process signal milestones', async ({ page }) => {
    await page.click('button:has-text("Fast Track")');
    const drawingCanvas = page.locator('canvas');
    await expect(drawingCanvas).toBeVisible();

    // Emulate sequential layout interactions
    await drawingCanvas.click();
    await page.keyboard.press('Space');

    // Confirm core component score engines match signal states
    const runningHUD = page.locator('#hud-metric-panel');
    await expect(runningHUD).toBeDefined();
  });
});

```

### 6.2 Native Desktop Testing Pipeline (`tests/e2e-desktop/tauri.spec.ts`)

To automate native desktop apps via Playwright, bypass the native platform wrapper window bounds by instructing the application to start a debug server port during testing. This exposes the native system inner webview instance directly to the browser test context.

```typescript
import { test, expect } from '@playwright/test';
import { spawn, ChildProcess } from 'child_process';
import path from 'path';

let tauriAppProcess: ChildProcess;

test.describe('Tauri Native Desktop Webview Automation Suite', () => {
  test.beforeAll(async () => {
    // Spin up local Tauri development server bound to internal container targets
    tauriAppProcess = spawn('cargo', ['tauri', 'dev', '--config', '{"tauri":{"bundle":{"identifier":"com.agent.test"}}}'], {
      stdio: 'inherit',
      shell: true
    });

    // Provide safe time window for Rust compilation loops and Webview container boots
    await new Promise((resolve) => setTimeout(resolve, 15000));
  });

  test.afterAll(() => {
    if (tauriAppProcess) tauriAppProcess.kill();
  });

  test('Desktop native webview container must mount canvas application correctly', async ({ playwright }) => {
    // Bind testing engine straight to the custom Tauri internal webview debug endpoint
    const appBrowser = await playwright.chromium.connectOverCDP('http://localhost:1420');
    const appDefaultContext = appBrowser.contexts()[0];
    const desktopPage = appDefaultContext.pages()[0];

    // Assert system canvas features are present within the application desktop surface
    const structuralCanvas = desktopPage.locator('canvas');
    await expect(structuralCanvas).toBeVisible();

    await appBrowser.close();
  });
});

```

### 6.3 Native Mobile Emulation Viewport Test Loop (`tests/e2e-mobile/capacitor.spec.ts`)

To evaluate touch interactions, gesture recognition, and responsive mobile layouts, configure a high-density viewport emulation profile inside the testing workflow.

```typescript
import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 14 Pro Max'],
  hasTouch: true,
  isMobile: true
});

test.describe('Capacitor Mobile Touch Interaction Loop Framework', () => {
  test('Mobile layout must handle touch events and adapt viewports properly', async ({ page }) => {
    await page.goto('http://localhost:5173');

    // Check if mobile navigation triggers show up on small screens
    const responsiveMenu = page.locator('#mobile-navigation-toggle');
    if (await responsiveMenu.isVisible()) {
      await responsiveMenu.click();
    }

    // Route to Casual Runner view and emulate real screen touch gestures
    await page.click('button:has-text("Fast Track")');
    await page.touchscreen.tap(150, 400); // Trigger jump trajectory calculation

    // Confirm layout does not overflow or stretch rendering targets uncomfortably
    const portfolioCanvas = page.locator('canvas');
    const frameBounds = await portfolioCanvas.boundingBox();
    expect(frameBounds?.width).toBeLessThanOrEqual(430); // Max safe device window bounds
  });
});

```

---

## 7. EXECUTABLE ENVIRONMENT MATRIX BUILD SCRIPTS (`package.json`)

Configure your environment settings to run individual platform builds and verification flows cleanly.

```json
{
  "name": "interactive-multi-mode-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build:web": "vite build",
    "preview": "vite preview",
    "test:unit": "vitest run",
    "test:e2e-web": "playwright test tests/e2e-web",
    "tauri:dev": "tauri dev",
    "tauri:build": "tauri build",
    "test:e2e-desktop": "playwright test tests/e2e-desktop",
    "mobile:android-sync": "vite build && cap sync android",
    "mobile:android-open": "cap open android",
    "test:e2e-mobile": "playwright test tests/e2e-mobile"
  },
  "dependencies": {
    "@capacitor/core": "^6.0.0",
    "@capacitor/ios": "^6.0.0",
    "@capacitor/android": "^6.0.0",
    "pixi.js": "^8.1.0",
    "solid-js": "^1.8.18"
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

## 8. AGENT SYSTEM RUNTIME EXECUTION SEQUENCE

You are required to follow this precise development checklist during code generation loops:

1. **Ingest Data Pipeline:** Inject the core data structure (`careerData.ts`) without modifications or dropping data attributes.
2. **Mount Render Pipeline:** Initialize your central canvas systems via `EngineCore.ts`. Add automatic fallback mechanisms to guarantee stable visual renders if WebGPU hooks are missing.
3. **Deploy Modals & DOM Elements:** Connect SolidJS reactive layers to build interface panels directly above active rendering canvas configurations.
4. **Execute Testing Pipelines:** Run unit checks followed by the automated Playwright web, desktop, and mobile test workflows to guarantee complete product validation before deployment.

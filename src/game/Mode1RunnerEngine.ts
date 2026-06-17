import { Container, Graphics, Text } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { AssetManager, LandmarkAsset } from './AssetManager';
import { STRATEGIC_CAREER_DATA, CareerEra, ProjectDetails } from '../store/careerData';

interface ParallaxLayer {
  graphics: Graphics;
  speed: number;
  x: number;
}

interface TechBlock {
  container: Container;
  x: number;
  y: number;
  width: number;
  height: number;
  project: ProjectDetails;
  passed: boolean;
}

interface EraGate {
  container: Container;
  x: number;
  y: number;
  era: CareerEra;
  passed: boolean;
}

interface XPParticle {
  text: Text;
  y: number;
  alpha: number;
  lifetime: number;
}

const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const GROUND_RATIO = 0.78;
const PLAYER_SIZE = 24;
const PLAYER_X = 120;
const BASE_SPEED = 3;

export class Mode1RunnerEngine {
  private engine: EngineCore;
  private assets: AssetManager;
  private player!: Container;
  private playerY = 0;
  private playerVy = 0;
  private groundY = 0;
  private parallaxLayers: ParallaxLayer[] = [];
  private techBlocks: TechBlock[] = [];
  private eraGates: EraGate[] = [];
  private particles: XPParticle[] = [];
  private score = 0;
  private projectQueue: ProjectDetails[] = [];
  private eraQueue: CareerEra[] = [];
  private milestoneCallback: (era: CareerEra, project: ProjectDetails) => void;
  private scoreCallback: (score: number) => void;
  private speed = BASE_SPEED;
  private running = false;
  private jumpPressed = false;

  constructor(
    engine: EngineCore,
    onMilestone: (era: CareerEra, project: ProjectDetails) => void,
    onScore: (score: number) => void,
  ) {
    this.engine = engine;
    this.assets = AssetManager.getInstance();
    this.milestoneCallback = onMilestone;
    this.scoreCallback = onScore;
    this.buildQueues();
  }

  private buildQueues(): void {
    for (const era of STRATEGIC_CAREER_DATA) {
      this.eraQueue.push(era);
      for (const project of era.projects) {
        this.projectQueue.push(project);
      }
    }
    this.projectQueue.sort(() => Math.random() - 0.5);
  }

  start(): void {
    const stage = this.engine.worldStage;
    const { width, height } = this.engine.app.screen;
    this.groundY = height * GROUND_RATIO;

    for (let i = 0; i < 3; i++) {
      const g = new Graphics();
      g.rect(0, 0, width, height);
      g.fill({ color: [0x0f172a, 0x1e293b, 0x334155][i], alpha: 0.5 - i * 0.15 });
      stage.addChild(g);
      this.parallaxLayers.push({ graphics: g, speed: 0.2 + i * 0.3, x: 0 });
    }

    const ground = new Graphics();
    ground.rect(0, this.groundY, width, height - this.groundY);
    ground.fill({ color: 0x1e293b });
    stage.addChild(ground);

    const groundLine = new Graphics();
    groundLine.rect(0, this.groundY, width, 2);
    groundLine.fill({ color: 0x475569 });
    stage.addChild(groundLine);

    this.player = this.assets.createPlayerSprite();
    stage.addChild(this.player);

    this.spawnEraGates();
    this.spawnInitialBlocks();

    this.running = true;
    this.engine.app.ticker.add(this.update, this);
  }

  private spawnEraGates(): void {
    let gateX = this.engine.app.screen.width + 100;
    for (const era of STRATEGIC_CAREER_DATA) {
      const graphicType: LandmarkAsset = era.projects[0]?.gameplayMechanics?.landmarkGraphic as LandmarkAsset || 'monolith_design_studio';
      const gate = this.assets.createLandmarkSprite(
        graphicType,
        `${era.companyName} (${era.timeframe})`,
      );
      gate.x = gateX;
      gate.y = this.groundY - 30;
      this.engine.worldStage.addChild(gate);
      this.eraGates.push({ container: gate, x: gateX, y: this.groundY - 30, era, passed: false });
      gateX += this.engine.app.screen.width * 0.8;
    }
  }

  private spawnInitialBlocks(): void {
    let blockX = this.engine.app.screen.width + 200;
    for (let i = 0; i < 10 && this.projectQueue.length > 0; i++) {
      const project = this.projectQueue.shift()!;
      this.spawnBlock(project, blockX + i * 300);
    }
  }

  private spawnBlock(project: ProjectDetails, x: number): void {
    const w = 40 + Math.random() * 30;
    const h = 20 + Math.random() * 20;
    const colors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const tech = project.techStack[Math.floor(Math.random() * project.techStack.length)];

    const block = this.assets.createTechBlock(tech, w, h, color);
    block.x = x;
    block.y = this.groundY - h - 10;
    this.engine.worldStage.addChild(block);
    this.techBlocks.push({ container: block, x, y: this.groundY - h - 10, width: w, height: h, project, passed: false });
  }

  private update = (): void => {
    if (!this.running) return;

    const dt = this.engine.app.ticker.deltaMS / 16;
    this.speed = BASE_SPEED + this.score * 0.01;

    this.playerVy += GRAVITY * dt;
    this.playerY += this.playerVy * dt;

    if (this.playerY >= this.groundY - PLAYER_SIZE) {
      this.playerY = this.groundY - PLAYER_SIZE;
      this.playerVy = 0;
    }

    this.player.x = PLAYER_X;
    this.player.y = this.playerY;

    for (const layer of this.parallaxLayers) {
      layer.x -= this.speed * layer.speed * dt;
      if (layer.x <= -this.engine.app.screen.width) {
        layer.x += this.engine.app.screen.width;
      }
      layer.graphics.x = layer.x;
    }

    for (let i = this.techBlocks.length - 1; i >= 0; i--) {
      const block = this.techBlocks[i];
      block.x -= this.speed * dt;
      block.container.x = block.x;

      if (this.checkAABB(block.x, block.y, block.width, block.height) && !block.passed) {
        block.passed = true;
        this.score += 10;
        this.scoreCallback(this.score);
        this.milestoneCallback(STRATEGIC_CAREER_DATA[0], block.project);
        this.spawnParticle(block.x, block.y, `+1 XP ${block.project.gameplayMechanics.unlockedSkill || ''}`);
      }

      if (block.x + block.width < -100) {
        this.engine.worldStage.removeChild(block.container);
        block.container.destroy({ children: true });
        this.techBlocks.splice(i, 1);

        if (this.projectQueue.length > 0) {
          const next = this.projectQueue.shift()!;
          this.spawnBlock(next, this.engine.app.screen.width + 100);
        }
      }
    }

    for (const gate of this.eraGates) {
      gate.x -= this.speed * dt;
      gate.container.x = gate.x;

      if (gate.x + 60 < PLAYER_X && !gate.passed) {
        gate.passed = true;
        this.milestoneCallback(gate.era, gate.era.projects[0]);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.y -= 1.5 * dt;
      p.alpha -= 0.02 * dt;
      p.text.y = p.y;
      p.text.alpha = p.alpha;
      if (p.alpha <= 0) {
        this.engine.worldStage.removeChild(p.text);
        p.text.destroy();
        this.particles.splice(i, 1);
      }
    }

    this.jumpPressed = false;
  };

  private checkAABB(bx: number, by: number, bw: number, bh: number): boolean {
    const px = PLAYER_X;
    const py = this.playerY;
    return px < bx + bw && px + PLAYER_SIZE > bx && py < by + bh && py + PLAYER_SIZE > by;
  }

  private spawnParticle(x: number, y: number, text: string): void {
    const t = this.assets.createFloatingText(text);
    t.x = x;
    t.y = y;
    this.engine.worldStage.addChild(t);
    this.particles.push({ text: t, y, alpha: 1, lifetime: 60 });
  }

  jump(): void {
    if (this.playerY >= this.groundY - PLAYER_SIZE - 1) {
      this.playerVy = JUMP_STRENGTH;
    }
  }

  stop(): void {
    this.running = false;
    this.engine.app.ticker.remove(this.update, this);
    this.engine.worldStage.removeChildren();
  }
}

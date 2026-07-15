import { Graphics, Text, Sprite } from 'pixi.js';
import type { Container, AnimatedSprite } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { AssetManager } from './AssetManager';
import type { CareerEra, ProjectDetails } from '../store/careerData';
import { STRATEGIC_CAREER_DATA } from '../store/careerData';

interface ParallaxLayer {
  graphics: Graphics;
  speed: number;
  x: number;
}

interface SkillItem {
  container: Container;
  label: Text;
  x: number;
  y: number;
  width: number;
  height: number;
  project: ProjectDetails;
  passed: boolean;
}

interface CompanyBuilding {
  container: Container;
  x: number;
}

interface FloatingLabel {
  text: Text;
  y: number;
  alpha: number;
}

interface TerrainObstacle {
  graphics: Graphics;
  x: number;
  y: number;
  width: number;
  height: number;
}

const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const GROUND_RATIO = 0.78;
const PLAYER_SIZE = 24;
const BASE_SPEED = 3;
const DESIRED_INTERVAL_FRAMES = 300;
const BUILDING_SPACING_MULTIPLIER = 1.2;

const SKILL_ICON_MAP: Record<string, string> = {
  robot: 'robot',
  heart: 'heart',
  money: 'money',
  shield: 'shield',
  database: 'database',
  cloud: 'cloud',
  code: 'code',
  ai: 'ai',
  doc: 'doc',
  sync: 'sync',
  cube: 'cube',
  cart: 'cart',
};

export class Mode1RunnerEngine {
  private engine: EngineCore;
  private assets: AssetManager;
  private player!: AnimatedSprite;
  private playerY = 0;
  private playerVy = 0;
  private playerX = 120;
  private groundY = 0;
  private parallaxLayers: ParallaxLayer[] = [];
  private skillItems: SkillItem[] = [];
  private companyBuildings: CompanyBuilding[] = [];
  private floatingLabels: FloatingLabel[] = [];
  private terrainObstacles: TerrainObstacle[] = [];
  private score = 0;
  private projectQueue: ProjectDetails[] = [];
  private milestoneCallback: (era: CareerEra, project: ProjectDetails) => void;
  private scoreCallback: (score: number) => void;
  private speed = BASE_SPEED;
  private running = false;
  private allSkillsSpawned = false;
  private nextSpawnX = 0;
  private completionCallback: (() => void) | null = null;

  constructor(
    engine: EngineCore,
    onMilestone: (era: CareerEra, project: ProjectDetails) => void,
    onScore: (score: number) => void,
    onComplete?: () => void,
  ) {
    this.engine = engine;
    this.assets = AssetManager.getInstance();
    this.milestoneCallback = onMilestone;
    this.scoreCallback = onScore;
    this.completionCallback = onComplete || null;
    this.buildQueues();
  }

  private buildQueues(): void {
    for (const era of STRATEGIC_CAREER_DATA) {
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
    this.playerX = Math.max(60, Math.min(180, width * 0.18));

    const bgSprite = new Sprite(AssetManager.getBackgroundTexture());
    bgSprite.width = width;
    bgSprite.height = height;
    stage.addChild(bgSprite);

    for (let i = 0; i < 2; i++) {
      const g = new Graphics();
      g.rect(0, this.groundY - 40, width, 40);
      g.fill({ color: [0x1e293b, 0x0f172a][i], alpha: 0.6 - i * 0.2 });
      stage.addChild(g);
      this.parallaxLayers.push({ graphics: g, speed: 0.1 + i * 0.15, x: 0 });
    }

    const ground = new Graphics();
    ground.rect(0, this.groundY, width, height - this.groundY);
    ground.fill({ color: 0x1e293b });
    stage.addChild(ground);

    const roadLine = new Graphics();
    roadLine.rect(0, this.groundY, width, 3);
    roadLine.fill({ color: 0x475569 });
    stage.addChild(roadLine);

    for (let i = 0; i < width; i += 40) {
      const dash = new Graphics();
      dash.rect(i, this.groundY + 20, 20, 2);
      dash.fill({ color: 0xfbbf24, alpha: 0.3 });
      stage.addChild(dash);
    }

    this.player = this.assets.createAnimatedPlayer();
    this.player.anchor.set(0.5, 0.5);
    this.player.x = this.playerX;
    this.player.y = this.groundY - PLAYER_SIZE;
    stage.addChild(this.player);

    this.spawnCompanyBuildings();
    this.spawnInitialSkills();
    this.spawnInitialObstacles();

    this.running = true;
    this.engine.app.ticker.add(this.update, this);
    window.addEventListener('resize', this.handleResize);
  }

  private spawnCompanyBuildings(): void {
    const { width } = this.engine.app.screen;
    const buildingWidth = 60;
    const buildingHeight = 100;
    let bx = width + 80;

    const colors = [0x3b82f6, 0x10b981, 0x8b5cf6, 0xf59e0b, 0xec4899];

    for (let i = 0; i < STRATEGIC_CAREER_DATA.length; i++) {
      const era = STRATEGIC_CAREER_DATA[i];
      const color = colors[i % colors.length];
      const building = this.assets.createCompanyBuilding(era.companyName, color, buildingWidth, buildingHeight);
      building.x = bx;
      building.y = this.groundY;
      this.engine.worldStage.addChild(building);

      this.companyBuildings.push({ container: building, x: bx });
      bx += width * BUILDING_SPACING_MULTIPLIER;
    }
  }

  private get skillSpacing(): number {
    return this.speed * DESIRED_INTERVAL_FRAMES;
  }

  private spawnInitialSkills(): void {
    const firstX = this.playerX + this.speed * 120;
    this.nextSpawnX = firstX + this.skillSpacing;
    const project = this.projectQueue.shift()!;
    this.spawnSkill(project, firstX);
    for (let i = 0; i < 5 && this.projectQueue.length > 0; i++) {
      const p = this.projectQueue.shift()!;
      this.spawnSkill(p, this.nextSpawnX);
      this.nextSpawnX += this.skillSpacing;
    }
    if (this.projectQueue.length === 0) this.allSkillsSpawned = true;
  }

  private spawnInitialObstacles(): void {
    const { width } = this.engine.app.screen;

    for (let i = 0; i < 4; i++) {
      this.spawnObstacle(width + 120 + i * (width * 0.45 + Math.random() * 80));
    }
  }

  private spawnObstacle(x: number): void {
    const tex = EngineCore.getTexture('/images/obstacle_sprite.png');
    
    const targetHeight = 35 + Math.random() * 10;
    const scale = targetHeight / tex.height;
    const obstacleWidth = tex.width * scale;
    const obstacleHeight = targetHeight;
    
    const sprite = new Sprite(tex);
    sprite.width = obstacleWidth;
    sprite.height = obstacleHeight;
    sprite.x = x;
    sprite.y = this.groundY - obstacleHeight;
    
    this.engine.worldStage.addChild(sprite);
    
    this.terrainObstacles.push({
      graphics: sprite as unknown as Graphics,
      x, 
      y: this.groundY - obstacleHeight,
      width: obstacleWidth, 
      height: obstacleHeight,
    });
  }

  private spawnNextSkill(): void {
    if (this.projectQueue.length === 0) {
      this.allSkillsSpawned = true;
      return;
    }
    const project = this.projectQueue.shift()!;
    let rightmostX = this.engine.app.screen.width + 80;
    for (const item of this.skillItems) {
      if (item.x > rightmostX) rightmostX = item.x;
    }
    this.spawnSkill(project, rightmostX + this.skillSpacing);
    if (this.projectQueue.length === 0) this.allSkillsSpawned = true;
  }

  private spawnSkill(project: ProjectDetails, x: number): void {
    const iconType = SKILL_ICON_MAP[project.skillIcon || ''] || 'code';
    const icon = this.assets.createSkillIcon(iconType, 30);
    icon.x = x;
    icon.y = this.groundY - 35;
    this.engine.worldStage.addChild(icon);

    const labelMap: Record<string, string> = {
      robot: 'AI Agent',
      heart: 'Med-Tech',
      money: 'FinTech',
      shield: 'Security',
      database: 'Data',
      cloud: 'Cloud',
      code: 'Code',
      ai: 'Gen AI',
      doc: 'Docs',
      sync: 'Sync',
      cube: 'Infra',
      cart: 'E-Com',
    };

    const label = new Text({
      text: labelMap[iconType] || project.techStack[0] || 'Skill',
      style: {
        fill: 0x94a3b8,
        fontSize: 8,
        fontFamily: 'monospace',
      },
    });
    label.anchor.set(0.5, 0);
    label.x = x;
    label.y = this.groundY - 35 + 18;
    this.engine.worldStage.addChild(label);

    this.skillItems.push({
      container: icon,
      label,
      x,
      y: this.groundY - 35,
      width: 30,
      height: 30,
      project,
      passed: false,
    });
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
    this.player.x = this.playerX;
    this.player.y = this.playerY;

    for (const layer of this.parallaxLayers) {
      layer.x -= this.speed * layer.speed * dt;
      if (layer.x <= -this.engine.app.screen.width) layer.x += this.engine.app.screen.width;
      layer.graphics.x = layer.x;
    }

    for (let i = this.companyBuildings.length - 1; i >= 0; i--) {
      const bld = this.companyBuildings[i];
      bld.x -= this.speed * dt;
      bld.container.x = bld.x;
      if (bld.x < -100) {
        this.engine.worldStage.removeChild(bld.container);
        bld.container.destroy({ children: true });
        this.companyBuildings.splice(i, 1);
      }
    }

    for (let i = this.terrainObstacles.length - 1; i >= 0; i--) {
      const obs = this.terrainObstacles[i];
      obs.x -= this.speed * dt;
      obs.graphics.x = obs.x;
      if (this.checkRectCollision(this.playerX, this.playerY, PLAYER_SIZE, PLAYER_SIZE, obs.x, obs.y, obs.width, obs.height)) {
        this.playerY = this.groundY - PLAYER_SIZE;
        this.playerVy = 0;
      }
      if (obs.x < -100) {
        this.engine.worldStage.removeChild(obs.graphics);
        obs.graphics.destroy();
        this.terrainObstacles.splice(i, 1);
        this.spawnObstacle(this.engine.app.screen.width + 20);
      }
    }

    let anySkillLeft = false;
    for (let i = this.skillItems.length - 1; i >= 0; i--) {
      const item = this.skillItems[i];
      item.x -= this.speed * dt;
      item.container.x = item.x;
      if (item.x < -100) {
        this.engine.worldStage.removeChild(item.container);
        item.container.destroy({ children: true });
        this.engine.worldStage.removeChild(item.label);
        item.label.destroy();
        this.skillItems.splice(i, 1);
        if (!this.allSkillsSpawned) this.spawnNextSkill();
        continue;
      }
      anySkillLeft = true;

      if (this.checkRectCollision(this.playerX, this.playerY, PLAYER_SIZE, PLAYER_SIZE, item.x, item.y, item.width, item.height) && !item.passed) {
        item.passed = true;
        this.score += 10;
        this.scoreCallback(this.score);
        const projectEra = STRATEGIC_CAREER_DATA.find(e => e.projects.includes(item.project)) || STRATEGIC_CAREER_DATA[0];
        this.milestoneCallback(projectEra, item.project);

        const label = new Text({
          text: `+${item.project.achievements[0].slice(0, 30)}`,
          style: {
            fill: 0x22d3ee,
            fontSize: 10,
            fontFamily: 'monospace',
            fontWeight: 'bold',
          },
        });
        label.x = item.x;
        label.y = item.y;
        label.anchor.set(0.5, 0.5);
        this.engine.worldStage.addChild(label);
        this.floatingLabels.push({ text: label, y: item.y, alpha: 1 });

        const iconType = item.project.skillIcon || 'code';
        const iconColor: Record<string, number> = {
          robot: 0x8b5cf6, heart: 0xef4444, money: 0xf59e0b, shield: 0x10b981,
          database: 0x3b82f6, cloud: 0x64748b, code: 0x22d3ee, ai: 0xec4899,
          doc: 0x64748b, sync: 0x10b981, cube: 0x8b5cf6, cart: 0x3b82f6,
        };
        const effect = this.assets.createCollectEffect(item.x, item.y, iconColor[iconType] || 0x22d3ee, this.engine.app.ticker);
        this.engine.worldStage.addChild(effect);

        this.engine.worldStage.removeChild(item.container);
        item.container.destroy({ children: true });
        this.engine.worldStage.removeChild(item.label);
        item.label.destroy();
        this.skillItems.splice(i, 1);

        if (!this.allSkillsSpawned) this.spawnNextSkill();
      }
    }

    for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
      const fl = this.floatingLabels[i];
      fl.y -= 1.2 * dt;
      fl.alpha -= 0.015 * dt;
      fl.text.y = fl.y;
      fl.text.alpha = fl.alpha;
      if (fl.alpha <= 0) {
        this.engine.worldStage.removeChild(fl.text);
        fl.text.destroy();
        this.floatingLabels.splice(i, 1);
      }
    }

    if (this.allSkillsSpawned && !anySkillLeft && this.completionCallback) {
      this.running = false;
      this.engine.app.ticker.remove(this.update, this);
      this.completionCallback();
    }
  };

  private checkRectCollision(ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number): boolean {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  private handleResize = (): void => {
    if (!this.running) return;
    const { height } = this.engine.app.screen;
    this.groundY = height * GROUND_RATIO;
    this.playerY = Math.min(this.playerY, this.groundY - PLAYER_SIZE);
  };

  jump(): void {
    if (this.playerY >= this.groundY - PLAYER_SIZE - 1) {
      this.playerVy = JUMP_STRENGTH;
    }
  }

  stop(): void {
    this.running = false;
    window.removeEventListener('resize', this.handleResize);
    this.engine.app.ticker.remove(this.update, this);
    this.engine.worldStage.removeChildren();
  }
}

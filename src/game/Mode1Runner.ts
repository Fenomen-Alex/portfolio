import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { InputController } from './InputController';
import { CAREER_DATA_MATRIX, ProjectRecord } from '../store/careerData';

interface Block {
  graphics: Graphics;
  x: number;
  y: number;
  width: number;
  height: number;
  project: ProjectRecord;
  passed: boolean;
}

const GRAVITY = 0.6;
const JUMP_STRENGTH = -12;
const GROUND_Y = 0.8;
const BLOCK_SPEED = 4;
const PLAYER_SIZE = 30;
const PLAYER_X = 100;

export class Mode1Runner {
  private engine: EngineCore;
  private input: InputController;
  private playerGraphics!: Graphics;
  private playerY = 0;
  private playerVy = 0;
  private groundY = 0;
  private blocks: Block[] = [];
  private blockTimer = 0;
  private blockInterval = 90;
  private score = 0;
  private projectQueue: ProjectRecord[] = [];
  private hudText!: Text;
  private running = false;
  private onCollision: (project: ProjectRecord) => void;
  private onScoreUpdate: (score: number) => void;

  constructor(
    engine: EngineCore,
    input: InputController,
    onCollision: (project: ProjectRecord) => void,
    onScoreUpdate: (score: number) => void,
  ) {
    this.engine = engine;
    this.input = input;
    this.onCollision = onCollision;
    this.onScoreUpdate = onScoreUpdate;
    this.buildProjectQueue();
  }

  private buildProjectQueue(): void {
    for (const era of CAREER_DATA_MATRIX) {
      for (const project of era.projects) {
        this.projectQueue.push(project);
      }
    }
    this.projectQueue = this.projectQueue.sort(() => Math.random() - 0.5);
  }

  start(): void {
    const stage = this.engine.stageContainer;
    const { width, height } = this.engine.app.screen;
    this.groundY = height * GROUND_Y;

    this.playerGraphics = new Graphics();
    this.playerGraphics.rect(0, 0, PLAYER_SIZE, PLAYER_SIZE);
    this.playerGraphics.fill({ color: 0x3b82f6 });
    stage.addChild(this.playerGraphics);

    this.hudText = new Text({
      text: 'Score: 0',
      style: new TextStyle({ fill: 0xffffff, fontSize: 16 }),
    });
    this.hudText.x = 10;
    this.hudText.y = 10;
    stage.addChild(this.hudText);

    this.resetPlayer();
    this.running = true;
    this.engine.app.ticker.add(this.update, this);
  }

  private resetPlayer(): void {
    this.playerY = this.groundY - PLAYER_SIZE;
    this.playerVy = 0;
  }

  private update = (): void => {
    if (!this.running) return;

    const dt = this.engine.app.ticker.deltaMS / 16;

    this.playerVy += GRAVITY * dt;
    this.playerY += this.playerVy * dt;

    if (this.playerY >= this.groundY - PLAYER_SIZE) {
      this.playerY = this.groundY - PLAYER_SIZE;
      this.playerVy = 0;
    }

    if (
      (this.input.wasKeyPressed('Space') || this.input.wasKeyPressed('ArrowUp') || this.input.pointerJustPressed) &&
      this.playerY >= this.groundY - PLAYER_SIZE - 1
    ) {
      this.playerVy = JUMP_STRENGTH;
    }

    this.playerGraphics.x = PLAYER_X;
    this.playerGraphics.y = this.playerY;

    this.blockTimer += dt;
    if (this.blockTimer >= this.blockInterval && this.projectQueue.length > 0) {
      this.blockTimer = 0;
      this.spawnBlock();
    }

    for (let i = this.blocks.length - 1; i >= 0; i--) {
      const block = this.blocks[i];
      block.x -= BLOCK_SPEED * dt;
      block.graphics.x = block.x;
      block.graphics.y = block.y;

      if (this.checkCollision(block) && !block.passed) {
        block.passed = true;
        this.score += 10;
        this.hudText.text = `Score: ${this.score}`;
        this.onScoreUpdate(this.score);
        this.onCollision(block.project);
      }

      if (block.x + block.width < 0) {
        this.engine.stageContainer.removeChild(block.graphics);
        block.graphics.destroy();
        this.blocks.splice(i, 1);
      }
    }

    this.input.endFrame();
  };

  private spawnBlock(): void {
    const project = this.projectQueue.shift()!;
    const { width, height } = this.engine.app.screen;
    const blockWidth = 40 + Math.random() * 30;
    const blockHeight = 20 + Math.random() * 30;

    const graphics = new Graphics();
    graphics.rect(0, 0, blockWidth, blockHeight);
    graphics.fill({ color: 0xef4444 });

    const blockX = width;
    const blockY = this.groundY - blockHeight;

    graphics.x = blockX;
    graphics.y = blockY;
    this.engine.stageContainer.addChild(graphics);

    this.blocks.push({
      graphics,
      x: blockX,
      y: blockY,
      width: blockWidth,
      height: blockHeight,
      project,
      passed: false,
    });
  }

  private checkCollision(block: Block): boolean {
    const px = PLAYER_X;
    const py = this.playerY;
    const pw = PLAYER_SIZE;
    const ph = PLAYER_SIZE;

    return (
      px < block.x + block.width &&
      px + pw > block.x &&
      py < block.y + block.height &&
      py + ph > block.y
    );
  }

  stop(): void {
    this.running = false;
    this.engine.app.ticker.remove(this.update, this);
    for (const block of this.blocks) {
      this.engine.stageContainer.removeChild(block.graphics);
      block.graphics.destroy();
    }
    this.blocks = [];
    if (this.playerGraphics) {
      this.engine.stageContainer.removeChild(this.playerGraphics);
      this.playerGraphics.destroy();
    }
    if (this.hudText) {
      this.engine.stageContainer.removeChild(this.hudText);
      this.hudText.destroy();
    }
    this.input.destroy();
  }
}

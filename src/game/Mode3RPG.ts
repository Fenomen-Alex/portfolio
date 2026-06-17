import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { InputController } from './InputController';
import { CAREER_DATA_MATRIX, CareerEra } from '../store/careerData';

interface Tile {
  x: number;
  y: number;
  width: number;
  height: number;
  solid: boolean;
  eraId?: string;
}

const TILE_SIZE = 64;
const PLAYER_SPEED = 3;

export class Mode3RPG {
  private engine: EngineCore;
  private input: InputController;
  private playerGraphics!: Graphics;
  private playerX = 0;
  private playerY = 0;
  private tiles: Tile[] = [];
  private proximityTriggers: { x: number; y: number; w: number; h: number; era: CareerEra }[] = [];
  private activeEra: CareerEra | null = null;
  private promptText!: Text;
  private onTrigger: (era: CareerEra) => void;
  private running = false;

  constructor(engine: EngineCore, input: InputController, onTrigger: (era: CareerEra) => void) {
    this.engine = engine;
    this.input = input;
    this.onTrigger = onTrigger;
  }

  start(): void {
    const stage = this.engine.stageContainer;
    const { width, height } = this.engine.app.screen;

    this.buildMap(width, height);

    this.playerGraphics = new Graphics();
    this.playerGraphics.circle(0, 0, 12);
    this.playerGraphics.fill({ color: 0x3b82f6 });
    this.playerX = TILE_SIZE + TILE_SIZE / 2;
    this.playerY = TILE_SIZE + TILE_SIZE / 2;
    stage.addChild(this.playerGraphics);

    this.promptText = new Text({
      text: '',
      style: new TextStyle({ fill: 0x22d3ee, fontSize: 14 }),
    });
    stage.addChild(this.promptText);

    this.running = true;
    this.engine.app.ticker.add(this.update, this);
  }

  private buildMap(width: number, height: number): void {
    const stage = this.engine.stageContainer;
    const cols = Math.floor(width / TILE_SIZE);
    const rows = Math.floor(height / TILE_SIZE);
    const eras = CAREER_DATA_MATRIX;

    const eraRooms: { col: number; row: number; era: CareerEra }[] = [];
    const centerCol = Math.floor(cols / 2);
    const centerRow = Math.floor(rows / 2);

    eraRooms.push({ col: centerCol, row: centerRow, era: eras[0] });
    const dirs = [
      { dc: 2, dr: 0 }, { dc: -2, dr: 0 }, { dc: 0, dr: 2 }, { dc: 0, dr: -2 },
      { dc: 2, dr: 2 }, { dc: -2, dr: 2 }, { dc: 2, dr: -2 }, { dc: -2, dr: -2 },
    ];

    for (let i = 1; i < eras.length && i - 1 < dirs.length; i++) {
      eraRooms.push({
        col: centerCol + dirs[i - 1].dc,
        row: centerRow + dirs[i - 1].dr,
        era: eras[i],
      });
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const room = eraRooms.find(er => er.col === c && er.row === r);
        const tile: Tile = {
          x: c * TILE_SIZE,
          y: r * TILE_SIZE,
          width: TILE_SIZE,
          height: TILE_SIZE,
          solid: !room,
          eraId: room?.era.id,
        };

        const g = new Graphics();
        if (room) {
          g.rect(0, 0, TILE_SIZE - 2, TILE_SIZE - 2);
          g.fill({ color: 0x1e3a5f });
          const label = new Text({
            text: room.era.employer.slice(0, 8),
            style: new TextStyle({ fill: 0x93c5fd, fontSize: 10 }),
          });
          label.x = c * TILE_SIZE + 4;
          label.y = r * TILE_SIZE + TILE_SIZE / 2 - 6;
          stage.addChild(label);
        } else {
          g.rect(0, 0, TILE_SIZE, TILE_SIZE);
          g.fill({ color: 0x0f172a });
        }
        g.x = c * TILE_SIZE;
        g.y = r * TILE_SIZE;
        stage.addChild(g);
        this.tiles.push(tile);

        if (room) {
          this.proximityTriggers.push({
            x: c * TILE_SIZE,
            y: r * TILE_SIZE,
            w: TILE_SIZE,
            h: TILE_SIZE,
            era: room.era,
          });
        }
      }
    }
  }

  private update = (): void => {
    if (!this.running) return;

    const dt = this.engine.app.ticker.deltaMS / 16;
    let dx = 0;
    let dy = 0;

    if (this.input.isKeyDown('ArrowLeft') || this.input.isKeyDown('KeyA')) dx = -PLAYER_SPEED;
    if (this.input.isKeyDown('ArrowRight') || this.input.isKeyDown('KeyD')) dx = PLAYER_SPEED;
    if (this.input.isKeyDown('ArrowUp') || this.input.isKeyDown('KeyW')) dy = -PLAYER_SPEED;
    if (this.input.isKeyDown('ArrowDown') || this.input.isKeyDown('KeyS')) dy = PLAYER_SPEED;

    const newX = this.playerX + dx * dt;
    const newY = this.playerY + dy * dt;

    let canMoveX = true;
    let canMoveY = true;

    for (const tile of this.tiles) {
      if (!tile.solid) continue;
      if (this.circleRectCollision(newX, this.playerY, 12, tile)) canMoveX = false;
      if (this.circleRectCollision(this.playerX, newY, 12, tile)) canMoveY = false;
    }

    if (canMoveX) this.playerX = newX;
    if (canMoveY) this.playerY = newY;

    this.playerGraphics.x = this.playerX;
    this.playerGraphics.y = this.playerY;

    this.activeEra = null;
    for (const trigger of this.proximityTriggers) {
      const cx = trigger.x + trigger.w / 2;
      const cy = trigger.y + trigger.h / 2;
      const dist = Math.sqrt((this.playerX - cx) ** 2 + (this.playerY - cy) ** 2);
      if (dist < TILE_SIZE * 0.8) {
        this.activeEra = trigger.era;
        break;
      }
    }

    if (this.activeEra) {
      this.promptText.text = `[Press E] View ${this.activeEra.employer} projects`;
      this.promptText.x = this.playerX - 80;
      this.promptText.y = this.playerY - 30;
    } else {
      this.promptText.text = '';
    }

    if (this.activeEra && (this.input.wasKeyPressed('KeyE') || this.input.pointerJustPressed)) {
      this.onTrigger(this.activeEra);
    }

    this.input.endFrame();
  };

  private circleRectCollision(cx: number, cy: number, r: number, tile: Tile): boolean {
    const nearX = Math.max(tile.x, Math.min(cx, tile.x + tile.width));
    const nearY = Math.max(tile.y, Math.min(cy, tile.y + tile.height));
    const dx = cx - nearX;
    const dy = cy - nearY;
    return dx * dx + dy * dy < r * r;
  }

  stop(): void {
    this.running = false;
    this.engine.app.ticker.remove(this.update, this);
    this.engine.stageContainer.removeChildren();
    this.input.destroy();
  }
}

import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { AssetManager } from './AssetManager';
import { STRATEGIC_CAREER_DATA, CareerEra } from '../store/careerData';

interface Room {
  container: Container;
  x: number;
  y: number;
  w: number;
  h: number;
  era: CareerEra;
  activated: boolean;
}

interface ConsoleNode {
  container: Container;
  x: number;
  y: number;
  era: CareerEra;
  used: boolean;
}

const TILE_SIZE = 80;
const PLAYER_SPEED = 2.5;

export class Mode3RPGEngine {
  private engine: EngineCore;
  private assets: AssetManager;
  private player!: Container;
  private playerX = 0;
  private playerY = 0;
  private rooms: Room[] = [];
  private consoles: ConsoleNode[] = [];
  private promptText!: Text;
  private onAccess: (era: CareerEra) => void;
  private running = false;
  private padding = TILE_SIZE;
  private cols = 0;
  private rows = 0;

  constructor(engine: EngineCore, onAccess: (era: CareerEra) => void) {
    this.engine = engine;
    this.assets = AssetManager.getInstance();
    this.onAccess = onAccess;
  }

  start(): void {
    const stage = this.engine.worldStage;
    const { width, height } = this.engine.app.screen;

    this.padding = TILE_SIZE;
    this.cols = Math.max(5, Math.floor((width - this.padding * 2) / TILE_SIZE));
    this.rows = Math.max(5, Math.floor((height - this.padding * 2 - 40) / TILE_SIZE));

    this.buildMap(width, height);

    this.player = this.assets.createPlayerSprite();
    this.playerX = this.padding + this.cols * 0.5 * TILE_SIZE;
    this.playerY = 40 + this.rows * 0.5 * TILE_SIZE;
    this.player.x = this.playerX;
    this.player.y = this.playerY;
    stage.addChild(this.player);

    const hintLabel = new Text({
      text: 'Navigate the office \u2014 approach a console and press E or tap to decrypt.',
      style: new TextStyle({
        fill: 0x64748b,
        fontSize: 10,
        fontFamily: 'monospace',
      }),
    });
    hintLabel.x = 10;
    hintLabel.y = 5;
    stage.addChild(hintLabel);

    this.promptText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0x22d3ee,
        fontSize: 12,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    stage.addChild(this.promptText);

    this.running = true;
    this.engine.app.ticker.add(this.update, this);
  }

  private buildMap(_width: number, _height: number): void {
    const stage = this.engine.worldStage;
    const eras = STRATEGIC_CAREER_DATA;

    const colors = [
      0x1e3a5f, 0x3d1a6e, 0x1a4a3a, 0x4a1a1a, 0x3a3a1a,
    ];

    const positions = [
      { col: 1, row: 1 },
      { col: this.cols - 2, row: 1 },
      { col: Math.floor(this.cols / 2), row: this.rows - 2 },
      { col: 1, row: Math.floor(this.rows / 2) },
      { col: this.cols - 2, row: Math.floor(this.rows / 2) },
    ];

    const occupied = new Set<string>();

    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        const rx = this.padding + c * TILE_SIZE;
        const ry = 40 + r * TILE_SIZE;
        const key = `${c},${r}`;

        const eraIdx = positions.findIndex((p) => p.col === c && p.row === r);
        if (eraIdx >= 0 && eraIdx < eras.length) {
          const era = eras[eraIdx];
          const color = colors[eraIdx % colors.length];
          const room = this.assets.createRoomTile(TILE_SIZE, TILE_SIZE, color, era.companyName.slice(0, 10));
          room.x = rx;
          room.y = ry;
          stage.addChild(room);
          this.rooms.push({ container: room, x: rx, y: ry, w: TILE_SIZE, h: TILE_SIZE, era, activated: false });
          occupied.add(key);

          const cn = new Graphics();
          cn.circle(TILE_SIZE / 2, TILE_SIZE / 2, 10);
          cn.fill({ color: 0x22d3ee, alpha: 0.3 });
          cn.x = rx;
          cn.y = ry;
          stage.addChild(cn);
          this.consoles.push({ container: cn, x: rx + TILE_SIZE / 2, y: ry + TILE_SIZE / 2, era, used: false });
        } else {
          const tile = new Graphics();
          tile.rect(rx, ry, TILE_SIZE, TILE_SIZE);
          tile.fill({ color: 0x0f172a });
          stage.addChild(tile);
        }

        const gridLine = new Graphics();
        gridLine.rect(rx, ry, TILE_SIZE, TILE_SIZE);
        gridLine.stroke({ width: 1, color: 0x1e293b });
        stage.addChild(gridLine);
      }
    }
  }

  private update = (): void => {
    if (!this.running) return;

    this.player.x = this.playerX;
    this.player.y = this.playerY;

    let nearestConsole: ConsoleNode | null = null;
    let nearestDist = Infinity;
    for (const cn of this.consoles) {
      const d = Math.sqrt((this.playerX - cn.x) ** 2 + (this.playerY - cn.y) ** 2);
      if (d < 80 && d < nearestDist) {
        nearestDist = d;
        nearestConsole = cn;
      }
    }

    if (nearestConsole) {
      this.promptText.text = `[Press E or Tap] Decrypt ${nearestConsole.era.companyName} logs`;
      this.promptText.x = this.playerX - 110;
      this.promptText.y = this.playerY - 30;
    } else {
      this.promptText.text = '';
    }
  };

  private circleRectCollide(
    cx: number, cy: number, r: number,
    rx: number, ry: number, rw: number, rh: number,
  ): boolean {
    const nearX = Math.max(rx, Math.min(cx, rx + rw));
    const nearY = Math.max(ry, Math.min(cy, ry + rh));
    const dx = cx - nearX;
    const dy = cy - nearY;
    return dx * dx + dy * dy < r * r;
  }

  moveLeft(): void {
    const nx = this.playerX - PLAYER_SPEED;
    if (!this.isColliding(nx, this.playerY)) this.playerX = nx;
  }

  moveRight(): void {
    const nx = this.playerX + PLAYER_SPEED;
    if (!this.isColliding(nx, this.playerY)) this.playerX = nx;
  }

  moveUp(): void {
    const ny = this.playerY - PLAYER_SPEED;
    if (!this.isColliding(this.playerX, ny)) this.playerY = ny;
  }

  moveDown(): void {
    const ny = this.playerY + PLAYER_SPEED;
    if (!this.isColliding(this.playerX, ny)) this.playerY = ny;
  }

  private isColliding(x: number, y: number): boolean {
    for (const room of this.rooms) {
      if (this.circleRectCollide(x, y, 10, room.x, room.y, room.w, room.h)) {
        return true;
      }
    }
    return false;
  }

  interact(): void {
    for (const cn of this.consoles) {
      const d = Math.sqrt((this.playerX - cn.x) ** 2 + (this.playerY - cn.y) ** 2);
      if (d < 80) {
        this.onAccess(cn.era);
        break;
      }
    }
  }

  stop(): void {
    this.running = false;
    this.engine.app.ticker.remove(this.update, this);
    this.engine.worldStage.removeChildren();
  }
}

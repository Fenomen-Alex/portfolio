import { Container, Graphics, Text } from 'pixi.js';
import { EngineCore } from './EngineCore';
import type { CareerEra, ProjectDetails } from '../store/careerData';
import { STRATEGIC_CAREER_DATA } from '../store/careerData';

type Tile = 0 | 1;

const COLS = 17;
const ROWS = 13;

const MAZE: Tile[][] = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],
  [1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1],
  [1,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1],
  [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

const START_ROW = 1;
const START_COL = 1;

const TERMINALS = [
  { row: 3, col: 5, eraIdx: 0 },
  { row: 2, col: 15, eraIdx: 1 },
  { row: 9, col: 5, eraIdx: 2 },
  { row: 10, col: 7, eraIdx: 3 },
  { row: 11, col: 13, eraIdx: 4 },
];

const ERA_COLORS = [0x00ff88, 0x44aaff, 0xff8844, 0xff44aa, 0xffee44];
const MOVE_MS = 130;

export class Mode3RPGEngine {
  private core: EngineCore;
  private onAccess: (era: CareerEra, project: ProjectDetails) => void;
  private container: Container;

  private tileSize = 48;
  private originX = 0;
  private originY = 0;

  private row = START_ROW;
  private col = START_COL;
  private moving = false;
  private fromRow = 0;
  private fromCol = 0;
  private toRow = 0;
  private toCol = 0;
  private moveElapsed = 0;

  private wallGfx: Graphics;
  private floorGfx: Graphics;
  private terminalCon: Container;
  private playerCon: Container;
  private playerGfx: Graphics;
  private uiCon: Container;

  private prompt: Text;
  private nearIdx = -1;
  private glowCons: Container[] = [];

  private autoPath: [number, number][] = [];
  private autoCallback: (() => void) | null = null;

  private running = false;

  constructor(core: EngineCore, onAccess: (era: CareerEra, project: ProjectDetails) => void) {
    this.core = core;
    this.onAccess = onAccess;

    this.container = new Container();
    core.worldStage.addChild(this.container);

    this.floorGfx = new Graphics();
    this.wallGfx = new Graphics();
    this.terminalCon = new Container();
    this.playerCon = new Container();
    this.playerGfx = new Graphics();
    this.uiCon = new Container();

    this.playerCon.addChild(this.playerGfx);
    this.container.addChild(this.floorGfx);
    this.container.addChild(this.wallGfx);
    this.container.addChild(this.terminalCon);
    this.container.addChild(this.playerCon);
    this.container.addChild(this.uiCon);

    this.prompt = new Text({
      text: '',
      style: { fontFamily: 'monospace', fontSize: 13, fill: 0x44ccff },
    });
    this.prompt.anchor.set(0.5, 0);
    this.uiCon.addChild(this.prompt);

    this.computeLayout();
  }

  private computeLayout() {
    const w = this.core.app.screen.width;
    const h = this.core.app.screen.height;
    const pad = 36;
    const tw = Math.floor((w - pad * 2) / COLS);
    const th = Math.floor((h - pad * 2) / ROWS);
    this.tileSize = Math.max(24, Math.min(tw, th, 56));
    this.originX = Math.floor((w - this.tileSize * COLS) / 2);
    this.originY = Math.floor((h - this.tileSize * ROWS) / 2);
  }

  private handleResize = (): void => {
    this.computeLayout();
    this.renderMaze();
    this.createTerminals();
    this.renderPlayer();
    this.placePlayer(this.row, this.col);
    this.checkProximity();
  };

  start() {
    if (this.running) return;
    this.running = true;

    this.renderMaze();
    this.createTerminals();
    this.renderPlayer();
    this.placePlayer(this.row, this.col);
    this.checkProximity();

    this.core.app.ticker.add(this.tick, this);
    window.addEventListener('resize', this.handleResize);
  }

  stop() {
    this.running = false;
    window.removeEventListener('resize', this.handleResize);
    this.core.app.ticker.remove(this.tick, this);
    this.core.worldStage.removeChild(this.container);
    this.container.destroy({ children: true });
  }

  moveLeft()  { this.tryMove(0, -1); }
  moveRight() { this.tryMove(0, 1); }
  moveUp()    { this.tryMove(-1, 0); }
  moveDown()  { this.tryMove(1, 0); }

  interact() {
    if (this.nearIdx < 0) return;
    const t = TERMINALS[this.nearIdx];
    const era = STRATEGIC_CAREER_DATA[t.eraIdx];
    this.onAccess(era, era.projects[0]);
  }

  private tryMove(dr: number, dc: number) {
    if (!this.running || this.moving) return;
    const nr = this.row + dr;
    const nc = this.col + dc;
    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return;
    if (MAZE[nr][nc] === 1) return;

    this.moving = true;
    this.moveElapsed = 0;
    this.fromRow = this.row;
    this.fromCol = this.col;
    this.toRow = nr;
    this.toCol = nc;
  }

  private tick = () => {
    if (!this.running) return;

    const dt = Math.min(this.core.app.ticker.deltaMS, 50);

    if (this.moving) {
      this.moveElapsed += dt;
      const p = Math.min(this.moveElapsed / MOVE_MS, 1);
      const r = this.fromRow + (this.toRow - this.fromRow) * p;
      const c = this.fromCol + (this.toCol - this.fromCol) * p;
      this.placePlayer(r, c);
      if (p >= 1) {
        this.row = this.toRow;
        this.col = this.toCol;
        this.moving = false;
        this.checkProximity();
      }
    }

    if (!this.moving && this.autoPath.length > 0) {
      const next = this.autoPath.shift()!;
      const dr = next[0] - this.row;
      const dc = next[1] - this.col;
      this.tryMove(dr, dc);
      if (this.autoPath.length === 0 && this.autoCallback) {
        const cb = this.autoCallback;
        this.autoCallback = null;
        cb();
      }
    }

    const phase = Date.now() / 800;
    for (let i = 0; i < this.glowCons.length; i++) {
      this.glowCons[i].alpha = 0.12 + Math.sin(phase + i * 1.7) * 0.08;
    }

    this.prompt.x = this.playerCon.x;
    this.prompt.y = this.playerCon.y + this.tileSize * 0.45;
  };

  private findPath(fromRow: number, fromCol: number, toRow: number, toCol: number): [number, number][] | null {
    if (fromRow === toRow && fromCol === toCol) return [];
    if (MAZE[toRow][toCol] === 1) return null;

    const visited = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    const parent: ([number, number] | null)[][] = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    const queue: [number, number][] = [[fromRow, fromCol]];
    visited[fromRow][fromCol] = true;
    const dirs: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      if (r === toRow && c === toCol) {
        const path: [number, number][] = [];
        let cur: [number, number] | null = [toRow, toCol];
        while (cur) {
          path.unshift(cur);
          const [pr, pc] = cur;
          if (pr === fromRow && pc === fromCol) break;
          cur = parent[pr][pc];
        }
        return path;
      }
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !visited[nr][nc] && MAZE[nr][nc] === 0) {
          visited[nr][nc] = true;
          parent[nr][nc] = [r, c];
          queue.push([nr, nc]);
        }
      }
    }
    return null;
  }

  private autoNavigate(path: [number, number][], onArrival: () => void): void {
    this.autoPath = path;
    this.autoCallback = onArrival;
  }

  private renderMaze() {
    const T = this.tileSize;
    const OX = this.originX;
    const OY = this.originY;

    this.floorGfx.clear();
    this.wallGfx.clear();

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = OX + c * T;
        const y = OY + r * T;

        if (MAZE[r][c] === 1) {
          this.wallGfx.rect(x, y, T, T);
          this.wallGfx.fill({ color: 0x14142e });
          this.wallGfx.rect(x + 1.5, y + 1.5, T - 3, T - 3);
          this.wallGfx.stroke({ color: 0x1f1f42, width: 0.5 });
        } else {
          this.floorGfx.rect(x, y, T, T);
          this.floorGfx.fill({ color: 0x0a0a1a });

          if (MAZE[r][c] === 0) {
            this.floorGfx.rect(x, y, T, T);
            this.floorGfx.stroke({ color: 0x12122a, width: 0.5 });
          }
        }
      }
    }
  }

  private renderPlayer() {
    const s = this.tileSize * 0.28;
    this.playerGfx.clear();
    this.playerGfx.roundRect(-s, -s, s * 2, s * 2, 3);
    this.playerGfx.fill({ color: 0x44ccff });
    this.playerGfx.roundRect(-s * 0.55, -s * 0.45, s * 1.1, s * 0.35, 1.5);
    this.playerGfx.fill({ color: 0x88ddff, alpha: 0.7 });
  }

  private createTerminals() {
    this.glowCons = [];
    this.terminalCon.removeChildren();

    TERMINALS.forEach((term, i) => {
      const tcon = new Container();
      const [px, py] = this.tileCenter(term.row, term.col);
      tcon.x = px;
      tcon.y = py;

      const color = ERA_COLORS[term.eraIdx];

      const hitArea = new Graphics();
      hitArea.circle(0, 0, this.tileSize * 0.38);
      hitArea.fill({ color: 0xffffff, alpha: 0.01 });
      tcon.addChild(hitArea);

      const ring = new Graphics();
      ring.circle(0, 0, this.tileSize * 0.22);
      ring.stroke({ color, width: 1.5, alpha: 0.5 });
      tcon.addChild(ring);

      const glowCon = new Container();
      const glow = new Graphics();
      glow.circle(0, 0, this.tileSize * 0.38);
      glow.fill({ color, alpha: 1 });
      glowCon.addChild(glow);
      glowCon.alpha = 0.15;
      tcon.addChild(glowCon);
      this.glowCons.push(glowCon);

      const dot = new Graphics();
      dot.circle(0, 0, 3);
      dot.fill({ color });
      tcon.addChild(dot);

      const era = STRATEGIC_CAREER_DATA[term.eraIdx];
      const label = new Text({
        text: era.companyName.charAt(0),
        style: { fontFamily: 'monospace', fontSize: this.tileSize * 0.2, fill: 0xffffff },
      });
      label.alpha = 0.6;
      label.anchor.set(0.5);
      label.y = this.tileSize * 0.4;
      tcon.addChild(label);

      tcon.eventMode = 'static';
      tcon.cursor = 'pointer';
      tcon.on('pointerdown', () => {
        if (this.row === term.row && this.col === term.col) {
          this.interactByIndex(i);
          return;
        }
        const path = this.findPath(this.row, this.col, term.row, term.col);
        if (path) {
          this.autoNavigate(path, () => this.interactByIndex(i));
        }
      });

      this.terminalCon.addChild(tcon);
    });
  }

  private interactByIndex(idx: number): void {
    const t = TERMINALS[idx];
    const era = STRATEGIC_CAREER_DATA[t.eraIdx];
    this.onAccess(era, era.projects[0]);
  }

  private checkProximity() {
    let found = -1;
    for (let i = 0; i < TERMINALS.length; i++) {
      const dr = Math.abs(this.row - TERMINALS[i].row);
      const dc = Math.abs(this.col - TERMINALS[i].col);
      if (dr <= 1 && dc <= 1) {
        found = i;
        break;
      }
    }

    if (found !== this.nearIdx) {
      this.nearIdx = found;
      this.prompt.text = found >= 0
        ? `[E] ${STRATEGIC_CAREER_DATA[TERMINALS[found].eraIdx].companyName}`
        : '';
    }
  }

  private placePlayer(row: number, col: number) {
    const [px, py] = this.tileCenter(row, col);
    this.playerCon.x = px;
    this.playerCon.y = py;
  }

  private tileCenter(row: number, col: number): [number, number] {
    return [
      this.originX + col * this.tileSize + this.tileSize / 2,
      this.originY + row * this.tileSize + this.tileSize / 2,
    ];
  }
}

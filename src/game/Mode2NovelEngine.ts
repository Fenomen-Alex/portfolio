import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { AssetManager } from './AssetManager';
import { STRATEGIC_CAREER_DATA, CareerEra, ProjectDetails } from '../store/careerData';

enum SceneState {
  GREETING,
  PROJECT_SELECT,
  ANSWERING,
}

export class Mode2NovelEngine {
  private engine: EngineCore;
  private assets: AssetManager;
  private avatar!: Container;
  private speechBubble!: Container | null;
  private projectButtons: Container[] = [];
  private navButtons: Container[] = [];
  private stateText!: Text;
  private eraTitle!: Text;
  private state: SceneState = SceneState.GREETING;
  private currentEraIndex = 0;
  private onDisplay: (project: ProjectDetails, era: CareerEra) => void;
  private running = false;
  private eraNameText!: Text;
  private questionText!: Text;
  private deskLayer!: Container;

  constructor(engine: EngineCore, onDisplay: (project: ProjectDetails, era: CareerEra) => void) {
    this.engine = engine;
    this.assets = AssetManager.getInstance();
    this.onDisplay = onDisplay;
    this.speechBubble = null;
  }

  start(): void {
    const stage = this.engine.worldStage;
    const { width, height } = this.engine.app.screen;

    const officeScene = this.assets.createOfficeScene(width, height);
    stage.addChild(officeScene);

    this.deskLayer = this.buildDeskScene(width, height);
    stage.addChild(this.deskLayer);

    this.avatar = this.assets.createDeveloperAvatar(80);
    this.avatar.x = width * 0.5;
    this.avatar.y = height * 0.62;
    this.avatar.scale.set(1, 0.55);
    stage.addChild(this.avatar);

    const mask = new Graphics();
    mask.rect(0, 0, width, height * 0.72);
    mask.fill({ color: 0xffffff });
    this.avatar.mask = mask;
    stage.addChild(mask);

    const textBg = new Graphics();
    textBg.roundRect(width * 0.04, height * 0.02, width * 0.92, height * 0.13, 8);
    textBg.fill({ color: 0x0f172a, alpha: 0.88 });
    textBg.stroke({ width: 1, color: 0x22d3ee, alpha: 0.15 });
    stage.addChild(textBg);

    this.eraNameText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0x22d3ee,
        fontSize: 14,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    this.eraNameText.x = width * 0.06;
    this.eraNameText.y = height * 0.035;
    stage.addChild(this.eraNameText);

    this.questionText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0xe2e8f0,
        fontSize: 11,
        fontFamily: 'monospace',
        fontStyle: 'italic',
        wordWrap: true,
        wordWrapWidth: width * 0.88,
      }),
    });
    this.questionText.x = width * 0.06;
    this.questionText.y = height * 0.07;
    stage.addChild(this.questionText);

    const particles = this.assets.createAmbientParticles(width, height, this.engine.app.ticker);
    stage.addChild(particles);

    this.assets.createAvatarIdleAnimation(this.avatar, this.engine.app.ticker);

    this.running = true;
    this.showEra(0);
  }

  private buildDeskScene(width: number, height: number): Container {
    const c = new Container();

    const deskW = width * 0.55;
    const deskH = height * 0.08;
    const deskX = (width - deskW) / 2;
    const deskY = height * 0.6;

    const deskTop = new Graphics();
    deskTop.roundRect(deskX, deskY, deskW, deskH, 4);
    drawGradientRect(deskTop, deskX, deskY, deskW, deskH, 0x5c4033, 0x3e2723);
    deskTop.stroke({ width: 1, color: 0x6b4c3b, alpha: 0.5 });
    c.addChild(deskTop);

    const deskFront = new Graphics();
    deskFront.rect(deskX, deskY + deskH, deskW, height * 0.05);
    deskFront.fill({ color: 0x3e2723 });
    c.addChild(deskFront);

    const laptopW = 90;
    const laptopH = 60;
    const laptopX = width * 0.5 - laptopW / 2;
    const laptopY = deskY - laptopH + 10;

    const laptopBody = new Graphics();
    laptopBody.roundRect(laptopX, laptopY + laptopH * 0.5, laptopW, laptopH * 0.5, 3);
    laptopBody.fill({ color: 0x334155 });
    c.addChild(laptopBody);

    const keyboardArea = new Graphics();
    keyboardArea.rect(laptopX + 6, laptopY + laptopH * 0.5 + 4, laptopW - 12, laptopH * 0.4);
    keyboardArea.fill({ color: 0x475569, alpha: 0.5 });
    c.addChild(keyboardArea);

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 8; col++) {
        const key = new Graphics();
        key.rect(laptopX + 8 + col * 9.5, laptopY + laptopH * 0.5 + 6 + row * 7, 7, 5);
        key.fill({ color: 0x64748b, alpha: 0.6 });
        c.addChild(key);
      }
    }

    const screen = new Graphics();
    screen.roundRect(laptopX + 2, laptopY - 2, laptopW - 4, laptopH * 0.55, 3);
    screen.fill({ color: 0x0f172a });
    screen.stroke({ width: 1, color: 0x475569 });
    c.addChild(screen);

    const codeLines = new Graphics();
    for (let i = 0; i < 4; i++) {
      codeLines.rect(laptopX + 8, laptopY + 4 + i * 8, 25 + Math.random() * 40, 2.5);
      codeLines.fill({ color: [0x22d3ee, 0x10b981, 0xf59e0b, 0x3b82f6][i], alpha: 0.4 });
    }
    c.addChild(codeLines);

    const plant = new Graphics();
    const potX = laptopX + laptopW + 18;
    const potY = deskY - 22;
    plant.moveTo(potX - 10, potY + 22);
    plant.lineTo(potX + 10, potY + 22);
    plant.lineTo(potX + 7, potY);
    plant.lineTo(potX - 7, potY);
    plant.closePath();
    plant.fill({ color: 0x92400e });
    c.addChild(plant);

    for (let i = 0; i < 5; i++) {
      const leaf = new Graphics();
      leaf.ellipse(potX + Math.cos(i * 1.3) * 8, potY - 5 - Math.random() * 8, 5, 10 + Math.random() * 5);
      leaf.rotation = Math.cos(i * 1.3) * 0.5;
      leaf.fill({ color: 0x166534, alpha: 0.8 });
      c.addChild(leaf);
    }

    const coffeeW = 16;
    const coffeeH = 18;
    const coffeeX = laptopX - 24;
    const coffeeY = deskY - coffeeH + 6;

    const mug = new Graphics();
    mug.roundRect(coffeeX, coffeeY, coffeeW, coffeeH, 3);
    mug.fill({ color: 0x64748b });
    c.addChild(mug);

    const handle = new Graphics();
    handle.arc(coffeeX + coffeeW + 2, coffeeY + coffeeH * 0.4, 5, -0.5, 0.5);
    handle.stroke({ width: 2, color: 0x64748b });
    c.addChild(handle);

    const steam = new Graphics();
    for (let i = 0; i < 3; i++) {
      steam.ellipse(coffeeX + 4 + i * 5, coffeeY - 4 - Math.random() * 4, 2, 4 + Math.random() * 3);
      steam.fill({ color: 0xffffff, alpha: 0.1 });
    }
    c.addChild(steam);

    return c;
  }

  private showEra(index: number): void {
    this.clearSpeechBubble();
    this.clearButtons();

    if (index < 0 || index >= STRATEGIC_CAREER_DATA.length) return;
    this.currentEraIndex = index;
    const era = STRATEGIC_CAREER_DATA[index];

    this.eraNameText.text = `\u25b6 ${era.companyName}  (${era.timeframe})`;
    this.questionText.text = `Interviewer: "Tell me about your work at ${era.companyName} as a ${era.roleTitle}."`;
    this.state = SceneState.PROJECT_SELECT;

    this.buildProjectButtons(era);
    this.buildNavButtons();
  }

  private buildProjectButtons(era: CareerEra): void {
    const stage = this.engine.worldStage;
    const { width, height } = this.engine.app.screen;
    const panelW = width * 0.48;
    const panelX = (width - panelW) / 2;
    const startY = height * 0.2;
    const itemH = 32;

    const panel = new Graphics();
    panel.roundRect(panelX - 8, startY - 8, panelW + 16, era.projects.length * itemH + 28, 8);
    panel.fill({ color: 0x0f172a, alpha: 0.85 });
    panel.stroke({ width: 1, color: 0x22d3ee, alpha: 0.1 });
    stage.addChild(panel);
    this.projectButtons.push(panel);

    const title = new Text({
      text: `Select a project (${era.projects.length}):`,
      style: new TextStyle({
        fill: 0x94a3b8,
        fontSize: 10,
        fontFamily: 'monospace',
      }),
    });
    title.x = panelX;
    title.y = startY;
    stage.addChild(title);
    this.projectButtons.push(title);

    for (let i = 0; i < era.projects.length; i++) {
      const project = era.projects[i];
      const btnY = startY + 20 + i * itemH;

      const btnBg = new Graphics();
      btnBg.roundRect(0, 0, panelW, itemH - 4, 5);
      btnBg.fill({ color: 0x1e293b, alpha: 0.8 });
      btnBg.stroke({ width: 1, color: 0x334155 });

      const label = new Text({
        text: `${i + 1}. ${project.title}`,
        style: new TextStyle({
          fill: 0x93c5fd,
          fontSize: 10,
          fontFamily: 'monospace',
          fontWeight: 'bold',
        }),
      });
      label.x = 10;
      label.y = 9;

      const techBadge = new Text({
        text: project.techStack[0] || '',
        style: new TextStyle({
          fill: 0x22d3ee,
          fontSize: 8,
          fontFamily: 'monospace',
        }),
      });
      techBadge.x = panelW - techBadge.width - 10;
      techBadge.y = 10;

      const btn = new Container();
      btn.addChild(btnBg);
      btn.addChild(label);
      btn.addChild(techBadge);
      btn.x = panelX;
      btn.y = btnY;
      btn.eventMode = 'static';
      btn.cursor = 'pointer';

      const eraRef = era;
      const projectRef = project;
      btn.on('pointerdown', () => this.selectProject(eraRef, projectRef));
      btn.on('pointerover', () => { btnBg.fill({ color: 0x334155, alpha: 0.9 }); });
      btn.on('pointerout', () => { btnBg.fill({ color: 0x1e293b, alpha: 0.8 }); });

      stage.addChild(btn);
      this.projectButtons.push(btn);
    }
  }

  private buildNavButtons(): void {
    const stage = this.engine.worldStage;
    const { width, height } = this.engine.app.screen;
    const btnW = 140;
    const btnH = 28;
    const btnY = height - 36;

    if (this.currentEraIndex > 0) {
      const prevBtn = this.makeButton(
        '\u25c0  Previous',
        btnW, btnH,
        width * 0.04, btnY,
        () => this.showEra(this.currentEraIndex - 1),
      );
      stage.addChild(prevBtn);
      this.navButtons.push(prevBtn);
    }

    if (this.currentEraIndex < STRATEGIC_CAREER_DATA.length - 1) {
      const nextBtn = this.makeButton(
        'Next  \u25b6',
        btnW, btnH,
        width * 0.04 + btnW + 8, btnY,
        () => this.showEra(this.currentEraIndex + 1),
      );
      stage.addChild(nextBtn);
      this.navButtons.push(nextBtn);
    }
  }

  private makeButton(text: string, w: number, h: number, x: number, y: number, onClick: () => void): Container {
    const bg = new Graphics();
    bg.roundRect(0, 0, w, h, 5);
    bg.fill({ color: 0x1e293b, alpha: 0.85 });
    bg.stroke({ width: 1, color: 0x64748b });

    const label = new Text({
      text,
      style: new TextStyle({
        fill: 0x94a3b8,
        fontSize: 10,
        fontFamily: 'monospace',
      }),
    });
    label.x = 12;
    label.y = 7;

    const c = new Container();
    c.addChild(bg);
    c.addChild(label);
    c.x = x;
    c.y = y;
    c.eventMode = 'static';
    c.cursor = 'pointer';
    c.on('pointerdown', onClick);
    return c;
  }

  private selectProject(era: CareerEra, project: ProjectDetails): void {
    this.clearSpeechBubble();
    this.clearButtons();

    this.questionText.text = `\u25b6 ${project.title}`;

    const answerText = `${project.role} | ${project.duration}\n\n${era.summary || project.achievements.slice(0, 2).join('\n')}`;

    const { width, height } = this.engine.app.screen;
    this.speechBubble = this.assets.createSpeechBubble(answerText, width * 0.5);
    this.speechBubble.x = width * 0.08;
    this.speechBubble.y = height * 0.20;
    this.engine.worldStage.addChild(this.speechBubble);

    const closeBtn = this.makeButton('Back to Projects', 140, 28, width * 0.08, height * 0.86, () => {
      this.clearSpeechBubble();
      this.showEra(this.currentEraIndex);
    });
    this.engine.worldStage.addChild(closeBtn);
    this.projectButtons.push(closeBtn);

    this.assets.createCollectEffect(this.speechBubble.x + this.speechBubble.width / 2, this.speechBubble.y + this.speechBubble.height / 2, 0x22d3ee, this.engine.app.ticker);

    this.onDisplay(project, era);
    this.state = SceneState.ANSWERING;
  }

  private clearSpeechBubble(): void {
    if (this.speechBubble) {
      this.engine.worldStage.removeChild(this.speechBubble);
      this.speechBubble.destroy({ children: true });
      this.speechBubble = null;
    }
  }

  private clearButtons(): void {
    for (const btn of this.projectButtons) {
      this.engine.worldStage.removeChild(btn);
      btn.destroy({ children: true });
    }
    this.projectButtons = [];
    for (const btn of this.navButtons) {
      this.engine.worldStage.removeChild(btn);
      btn.destroy({ children: true });
    }
    this.navButtons = [];
  }

  stop(): void {
    this.running = false;
    this.speechBubble = null;
    this.projectButtons = [];
    this.navButtons = [];
    this.engine.worldStage.removeChildren();
  }
}

function drawGradientRect(g: Graphics, x: number, y: number, w: number, h: number, c1: number, c2: number, alpha: number = 1): void {
  g.rect(x, y, w, h);
  g.fill({ color: c1, alpha });
}

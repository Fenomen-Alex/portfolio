import { Container, Graphics, Text, TextStyle, Sprite } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { AssetManager } from './AssetManager';
import type { CareerEra, ProjectDetails } from '../store/careerData';
import { STRATEGIC_CAREER_DATA } from '../store/careerData';

export class Mode2NovelEngine {
  private engine: EngineCore;
  private assets: AssetManager;
  private speechBubble!: Container | null;
  private uiElements: Container[] = [];
  private currentEraIndex = 0;
  private onDisplay: (project: ProjectDetails, era: CareerEra) => void;
  private running = false;
  private companyText!: Text;
  private questionText!: Text;
  private sceneCon!: Container;
  private overlayCon!: Container;
  private viewState: 'list' | 'detail' = 'list';
  private detailEra: CareerEra | null = null;
  private detailProject: ProjectDetails | null = null;

  constructor(engine: EngineCore, onDisplay: (project: ProjectDetails, era: CareerEra) => void) {
    this.engine = engine;
    this.assets = AssetManager.getInstance();
    this.onDisplay = onDisplay;
    this.speechBubble = null;
    this.sceneCon = new Container();
    this.overlayCon = new Container();
  }

  start(): void {
    const stage = this.engine.worldStage;
    stage.addChild(this.sceneCon);
    stage.addChild(this.overlayCon);

    this.buildScene();
    this.running = true;
    this.showEra(0);

    window.addEventListener('resize', this.handleResize);
  }

  private buildScene(): void {
    this.sceneCon.removeChildren();
    const stage = this.sceneCon;
    const { width, height } = this.engine.app.screen;

    const bgSprite = new Sprite(EngineCore.getTexture('/images/developer_office.jpg'));
    bgSprite.width = width;
    bgSprite.height = height;
    stage.addChild(bgSprite);

    const vignette = new Graphics();
    vignette.rect(0, 0, width, height);
    vignette.fill({ color: 0x0a0a1a, alpha: 0.2 });
    stage.addChild(vignette);

    this.companyText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0x22d3ee,
        fontSize: Math.max(10, Math.min(14, height * 0.018)),
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    this.companyText.x = width * 0.03;
    this.companyText.y = height * 0.02;
    stage.addChild(this.companyText);

    this.questionText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0x94a3b8,
        fontSize: Math.max(8, Math.min(12, height * 0.015)),
        fontFamily: 'monospace',
        wordWrap: true,
        wordWrapWidth: width * 0.55,
      }),
    });
    this.questionText.x = width * 0.03;
    this.questionText.y = height * 0.065;
    stage.addChild(this.questionText);

    const particles = this.assets.createAmbientParticles(width, height, this.engine.app.ticker);
    stage.addChild(particles);
  }

  private handleResize = (): void => {
    if (!this.running) return;
    const idx = this.currentEraIndex;
    const state = this.viewState;
    const dEra = this.detailEra;
    const dProj = this.detailProject;

    this.clearUI();
    this.clearSpeechBubble();
    this.sceneCon.removeChildren();
    this.overlayCon.removeChildren();
    this.buildScene();

    if (state === 'detail' && dEra && dProj) {
      this.selectProject(dEra, dProj);
    } else {
      this.showEra(idx);
    }
  };

  private showEra(index: number): void {
    this.clearSpeechBubble();
    this.clearUI();

    this.viewState = 'list';
    this.detailEra = null;
    this.detailProject = null;

    if (index < 0 || index >= STRATEGIC_CAREER_DATA.length) return;
    this.currentEraIndex = index;
    const era = STRATEGIC_CAREER_DATA[index];

    this.companyText.text = `\u25b6 ${era.companyName} (${era.timeframe})`;
    this.questionText.text = `Interviewer: "You were a ${era.roleTitle} at ${era.companyName}. Tell me about your work."`;

    this.buildProjectList(era);
    this.buildNavButtons();
  }

  private buildProjectList(era: CareerEra): void {
    const { width, height } = this.engine.app.screen;

    const panelX = width * 0.03;
    const panelY = height * 0.14;
    const btnWidth = Math.min(280, width * 0.38);
    const padding = 4;

    const buttons: Array<{ btn: Container; h: number }> = [];
    let contentH = 14;

    for (let i = 0; i < era.projects.length; i++) {
      const project = era.projects[i];

      const label = new Text({
        text: `${i + 1}. ${project.title}`,
        style: new TextStyle({
          fill: 0x93c5fd,
          fontSize: 9,
          fontFamily: 'monospace',
          fontWeight: 'bold',
          wordWrap: true,
          wordWrapWidth: btnWidth - 12,
        }),
      });

      const btnH = Math.max(22, label.height + 10);

      const btnBg = new Graphics();
      btnBg.roundRect(0, 0, btnWidth, btnH, 4);
      btnBg.fill({ color: 0x1e293b, alpha: 0.8 });
      btnBg.stroke({ width: 1, color: 0x334155 });

      label.x = 6;
      label.y = (btnH - label.height) / 2;

      const btn = new Container();
      btn.addChild(btnBg);
      btn.addChild(label);
      btn.eventMode = 'static';
      btn.cursor = 'pointer';

      const eraRef = era;
      const projectRef = project;
      btn.on('pointerdown', () => this.selectProject(eraRef, projectRef));
      btn.on('pointerover', () => {
        btnBg.clear();
        btnBg.roundRect(0, 0, btnWidth, btnH, 4);
        btnBg.fill({ color: 0x334155, alpha: 0.9 });
        btnBg.stroke({ width: 1, color: 0x64748b });
      });
      btn.on('pointerout', () => {
        btnBg.clear();
        btnBg.roundRect(0, 0, btnWidth, btnH, 4);
        btnBg.fill({ color: 0x1e293b, alpha: 0.8 });
        btnBg.stroke({ width: 1, color: 0x334155 });
      });

      buttons.push({ btn, h: btnH });
      contentH += btnH + (i > 0 ? 6 : 4);
    }

    const maxPanelH = height - panelY - 20;
    const panelH = Math.min(contentH + padding * 2, maxPanelH);

    const headerBg = new Graphics();
    headerBg.roundRect(panelX - padding, panelY - padding, btnWidth + padding * 2, panelH, 6);
    headerBg.fill({ color: 0x0f172a, alpha: 0.85 });
    headerBg.stroke({ width: 1, color: 0x22d3ee, alpha: 0.1 });
    this.overlayCon.addChild(headerBg);
    this.uiElements.push(headerBg);

    const title = new Text({
      text: `Select project (${era.projects.length}):`,
      style: new TextStyle({
        fill: 0x94a3b8,
        fontSize: 9,
        fontFamily: 'monospace',
      }),
    });
    title.x = panelX;
    title.y = panelY;
    this.overlayCon.addChild(title);
    this.uiElements.push(title);

    let yOffset = panelY + 14;
    for (const { btn, h } of buttons) {
      btn.x = panelX;
      btn.y = yOffset;
      this.overlayCon.addChild(btn);
      this.uiElements.push(btn);
      yOffset += h + 6;
    }
  }

  private buildNavButtons(): void {
    const { width, height } = this.engine.app.screen;

    if (this.currentEraIndex > 0) {
      const prevBtn = this.makeButton('\u25c0 Prev', 90, 24, width * 0.03, height * 0.95, () => this.showEra(this.currentEraIndex - 1));
      this.overlayCon.addChild(prevBtn);
      this.uiElements.push(prevBtn);
    }

    if (this.currentEraIndex < STRATEGIC_CAREER_DATA.length - 1) {
      const nextBtn = this.makeButton('Next \u25b6', 90, 24, width * 0.03 + 96, height * 0.95, () => this.showEra(this.currentEraIndex + 1));
      this.overlayCon.addChild(nextBtn);
      this.uiElements.push(nextBtn);
    }
  }

  private makeButton(text: string, w: number, h: number, x: number, y: number, onClick: () => void): Container {
    const bg = new Graphics();
    bg.roundRect(0, 0, w, h, 4);
    bg.fill({ color: 0x1e293b, alpha: 0.85 });
    bg.stroke({ width: 1, color: 0x64748b });

    const label = new Text({
      text,
      style: new TextStyle({
        fill: 0x94a3b8,
        fontSize: 9,
        fontFamily: 'monospace',
      }),
    });
    label.x = 8;
    label.y = 5;

    const c = new Container();
    c.addChild(bg);
    c.addChild(label);
    c.x = x;
    c.y = y;
    c.eventMode = 'static';
    c.cursor = 'pointer';
    c.on('pointerdown', (e: { stopPropagation: () => void }) => { e.stopPropagation(); onClick(); });
    return c;
  }

  private selectProject(era: CareerEra, project: ProjectDetails): void {
    this.clearSpeechBubble();
    this.clearUI();

    this.viewState = 'detail';
    this.detailEra = era;
    this.detailProject = project;

    this.companyText.text = `\u25b6 ${project.title}`;
    this.questionText.text = `"Tell me more about ${project.title}..."`;

    const lines = [
      `${project.role} | ${project.duration}`,
      '',
      era.summary,
      '',
      'Key achievements:',
      ...project.achievements.map((a, i) => `${i + 1}. ${a}`),
      '',
      `Tech: ${project.techStack.join(', ')}`,
    ];
    const answerText = lines.join('\n');

    const { width, height } = this.engine.app.screen;
    this.speechBubble = this.assets.createSpeechBubble(answerText, width * 0.4);
    this.speechBubble.x = width * 0.03;
    this.speechBubble.y = height * 0.18;
    this.overlayCon.addChild(this.speechBubble);

    const backBtn = this.makeButton('Back to Projects', 140, 24, width * 0.03, height * 0.90, () => {
      this.clearSpeechBubble();
      this.viewState = 'list';
      this.detailEra = null;
      this.detailProject = null;
      this.showEra(this.currentEraIndex);
    });
    this.overlayCon.addChild(backBtn);
    this.uiElements.push(backBtn);

    this.onDisplay(project, era);
  }

  private clearSpeechBubble(): void {
    if (this.speechBubble) {
      this.overlayCon.removeChild(this.speechBubble);
      this.speechBubble.destroy({ children: true });
      this.speechBubble = null;
    }
  }

  private clearUI(): void {
    for (const el of this.uiElements) {
      this.overlayCon.removeChild(el);
      el.destroy({ children: true });
    }
    this.uiElements = [];
  }

  stop(): void {
    this.running = false;
    this.speechBubble = null;
    this.uiElements = [];
    window.removeEventListener('resize', this.handleResize);
    this.engine.worldStage.removeChildren();
  }
}

import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { AssetManager } from './AssetManager';
import { STRATEGIC_CAREER_DATA, CareerEra, ProjectDetails } from '../store/careerData';

export interface DialogueOption {
  label: string;
  eraId: string;
  projectId: string;
}

export class Mode2NovelEngine {
  private engine: EngineCore;
  private assets: AssetManager;
  private terminalBg!: Container;
  private promptText!: Text;
  private dialogueText!: Text;
  private options: DialogueOption[] = [];
  private currentEra!: CareerEra;
  private currentProject!: ProjectDetails;
  private optionCallbacks: Array<() => void> = [];
  private onDisplay: (project: ProjectDetails, era: CareerEra) => void;
  private running = false;
  private eraIndex = 0;
  private projectIndex = 0;

  constructor(engine: EngineCore, onDisplay: (project: ProjectDetails, era: CareerEra) => void) {
    this.engine = engine;
    this.assets = AssetManager.getInstance();
    this.onDisplay = onDisplay;
  }

  start(): void {
    const stage = this.engine.worldStage;
    const { width, height } = this.engine.app.screen;

    this.terminalBg = this.assets.createTerminalScreen(width, height);
    stage.addChild(this.terminalBg);

    const border = new Graphics();
    border.rect(0, 0, width, height);
    border.stroke({ width: 3, color: 0x22d3ee });
    stage.addChild(border);

    const headerText = new Text({
      text: '=== INTERVIEW SIMULATION v2.4 ===',
      style: new TextStyle({
        fill: 0x22d3ee,
        fontSize: 14,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    headerText.x = 20;
    headerText.y = 10;
    stage.addChild(headerText);

    this.promptText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0x22d3ee,
        fontSize: 13,
        fontFamily: 'monospace',
      }),
    });
    this.promptText.x = 20;
    this.promptText.y = 40;
    stage.addChild(this.promptText);

    this.dialogueText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 13,
        fontFamily: 'monospace',
        wordWrap: true,
        wordWrapWidth: width - 60,
        lineHeight: 20,
      }),
    });
    this.dialogueText.x = 20;
    this.dialogueText.y = 70;
    stage.addChild(this.dialogueText);

    this.running = true;
    this.showEra(0);
  }

  private showEra(index: number): void {
    if (index >= STRATEGIC_CAREER_DATA.length) {
      this.promptText.text = '> Interview complete. Thank you.';
      this.dialogueText.text = 'Your career trajectory is impressive. We will be in touch.\n\n-- END OF TRANSMISSION --';
      return;
    }

    this.eraIndex = index;
    this.projectIndex = 0;
    this.currentEra = STRATEGIC_CAREER_DATA[index];
    this.promptText.text = `> Analyzing: ${this.currentEra.companyName} (${this.currentEra.timeframe})`;
    this.dialogueText.text = `Welcome to the ${this.currentEra.companyName} terminal.\n${this.currentEra.roleTitle}\n\nSelect a project to decrypt its logs:`;
    this.buildOptions();
  }

  private buildOptions(): void {
    this.options = [];
    this.optionCallbacks = [];
    this.clearOptionGraphics();

    const era = STRATEGIC_CAREER_DATA[this.eraIndex];
    const startY = 220;

    for (let i = 0; i < era.projects.length; i++) {
      const project = era.projects[i];
      this.options.push({
        label: `[${i + 1}] ${project.title}`,
        eraId: era.id,
        projectId: project.id,
      });

      const text = new Text({
        text: `  [${i + 1}] ${project.title}`,
        style: new TextStyle({
          fill: 0x93c5fd,
          fontSize: 12,
          fontFamily: 'monospace',
        }),
      });
      text.x = 30;
      text.y = startY + i * 28;
      text.eventMode = 'static';
      text.cursor = 'pointer';

      const idx = i;
      text.on('pointerdown', () => this.selectOption(era, era.projects[idx]));

      this.engine.worldStage.addChild(text);
      this.optionCallbacks.push(() => this.selectOption(era, era.projects[idx]));
    }

    if (this.eraIndex < STRATEGIC_CAREER_DATA.length - 1) {
      const nextIdx = this.eraIndex + 1;
      const nextEra = STRATEGIC_CAREER_DATA[nextIdx];
      const nextOption = new Text({
        text: `  [N] Next: ${nextEra.companyName}`,
        style: new TextStyle({
          fill: 0x10b981,
          fontSize: 12,
          fontFamily: 'monospace',
        }),
      });
      nextOption.x = 30;
      nextOption.y = startY + era.projects.length * 28 + 10;
      nextOption.eventMode = 'static';
      nextOption.cursor = 'pointer';
      nextOption.on('pointerdown', () => this.showEra(nextIdx));
      this.engine.worldStage.addChild(nextOption);
    } else {
      const endOption = new Text({
        text: '  [N] Finish Interview',
        style: new TextStyle({
          fill: 0xef4444,
          fontSize: 12,
          fontFamily: 'monospace',
        }),
      });
      endOption.x = 30;
      endOption.y = startY + era.projects.length * 28 + 10;
      endOption.eventMode = 'static';
      endOption.cursor = 'pointer';
      endOption.on('pointerdown', () => {
        this.promptText.text = '> Interview complete. Thank you.';
        this.dialogueText.text = '-- END OF TRANSMISSION --';
        this.clearOptionGraphics();
      });
      this.engine.worldStage.addChild(endOption);
    }
  }

  private selectOption(era: CareerEra, project: ProjectDetails): void {
    this.currentEra = era;
    this.currentProject = project;

    this.fireLaser();

    this.promptText.text = `> Decrypting: ${project.title}`;
    this.dialogueText.text = `Role: ${project.role}\nDuration: ${project.duration}\n\n${project.achievements.map((a, i) => `${i + 1}. ${a}`).join('\n')}\n\nTech: ${project.techStack.join(', ')}`;

    this.onDisplay(project, era);
  }

  private fireLaser(): void {
    const { width } = this.engine.app.screen;
    const laser = this.assets.createLaserEffect(0, 50, width, 50);
    this.engine.worldStage.addChild(laser);

    let lifetime = 20;
    const flash = () => {
      lifetime--;
      laser.alpha = lifetime / 20;
      if (lifetime <= 0) {
        this.engine.worldStage.removeChild(laser);
        laser.destroy();
        this.engine.app.ticker.remove(flash);
      }
    };
    this.engine.app.ticker.add(flash);
  }

  private clearOptionGraphics(): void {
    const toRemove = this.engine.worldStage.children.filter(
      (c) => c instanceof Text && c !== this.promptText && c !== this.dialogueText,
    );
    for (const child of toRemove) {
      this.engine.worldStage.removeChild(child);
      child.destroy({ children: true });
    }
  }

  stop(): void {
    this.running = false;
    this.engine.worldStage.removeChildren();
  }
}

import { Container, Graphics, Text, TextStyle } from 'pixi.js';
import { EngineCore } from './EngineCore';
import { InputController } from './InputController';
import { CAREER_DATA_MATRIX, CareerEra, ProjectRecord } from '../store/careerData';

export interface DialogueNode {
  id: string;
  speaker: string;
  text: string;
  choices: DialogueChoice[];
}

export interface DialogueChoice {
  label: string;
  nextId: string;
  eraId?: string;
  type: 'proceed' | 'detail' | 'end';
}

export type DialogueCallback = (project: ProjectRecord, era: CareerEra) => void;

export type ChoicesCallback = (choices: DialogueChoice[]) => void;

export class Mode2VisualNovel {
  private engine: EngineCore;
  private input: InputController;
  private currentNode!: DialogueNode;
  private avatarGraphics!: Graphics;
  private dialogueText!: Text;
  private speakerText!: Text;
  private onChoice: DialogueCallback;
  private onChoicesChange: ChoicesCallback;
  private running = false;
  private nodes: Map<string, DialogueNode> = new Map();

  constructor(
    engine: EngineCore,
    input: InputController,
    onChoice: DialogueCallback,
    onChoicesChange: ChoicesCallback,
  ) {
    this.engine = engine;
    this.input = input;
    this.onChoice = onChoice;
    this.onChoicesChange = onChoicesChange;
    this.buildDialogueGraph();
  }

  private buildDialogueGraph(): void {
    this.nodes.set('start', {
      id: 'start',
      speaker: 'AI Recruiter',
      text: 'Welcome! I see you have an impressive career trajectory. Let me ask you a few questions to understand your experience better.',
      choices: [
        { label: 'Tell me about your earliest work', nextId: 'era-freelance-q', type: 'proceed' },
        { label: 'Let\'s jump to your latest role', nextId: 'era-beetechy-q', type: 'proceed' },
        { label: 'Walk through everything chronologically', nextId: 'era-freelance-q', type: 'proceed' },
      ],
    });

    for (const era of CAREER_DATA_MATRIX) {
      for (let i = 0; i < era.projects.length; i++) {
        const project = era.projects[i];
        const nodeId = `${era.id}-${project.id}`;
        const choices: DialogueChoice[] = [];

        if (i < era.projects.length - 1) {
          choices.push({
            label: 'Next project in this era',
            nextId: `${era.id}-${era.projects[i + 1].id}`,
            type: 'proceed',
          });
        }

        choices.push({
          label: `View ${project.title} details`,
          nextId: `${nodeId}-detail`,
          type: 'detail',
          eraId: era.id,
        });

        const nextEra = this.getNextEra(era.id);
        if (nextEra) {
          choices.push({
            label: `Move to ${nextEra.employer}`,
            nextId: `${nextEra.id}-${nextEra.projects[0].id}`,
            type: 'proceed',
          });
        } else {
          choices.push({
            label: 'Finish interview',
            nextId: 'end',
            type: 'end',
          });
        }

        this.nodes.set(nodeId, {
          id: nodeId,
          speaker: 'AI Recruiter',
          text: `Tell me about your work on "${project.title}" as a ${project.role}.`,
          choices,
        });

        this.nodes.set(`${nodeId}-detail`, {
          id: `${nodeId}-detail`,
          speaker: 'You',
          text: `Here are the details of ${project.title}...`,
          choices: [
            {
              label: 'Show metrics & continue',
              nextId: nodeId,
              type: 'detail',
              eraId: era.id,
            },
          ],
        });
      }
    }

    this.nodes.set('end', {
      id: 'end',
      speaker: 'AI Recruiter',
      text: 'Thank you for the great conversation! Your experience is very impressive.',
      choices: [],
    });
  }

  private getNextEra(currentId: string): CareerEra | null {
    const idx = CAREER_DATA_MATRIX.findIndex(e => e.id === currentId);
    if (idx >= 0 && idx < CAREER_DATA_MATRIX.length - 1) {
      return CAREER_DATA_MATRIX[idx + 1];
    }
    return null;
  }

  start(): void {
    const { width, height } = this.engine.app.screen;

    this.avatarGraphics = new Graphics();
    this.avatarGraphics.circle(0, 0, 60);
    this.avatarGraphics.fill({ color: 0x8b5cf6 });
    this.avatarGraphics.x = width / 2;
    this.avatarGraphics.y = 120;
    this.engine.stageContainer.addChild(this.avatarGraphics);

    this.speakerText = new Text({
      text: '',
      style: new TextStyle({ fill: 0xc084fc, fontSize: 20, fontWeight: 'bold' }),
    });
    this.speakerText.x = width / 2;
    this.speakerText.y = 200;
    this.speakerText.anchor.set(0.5, 0);
    this.engine.stageContainer.addChild(this.speakerText);

    this.dialogueText = new Text({
      text: '',
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 16,
        wordWrap: true,
        wordWrapWidth: width * 0.8,
      }),
    });
    this.dialogueText.x = width * 0.1;
    this.dialogueText.y = 240;
    this.engine.stageContainer.addChild(this.dialogueText);

    this.running = true;
    this.showNode('start');
  }

  showNode(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node) return;

    this.currentNode = node;
    this.speakerText.text = node.speaker;
    this.dialogueText.text = node.text;

    if (node.choices[0]?.type === 'detail' && node.choices[0]?.eraId) {
      const eraId = node.choices[0].eraId;
      const projectId = nodeId.replace(`${eraId}-`, '').replace('-detail', '');
      const era = CAREER_DATA_MATRIX.find(e => e.id === eraId);
      const project = era?.projects.find(p => p.id === projectId);
      if (era && project) {
        this.dialogueText.text = project.narrative;
        this.onChoice(project, era);
      }
    }

    this.onChoicesChange(node.choices);
  }

  handleChoice(choice: DialogueChoice): void {
    if (choice.type === 'detail' && choice.eraId) {
      const era = CAREER_DATA_MATRIX.find(e => e.id === choice.eraId);
      if (era) {
        const projId = this.currentNode.id.replace(`${choice.eraId}-`, '').replace('-detail', '');
        const project = era.projects.find(p => p.id === projId);
        if (project) this.onChoice(project, era);
      }
    }
    if (choice.nextId === 'end') {
      this.dialogueText.text = 'Thank you for the interview!';
      this.onChoicesChange([]);
      return;
    }
    this.showNode(choice.nextId);
  }

  stop(): void {
    this.running = false;
    if (this.avatarGraphics) {
      this.engine.stageContainer.removeChild(this.avatarGraphics);
      this.avatarGraphics.destroy();
    }
    if (this.speakerText) {
      this.engine.stageContainer.removeChild(this.speakerText);
      this.speakerText.destroy();
    }
    if (this.dialogueText) {
      this.engine.stageContainer.removeChild(this.dialogueText);
      this.dialogueText.destroy();
    }
    this.input.destroy();
  }
}

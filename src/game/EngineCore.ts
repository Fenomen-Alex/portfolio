import { Application, Container } from 'pixi.js';

export class EngineCore {
  public app!: Application;
  public stageContainer!: Container;
  private resizeObserver!: ResizeObserver;

  async initialize(targetCanvas: HTMLCanvasElement, containerEl: HTMLElement): Promise<void> {
    this.app = new Application();
    await this.app.init({
      view: targetCanvas,
      resizeTo: containerEl,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
      backgroundColor: 0x020617,
      antialias: true,
    });
    this.stageContainer = new Container();
    this.app.stage.addChild(this.stageContainer);
    this.setupResizeHandler(containerEl);
  }

  private setupResizeHandler(containerEl: HTMLElement): void {
    this.resizeObserver = new ResizeObserver(() => {
      this.app.resize();
      this.centerStage();
    });
    this.resizeObserver.observe(containerEl);
  }

  private centerStage(): void {
    // Implement uniform container mapping scale metrics here
  }

  public destroy(): void {
    this.resizeObserver.disconnect();
    this.app.destroy(true, { children: true, texture: true });
  }
}

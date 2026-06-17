import { Application, Container, Assets, Texture } from 'pixi.js';

export class EngineCore {
  public app!: Application;
  public worldStage!: Container;
  private resizeListener!: ResizeObserver;
  private static textures: Map<string, Texture> = new Map();

  static async preloadImages(): Promise<void> {
    const urls = [
      '/images/office-interior.jpg',
      '/images/art-gallery.jpg',
      '/images/office-brick-wall.jpg',
      '/images/museum-interior.jpg',
      '/images/sprites.png',
      '/images/elements.png',
      '/images/background.png',
    ];
    for (const url of urls) {
      const texture = await Assets.load(url);
      EngineCore.textures.set(url, texture);
    }
  }

  static getTexture(url: string): Texture {
    return EngineCore.textures.get(url) || Texture.WHITE;
  }

  public async boot(canvasRef: HTMLCanvasElement, wrapperRef: HTMLElement): Promise<void> {
    this.app = new Application();

    await this.app.init({
      view: canvasRef,
      resizeTo: wrapperRef,
      resolution: Math.min(window.devicePixelRatio, 2),
      autoDensity: true,
      background: 0x020617,
      antialias: true,
      preference: 'webgl',
    });

    this.worldStage = new Container();
    this.app.stage.addChild(this.worldStage);

    this.initResizeTracking(wrapperRef);
  }

  private initResizeTracking(wrapperRef: HTMLElement): void {
    this.resizeListener = new ResizeObserver(() => {
      this.app.resize();
      this.recalculateViewportBounds();
    });
    this.resizeListener.observe(wrapperRef);
  }

  private recalculateViewportBounds(): void {
    if (!this.app) return;
  }

  public teardown(): void {
    if (this.resizeListener) this.resizeListener.disconnect();
    this.app.destroy(true, { children: true, texture: true, context: true });
  }
}

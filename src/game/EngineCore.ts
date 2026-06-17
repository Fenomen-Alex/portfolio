import { Application, Container, Assets, Texture } from 'pixi.js';

function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export class EngineCore {
  public app!: Application;
  public worldStage!: Container;
  private resizeListener!: ResizeObserver;
  private static textures: Map<string, Texture> = new Map();

  static async preloadImages(): Promise<void> {
    const urls = [
      assetUrl('images/office-interior.jpg'),
      assetUrl('images/art-gallery.jpg'),
      assetUrl('images/office-brick-wall.jpg'),
      assetUrl('images/museum-interior.jpg'),
      assetUrl('images/sprites.png'),
      assetUrl('images/background.png'),
    ];
    for (const url of urls) {
      const texture = await Assets.load(url);
      EngineCore.textures.set(url, texture);
    }
  }

  static getTexture(path: string): Texture {
    return EngineCore.textures.get(assetUrl(path)) || Texture.WHITE;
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
    });
    this.resizeListener.observe(wrapperRef);
  }

  public teardown(): void {
    if (this.resizeListener) this.resizeListener.disconnect();
    this.app.destroy(true, { children: true, texture: true, context: true });
  }
}

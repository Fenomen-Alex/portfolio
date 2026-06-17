import { Graphics, Container, Text, TextStyle } from 'pixi.js';

export type LandmarkAsset = 'monolith_design_studio' | 'logistics_hq' | 'security_vault' | 'retail_megastore' | 'marine_base' | 'automation_refinery' | 'ai_mainframe' | 'media_syndicate' | 'medical_cloud_hub' | 'neural_cluster_datacenter' | 'fintech_hq';

const LANDMARK_COLORS: Record<string, number> = {
  monolith_design_studio: 0x8b5cf6,
  logistics_hq: 0xf59e0b,
  security_vault: 0x10b981,
  retail_megastore: 0x3b82f6,
  marine_base: 0x06b6d4,
  automation_refinery: 0xef4444,
  ai_mainframe: 0xec4899,
  media_syndicate: 0x14b8a6,
  medical_cloud_hub: 0x22d3ee,
  neural_cluster_datacenter: 0xa855f7,
  fintech_hq: 0x84cc16,
};

export class AssetManager {
  private static instance: AssetManager;

  static getInstance(): AssetManager {
    if (!AssetManager.instance) {
      AssetManager.instance = new AssetManager();
    }
    return AssetManager.instance;
  }

  createPlayerSprite(): Container {
    const container = new Container();

    const body = new Graphics();
    body.circle(0, 0, 12);
    body.fill({ color: 0x3b82f6 });
    container.addChild(body);

    const visor = new Graphics();
    visor.circle(0, -4, 5);
    visor.fill({ color: 0x93c5fd });
    container.addChild(visor);

    const glow = new Graphics();
    glow.circle(0, 0, 16);
    glow.fill({ color: 0x3b82f6, alpha: 0.2 });
    container.addChild(glow);

    return container;
  }

  createLandmarkSprite(type: LandmarkAsset, label: string): Container {
    const container = new Container();
    const color = LANDMARK_COLORS[type] || 0x64748b;

    const base = new Graphics();
    base.rect(-24, -24, 48, 48);
    base.fill({ color });
    base.roundRect(-24, -24, 48, 48, 4);
    container.addChild(base);

    const labelText = new Text({
      text: label.slice(0, 12),
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 9,
        fontFamily: 'monospace',
      }),
    });
    labelText.anchor.set(0.5, 0);
    labelText.y = 28;
    container.addChild(labelText);

    const glow = new Graphics();
    glow.rect(-28, -28, 56, 56);
    glow.fill({ color, alpha: 0.1 });
    glow.roundRect(-28, -28, 56, 56, 6);
    container.addChild(glow);

    return container;
  }

  createTechBlock(tech: string, width: number, height: number, color: number): Container {
    const container = new Container();

    const block = new Graphics();
    block.rect(0, 0, width, height);
    block.fill({ color });
    block.roundRect(0, 0, width, height, 4);
    container.addChild(block);

    const label = new Text({
      text: tech,
      style: new TextStyle({ fill: 0xffffff, fontSize: 10, fontFamily: 'monospace' }),
    });
    label.anchor.set(0.5, 0.5);
    label.x = width / 2;
    label.y = height / 2;
    container.addChild(label);

    return container;
  }

  createFloatingText(text: string, color: number = 0x22d3ee): Text {
    return new Text({
      text,
      style: new TextStyle({
        fill: color,
        fontSize: 12,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
  }

  createRoomTile(width: number, height: number, color: number, label: string): Container {
    const container = new Container();

    const bg = new Graphics();
    bg.rect(0, 0, width, height);
    bg.fill({ color });
    container.addChild(bg);

    const border = new Graphics();
    border.rect(0, 0, width, height);
    border.stroke({ width: 2, color: 0x475569 });
    container.addChild(border);

    const name = new Text({
      text: label,
      style: new TextStyle({ fill: 0xffffff, fontSize: 11, fontFamily: 'monospace' }),
    });
    name.anchor.set(0.5, 0.5);
    name.x = width / 2;
    name.y = height / 2;
    container.addChild(name);

    return container;
  }

  createLaserEffect(startX: number, startY: number, endX: number, endY: number): Graphics {
    const laser = new Graphics();
    laser.moveTo(startX, startY);
    laser.lineTo(endX, endY);
    laser.stroke({ width: 2, color: 0x22d3ee, alpha: 0.8 });
    return laser;
  }

  createTerminalScreen(width: number, height: number): Container {
    const container = new Container();

    const bg = new Graphics();
    bg.rect(0, 0, width, height);
    bg.fill({ color: 0x0a0a0a });
    container.addChild(bg);

    const scanlines = new Graphics();
    for (let y = 0; y < height; y += 4) {
      scanlines.rect(0, y, width, 1);
      scanlines.fill({ color: 0xffffff, alpha: 0.03 });
    }
    container.addChild(scanlines);

    return container;
  }
}

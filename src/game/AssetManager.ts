import { Graphics, Container, Text, TextStyle, Ticker, Texture, Rectangle, AnimatedSprite } from 'pixi.js';
import { EngineCore } from './EngineCore';

export type LandmarkAsset =
  | 'monolith_design_studio'
  | 'logistics_hq'
  | 'security_vault'
  | 'retail_megastore'
  | 'marine_base'
  | 'automation_refinery'
  | 'ai_mainframe'
  | 'media_syndicate'
  | 'medical_cloud_hub'
  | 'neural_cluster_datacenter'
  | 'fintech_hq';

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

function drawGradientRect(
  g: Graphics,
  x: number,
  y: number,
  w: number,
  h: number,
  topColor: number,
  bottomColor: number,
  alpha = 1,
): void {
  const steps = 12;
  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const r = ((topColor >> 16) & 0xff) * (1 - t) + ((bottomColor >> 16) & 0xff) * t;
    const gv = ((topColor >> 8) & 0xff) * (1 - t) + ((bottomColor >> 8) & 0xff) * t;
    const b = (topColor & 0xff) * (1 - t) + (bottomColor & 0xff) * t;
    const color = (Math.round(r) << 16) | (Math.round(gv) << 8) | Math.round(b);
    const sliceH = h / steps;
    g.rect(x, y + i * sliceH, w, sliceH + 0.5);
    g.fill({ color, alpha });
  }
}

function drawGlow(g: Graphics, cx: number, cy: number, radius: number, color: number): void {
  for (let i = 4; i >= 1; i--) {
    g.circle(cx, cy, radius + i * 3);
    g.fill({ color, alpha: 0.04 / i });
  }
}

export class AssetManager {
  private static instance: AssetManager;

  static getInstance(): AssetManager {
    if (!AssetManager.instance) {
      AssetManager.instance = new AssetManager();
    }
    return AssetManager.instance;
  }

  // ── Sprite sheet extraction ──

  private static spriteFrames: Map<string, Texture> = new Map();

  static getSubTexture(url: string, x: number, y: number, w: number, h: number): Texture {
    const key = `${url}|${x}|${y}|${w}|${h}`;
    let tex = AssetManager.spriteFrames.get(key);
    if (!tex) {
      const full = EngineCore.getTexture(url);
      tex = new Texture({ source: full.source, frame: new Rectangle(x, y, w, h) });
      AssetManager.spriteFrames.set(key, tex);
    }
    return tex;
  }

  // sprites.png rows (1024x1024, ~341px per row)
  static SPRITES_W = 1024;
  static SPRITES_H = 1024;
  static SPRITE_ROW_H = Math.floor(1024 / 4);

  // Row 0: character motion (idle ~30%, then 4 walk frames)
  static getSpriteRow0Idle(): Texture {
    return AssetManager.getSubTexture('/images/sprites.png', 0, 0, Math.floor(1024 * 0.3), AssetManager.SPRITE_ROW_H);
  }
  static getSpriteRow0Walk(index: 0 | 1 | 2 | 3): Texture {
    const idleW = Math.floor(1024 * 0.33);
    const walkW = Math.floor((1024 - idleW) / 4);
    return AssetManager.getSubTexture('/images/sprites.png', idleW + index * walkW, 80, walkW, AssetManager.SPRITE_ROW_H);
  }
  // Row 1: 3 characters
  static getSpriteRow1Char(index: 0 | 1 | 2): Texture {
    const cw = Math.floor(1024 / 3);
    return AssetManager.getSubTexture('/images/sprites.png', index * cw, AssetManager.SPRITE_ROW_H, cw, AssetManager.SPRITE_ROW_H);
  }
  // Row 2: 3 characters
  static getSpriteRow2Char(index: 0 | 1 | 2): Texture {
    const cw = Math.floor(1024 / 3);
    return AssetManager.getSubTexture('/images/sprites.png', index * cw, AssetManager.SPRITE_ROW_H * 2, cw, AssetManager.SPRITE_ROW_H);
  }

  // elements.png (1024x1024)
  // Top row 1 (y 0-256): 3 items
  static getElementRow1(index: 0 | 1 | 2): Texture {
    const iw = Math.floor(1024 / 3);
    return AssetManager.getSubTexture('/images/elements.png', index * iw, 0, iw, 256);
  }
  // Top row 2 (y 256-512): 5 items
  static getElementRow2(index: 0 | 1 | 2 | 3 | 4): Texture {
    const iw = Math.floor(1024 / 5);
    return AssetManager.getSubTexture('/images/elements.png', index * iw, 256, iw, 256);
  }
  // Bottom right: exclamation mark (rough position)
  static getElementExclamation(): Texture {
    return AssetManager.getSubTexture('/images/elements.png', 768, 640, 128, 128);
  }
  // Dialog cloud (rough position)
  static getElementDialogCloud(): Texture {
    return AssetManager.getSubTexture('/images/elements.png', 640, 768, 256, 192);
  }

  static getBackgroundTexture(): Texture {
    return EngineCore.getTexture('/images/background.png');
  }

  createAnimatedPlayer(): AnimatedSprite {
    const walkTex0 = AssetManager.getSpriteRow0Walk(0);
    const walkTex1 = AssetManager.getSpriteRow0Walk(1);
    const walkTex2 = AssetManager.getSpriteRow0Walk(2);

    const anim = new AnimatedSprite({
      textures: [walkTex0, walkTex1, walkTex2],
      autoUpdate: true,
    });
    anim.anchor.set(0.5, 1);
    anim.animationSpeed = 0.12;
    anim.scale.set(0.25);
    anim.play();
    return anim;
  }

  createPlayerSprite(): Container {
    const container = new Container();

    const glow = new Graphics();
    glow.circle(0, 0, 20);
    glow.fill({ color: 0x3b82f6, alpha: 0.15 });
    container.addChild(glow);

    const body = new Graphics();
    body.roundRect(-10, -6, 20, 24, 4);
    body.fill({ color: 0x2563eb });
    container.addChild(body);

    const bodyHighlight = new Graphics();
    bodyHighlight.roundRect(-7, -4, 14, 10, 3);
    bodyHighlight.fill({ color: 0x3b82f6 });
    container.addChild(bodyHighlight);

    const head = new Graphics();
    head.circle(0, -12, 9);
    head.fill({ color: 0xfbbf24 });
    container.addChild(head);

    const leftEye = new Graphics();
    leftEye.circle(-3, -13, 1.5);
    leftEye.fill({ color: 0x000000 });
    container.addChild(leftEye);

    const rightEye = new Graphics();
    rightEye.circle(3, -13, 1.5);
    rightEye.fill({ color: 0x000000 });
    container.addChild(rightEye);

    const leftArm = new Graphics();
    leftArm.roundRect(-14, -3, 5, 16, 2);
    leftArm.fill({ color: 0x1d4ed8 });
    container.addChild(leftArm);

    const rightArm = new Graphics();
    rightArm.roundRect(9, -3, 5, 16, 2);
    rightArm.fill({ color: 0x1d4ed8 });
    container.addChild(rightArm);

    const leftLeg = new Graphics();
    leftLeg.roundRect(-7, 18, 6, 12, 2);
    leftLeg.fill({ color: 0x1e293b });
    container.addChild(leftLeg);

    const rightLeg = new Graphics();
    rightLeg.roundRect(1, 18, 6, 12, 2);
    rightLeg.fill({ color: 0x1e293b });
    container.addChild(rightLeg);

    return container;
  }

  createDeveloperAvatar(size: number = 90): Container {
    const container = new Container();
    const s = size / 90;

    const shadow = new Graphics();
    shadow.ellipse(0, 40 * s, 34 * s, 6 * s);
    shadow.fill({ color: 0x000000, alpha: 0.25 });
    container.addChild(shadow);

    const leftLeg = new Graphics();
    leftLeg.roundRect(-11 * s, 22 * s, 8 * s, 22 * s, 3 * s);
    leftLeg.fill({ color: 0x1e293b });
    container.addChild(leftLeg);

    const rightLeg = new Graphics();
    rightLeg.roundRect(3 * s, 22 * s, 8 * s, 22 * s, 3 * s);
    rightLeg.fill({ color: 0x1e293b });
    container.addChild(rightLeg);

    const leftShoe = new Graphics();
    leftShoe.roundRect(-12 * s, 42 * s, 10 * s, 4 * s, 2 * s);
    leftShoe.fill({ color: 0x0f172a });
    container.addChild(leftShoe);

    const rightShoe = new Graphics();
    rightShoe.roundRect(2 * s, 42 * s, 10 * s, 4 * s, 2 * s);
    rightShoe.fill({ color: 0x0f172a });
    container.addChild(rightShoe);

    const torso = new Graphics();
    torso.roundRect(-16 * s, -5 * s, 32 * s, 32 * s, 6 * s);
    drawGradientRect(torso, -16 * s, -5 * s, 32 * s, 32 * s, 0x3b82f6, 0x1d4ed8);
    container.addChild(torso);

    const torsoLine = new Graphics();
    torsoLine.rect(-8 * s, 2 * s, 16 * s, 1.5 * s);
    torsoLine.fill({ color: 0xffffff, alpha: 0.06 });
    container.addChild(torsoLine);

    const collar = new Graphics();
    collar.roundRect(-5 * s, -5 * s, 10 * s, 6 * s, 2 * s);
    collar.fill({ color: 0x2563eb });
    container.addChild(collar);

    const tie = new Graphics();
    tie.moveTo(-2 * s, -2 * s);
    tie.lineTo(2 * s, -2 * s);
    tie.lineTo(3 * s, 8 * s);
    tie.lineTo(0, 10 * s);
    tie.lineTo(-3 * s, 8 * s);
    tie.closePath();
    tie.fill({ color: 0x1e40af });
    container.addChild(tie);

    const leftArm = new Graphics();
    leftArm.roundRect(-21 * s, -3 * s, 7 * s, 28 * s, 3 * s);
    drawGradientRect(leftArm, -21 * s, -3 * s, 7 * s, 28 * s, 0x3b82f6, 0x1d4ed8);
    container.addChild(leftArm);

    const leftHand = new Graphics();
    leftHand.circle(-17.5 * s, 25 * s, 4 * s);
    leftHand.fill({ color: 0xfbbf24 });
    container.addChild(leftHand);

    const rightArm = new Graphics();
    rightArm.roundRect(14 * s, -3 * s, 7 * s, 28 * s, 3 * s);
    drawGradientRect(rightArm, 14 * s, -3 * s, 7 * s, 28 * s, 0x3b82f6, 0x1d4ed8);
    container.addChild(rightArm);

    const rightHand = new Graphics();
    rightHand.circle(17.5 * s, 25 * s, 4 * s);
    rightHand.fill({ color: 0xfbbf24 });
    container.addChild(rightHand);

    const neck = new Graphics();
    neck.roundRect(-5 * s, -13 * s, 10 * s, 9 * s, 2 * s);
    neck.fill({ color: 0xfbbf24 });
    container.addChild(neck);

    const head = new Graphics();
    head.ellipse(0, -20 * s, 15 * s, 17 * s);
    head.fill({ color: 0xfbbf24 });
    container.addChild(head);

    const hair = new Graphics();
    hair.ellipse(0, -29 * s, 15 * s, 9 * s);
    hair.fill({ color: 0x0f172a });
    container.addChild(hair);

    const hairSideL = new Graphics();
    hairSideL.ellipse(-11 * s, -22 * s, 5 * s, 8 * s);
    hairSideL.fill({ color: 0x0f172a });
    container.addChild(hairSideL);

    const hairSideR = new Graphics();
    hairSideR.ellipse(11 * s, -22 * s, 5 * s, 8 * s);
    hairSideR.fill({ color: 0x0f172a });
    container.addChild(hairSideR);

    const glasses = new Graphics();
    glasses.roundRect(-10 * s, -23 * s, 9 * s, 6 * s, 2 * s);
    glasses.stroke({ width: 1.5 * s, color: 0x334155 });
    glasses.roundRect(1 * s, -23 * s, 9 * s, 6 * s, 2 * s);
    glasses.stroke({ width: 1.5 * s, color: 0x334155 });
    const bridge = new Graphics();
    bridge.rect(-1.5 * s, -21 * s, 3 * s, 1.5 * s);
    bridge.fill({ color: 0x334155 });
    container.addChild(glasses);
    container.addChild(bridge);

    const leftEye = new Graphics();
    leftEye.ellipse(-5.5 * s, -21 * s, 2 * s, 2 * s);
    leftEye.fill({ color: 0x000000 });
    container.addChild(leftEye);

    const rightEye = new Graphics();
    rightEye.ellipse(5.5 * s, -21 * s, 2 * s, 2 * s);
    rightEye.fill({ color: 0x000000 });
    container.addChild(rightEye);

    const eyeShineL = new Graphics();
    eyeShineL.circle(-4.5 * s, -22 * s, 0.8 * s);
    eyeShineL.fill({ color: 0xffffff, alpha: 0.7 });
    container.addChild(eyeShineL);

    const eyeShineR = new Graphics();
    eyeShineR.circle(6.5 * s, -22 * s, 0.8 * s);
    eyeShineR.fill({ color: 0xffffff, alpha: 0.7 });
    container.addChild(eyeShineR);

    const mouth = new Graphics();
    mouth.ellipse(0, -15 * s, 4 * s, 2 * s);
    mouth.fill({ color: 0x000000, alpha: 0.25 });
    container.addChild(mouth);

    return container;
  }

  createDeveloperAvatarCloseUp(size: number = 200): Container {
    const container = new Container();
    const s = size / 200;

    const shadow = new Graphics();
    shadow.ellipse(0, 60 * s, 50 * s, 6 * s);
    shadow.fill({ color: 0x000000, alpha: 0.25 });
    container.addChild(shadow);

    const jacketL = new Graphics();
    jacketL.moveTo(-32 * s, 8 * s);
    jacketL.lineTo(-28 * s, -4 * s);
    jacketL.lineTo(-16 * s, -8 * s);
    jacketL.lineTo(-16 * s, 52 * s);
    jacketL.lineTo(-32 * s, 52 * s);
    jacketL.closePath();
    jacketL.fill({ color: 0x1e3a5f });
    container.addChild(jacketL);

    const jacketR = new Graphics();
    jacketR.moveTo(32 * s, 8 * s);
    jacketR.lineTo(28 * s, -4 * s);
    jacketR.lineTo(16 * s, -8 * s);
    jacketR.lineTo(16 * s, 52 * s);
    jacketR.lineTo(32 * s, 52 * s);
    jacketR.closePath();
    jacketR.fill({ color: 0x1e3a5f });
    container.addChild(jacketR);

    const shirt = new Graphics();
    shirt.roundRect(-16 * s, -6 * s, 32 * s, 48 * s, 4 * s);
    shirt.fill({ color: 0xf1f5f9 });
    container.addChild(shirt);

    const collarL = new Graphics();
    collarL.moveTo(-2 * s, -6 * s);
    collarL.lineTo(-10 * s, 2 * s);
    collarL.lineTo(-2 * s, 3 * s);
    collarL.closePath();
    collarL.fill({ color: 0xffffff });
    container.addChild(collarL);

    const collarR = new Graphics();
    collarR.moveTo(2 * s, -6 * s);
    collarR.lineTo(10 * s, 2 * s);
    collarR.lineTo(2 * s, 3 * s);
    collarR.closePath();
    collarR.fill({ color: 0xffffff });
    container.addChild(collarR);

    const tie = new Graphics();
    tie.moveTo(-2 * s, 2 * s);
    tie.lineTo(2 * s, 2 * s);
    tie.lineTo(3 * s, 22 * s);
    tie.lineTo(0, 26 * s);
    tie.lineTo(-3 * s, 22 * s);
    tie.closePath();
    tie.fill({ color: 0x1e40af });
    container.addChild(tie);

    const tieStripe = new Graphics();
    tieStripe.rect(-1 * s, 8 * s, 2 * s, 14 * s);
    tieStripe.fill({ color: 0x3b82f6, alpha: 0.3 });
    container.addChild(tieStripe);

    const neck = new Graphics();
    neck.ellipse(0, -8 * s, 12 * s, 10 * s);
    neck.fill({ color: 0xf5d6c6 });
    container.addChild(neck);

    const head = new Graphics();
    head.ellipse(0, -34 * s, 24 * s, 28 * s);
    head.fill({ color: 0xf5d6c6 });
    container.addChild(head);

    const cheekL = new Graphics();
    cheekL.ellipse(-16 * s, -28 * s, 7 * s, 5 * s);
    cheekL.fill({ color: 0xf0c8b8, alpha: 0.4 });
    container.addChild(cheekL);

    const cheekR = new Graphics();
    cheekR.ellipse(16 * s, -28 * s, 7 * s, 5 * s);
    cheekR.fill({ color: 0xf0c8b8, alpha: 0.4 });
    container.addChild(cheekR);

    const hairMain = new Graphics();
    hairMain.ellipse(0, -50 * s, 24 * s, 16 * s);
    hairMain.fill({ color: 0x0f172a });
    container.addChild(hairMain);

    const hairTop = new Graphics();
    hairTop.ellipse(0, -56 * s, 20 * s, 10 * s);
    hairTop.fill({ color: 0x1e293b });
    container.addChild(hairTop);

    const hairSideL = new Graphics();
    hairSideL.ellipse(-18 * s, -38 * s, 8 * s, 14 * s);
    hairSideL.fill({ color: 0x0f172a });
    container.addChild(hairSideL);

    const hairSideR = new Graphics();
    hairSideR.ellipse(18 * s, -38 * s, 8 * s, 14 * s);
    hairSideR.fill({ color: 0x0f172a });
    container.addChild(hairSideR);

    const hairFringe = new Graphics();
    hairFringe.ellipse(-6 * s, -52 * s, 8 * s, 5 * s);
    hairFringe.fill({ color: 0x1e293b });
    container.addChild(hairFringe);

    const glassesFrame = new Graphics();
    glassesFrame.roundRect(-18 * s, -40 * s, 16 * s, 10 * s, 3 * s);
    glassesFrame.stroke({ width: 2 * s, color: 0x475569 });
    glassesFrame.roundRect(2 * s, -40 * s, 16 * s, 10 * s, 3 * s);
    glassesFrame.stroke({ width: 2 * s, color: 0x475569 });
    container.addChild(glassesFrame);

    const glassesLensL = new Graphics();
    glassesLensL.roundRect(-16 * s, -38 * s, 12 * s, 6 * s, 2 * s);
    glassesLensL.fill({ color: 0x94a3b8, alpha: 0.08 });
    container.addChild(glassesLensL);

    const glassesLensR = new Graphics();
    glassesLensR.roundRect(4 * s, -38 * s, 12 * s, 6 * s, 2 * s);
    glassesLensR.fill({ color: 0x94a3b8, alpha: 0.08 });
    container.addChild(glassesLensR);

    const bridge = new Graphics();
    bridge.rect(-3 * s, -37 * s, 6 * s, 3 * s);
    bridge.fill({ color: 0x475569 });
    container.addChild(bridge);

    const leftEye = new Graphics();
    leftEye.ellipse(-10 * s, -36 * s, 3.5 * s, 4 * s);
    leftEye.fill({ color: 0x1e293b });
    container.addChild(leftEye);

    const rightEye = new Graphics();
    rightEye.ellipse(10 * s, -36 * s, 3.5 * s, 4 * s);
    rightEye.fill({ color: 0x1e293b });
    container.addChild(rightEye);

    const irisL = new Graphics();
    irisL.circle(-10 * s, -36 * s, 2 * s);
    irisL.fill({ color: 0x3b82f6, alpha: 0.5 });
    container.addChild(irisL);

    const irisR = new Graphics();
    irisR.circle(10 * s, -36 * s, 2 * s);
    irisR.fill({ color: 0x3b82f6, alpha: 0.5 });
    container.addChild(irisR);

    const eyeShineL = new Graphics();
    eyeShineL.circle(-9 * s, -37 * s, 1.2 * s);
    eyeShineL.fill({ color: 0xffffff, alpha: 0.8 });
    container.addChild(eyeShineL);

    const eyeShineR = new Graphics();
    eyeShineR.circle(11 * s, -37 * s, 1.2 * s);
    eyeShineR.fill({ color: 0xffffff, alpha: 0.8 });
    container.addChild(eyeShineR);

    const eyebrowL = new Graphics();
    eyebrowL.ellipse(-10 * s, -41 * s, 5 * s, 1.5 * s);
    eyebrowL.fill({ color: 0x0f172a, alpha: 0.6 });
    const eyebrowR = new Graphics();
    eyebrowR.ellipse(10 * s, -41 * s, 5 * s, 1.5 * s);
    eyebrowR.fill({ color: 0x0f172a, alpha: 0.6 });
    container.addChild(eyebrowL);
    container.addChild(eyebrowR);

    const nose = new Graphics();
    nose.ellipse(0, -30 * s, 2 * s, 3 * s);
    nose.fill({ color: 0xe8b8a0, alpha: 0.5 });
    container.addChild(nose);

    const mouth = new Graphics();
    mouth.ellipse(0, -24 * s, 6 * s, 3 * s);
    mouth.fill({ color: 0xc97a6a, alpha: 0.4 });
    container.addChild(mouth);

    const smile = new Graphics();
    smile.arc(0, -24 * s, 5 * s, 0.15, Math.PI - 0.15);
    smile.stroke({ width: 1.5 * s, color: 0xa06050, alpha: 0.35 });
    container.addChild(smile);

    const earL = new Graphics();
    earL.ellipse(-24 * s, -32 * s, 4 * s, 6 * s);
    earL.fill({ color: 0xf0c8b8 });
    container.addChild(earL);

    const earR = new Graphics();
    earR.ellipse(24 * s, -32 * s, 4 * s, 6 * s);
    earR.fill({ color: 0xf0c8b8 });
    container.addChild(earR);

    return container;
  }

  createOfficeScene(width: number, height: number): Container {
    const scene = new Container();

    const backWall = new Graphics();
    drawGradientRect(backWall, 0, 0, width, height * 0.6, 0x1e293b, 0x0f172a);
    scene.addChild(backWall);

    const wallPanel = new Graphics();
    for (let x = 0; x < width; x += 60) {
      wallPanel.rect(x, 0, 2, height * 0.6);
      wallPanel.fill({ color: 0x334155, alpha: 0.3 });
    }
    scene.addChild(wallPanel);

    const wainscoting = new Graphics();
    wainscoting.rect(0, height * 0.48, width, height * 0.02);
    wainscoting.fill({ color: 0x475569 });
    scene.addChild(wainscoting);

    const floor = new Graphics();
    drawGradientRect(floor, 0, height * 0.6, width, height * 0.4, 0x334155, 0x1e293b);
    scene.addChild(floor);

    const floorTiles = new Graphics();
    for (let x = 0; x < width; x += 40) {
      for (let y = Math.ceil(height * 0.6 / 40) * 40; y < height; y += 40) {
        floorTiles.rect(x, y, 38, 38);
        floorTiles.fill({ color: 0xffffff, alpha: 0.02 });
      }
    }
    scene.addChild(floorTiles);

    const floorLine = new Graphics();
    floorLine.rect(0, height * 0.6, width, 2);
    floorLine.fill({ color: 0x475569, alpha: 0.6 });
    scene.addChild(floorLine);

    const windowW = width * 0.28;
    const windowH = height * 0.32;
    const windowX = width * 0.5 - windowW / 2;
    const windowY = height * 0.06;
    const sky = new Graphics();
    drawGradientRect(sky, windowX, windowY, windowW, windowH, 0x7dd3fc, 0x38bdf8);
    scene.addChild(sky);

    const clouds = new Graphics();
    for (let i = 0; i < 3; i++) {
      const cx = windowX + 20 + i * (windowW / 3);
      const cy = windowY + 20 + (i % 2) * 25;
      clouds.ellipse(cx, cy, 20, 8);
      clouds.fill({ color: 0xffffff, alpha: 0.3 + i * 0.1 });
    }
    scene.addChild(clouds);

    const windowFrame = new Graphics();
    windowFrame.rect(windowX, windowY, windowW, windowH);
    windowFrame.stroke({ width: 4, color: 0x64748b });
    scene.addChild(windowFrame);

    const windowCrossV = new Graphics();
    windowCrossV.rect(windowX + windowW / 2 - 2, windowY, 4, windowH);
    windowCrossV.fill({ color: 0x64748b });
    scene.addChild(windowCrossV);

    const windowCrossH = new Graphics();
    windowCrossH.rect(windowX, windowY + windowH / 2 - 2, windowW, 4);
    windowCrossH.fill({ color: 0x64748b });
    scene.addChild(windowCrossH);

    const windowSill = new Graphics();
    windowSill.rect(windowX - 4, windowY + windowH - 2, windowW + 8, 8);
    windowSill.fill({ color: 0x475569 });
    scene.addChild(windowSill);

    const ceilingLight = new Graphics();
    ceilingLight.rect(width * 0.08, height * 0.02, width * 0.2, 6);
    ceilingLight.fill({ color: 0x94a3b8, alpha: 0.6 });
    ceilingLight.rect(width * 0.72, height * 0.02, width * 0.2, 6);
    ceilingLight.fill({ color: 0x94a3b8, alpha: 0.6 });
    scene.addChild(ceilingLight);

    const lightGlowL = new Graphics();
    lightGlowL.rect(width * 0.08, height * 0.02 + 6, width * 0.2, height * 0.1);
    drawGradientRect(lightGlowL, width * 0.08, height * 0.02 + 6, width * 0.2, height * 0.1, 0x94a3b8, 0x0f172a);
    scene.addChild(lightGlowL);

    const lightGlowR = new Graphics();
    lightGlowR.rect(width * 0.72, height * 0.02 + 6, width * 0.2, height * 0.1);
    drawGradientRect(lightGlowR, width * 0.72, height * 0.02 + 6, width * 0.2, height * 0.1, 0x94a3b8, 0x0f172a);
    scene.addChild(lightGlowR);

    const deskW = width * 0.32;
    const deskH = height * 0.065;
    const deskX = width * 0.02;
    const deskY = height * 0.58 - deskH;
    const desk = new Graphics();
    drawGradientRect(desk, deskX, deskY, deskW, deskH, 0x52525b, 0x3f3f46);
    scene.addChild(desk);

    const deskTop = new Graphics();
    deskTop.rect(deskX, deskY - 3, deskW, 5);
    deskTop.fill({ color: 0x64748b });
    scene.addChild(deskTop);

    const leftDeskLeg = new Graphics();
    leftDeskLeg.rect(deskX + 6, deskY + deskH, 5, height * 0.08);
    leftDeskLeg.fill({ color: 0x3f3f46 });
    scene.addChild(leftDeskLeg);

    const rightDeskLeg = new Graphics();
    rightDeskLeg.rect(deskX + deskW - 11, deskY + deskH, 5, height * 0.08);
    rightDeskLeg.fill({ color: 0x3f3f46 });
    scene.addChild(rightDeskLeg);

    const monitor = new Graphics();
    monitor.roundRect(deskX + deskW / 2 - 28, deskY - 38, 56, 36, 4);
    monitor.fill({ color: 0x0a0a0a });
    scene.addChild(monitor);

    const monitorBezel = new Graphics();
    monitorBezel.roundRect(deskX + deskW / 2 - 28, deskY - 38, 56, 36, 4);
    monitorBezel.stroke({ width: 2, color: 0x3f3f46 });
    scene.addChild(monitorBezel);

    const screen = new Graphics();
    screen.roundRect(deskX + deskW / 2 - 24, deskY - 35, 48, 28, 2);
    screen.fill({ color: 0x0f172a });
    scene.addChild(screen);

    const codeLines = new Graphics();
    const clx = deskX + deskW / 2 - 20;
    const cly = deskY - 32;
    for (let i = 0; i < 6; i++) {
      const wv = 8 + Math.random() * 20;
      codeLines.rect(clx, cly + i * 4, wv, 1.5);
      codeLines.fill({ color: [0x22d3ee, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0x22d3ee][i], alpha: 0.5 });
    }
    scene.addChild(codeLines);

    const monitorStand = new Graphics();
    monitorStand.rect(deskX + deskW / 2 - 4, deskY, 8, 8);
    monitorStand.fill({ color: 0x52525b });
    scene.addChild(monitorStand);

    const monitorBase = new Graphics();
    monitorBase.rect(deskX + deskW / 2 - 12, deskY + 7, 24, 3);
    monitorBase.fill({ color: 0x52525b });
    scene.addChild(monitorBase);

    const keyboard = new Graphics();
    keyboard.roundRect(deskX + deskW / 2 - 22, deskY + 12, 44, 12, 3);
    keyboard.fill({ color: 0x0a0a0a });
    scene.addChild(keyboard);

    const keys = new Graphics();
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 8; c++) {
        keys.rect(deskX + deskW / 2 - 19 + c * 5, deskY + 14 + r * 3, 3.5, 2);
        keys.fill({ color: 0x334155 });
      }
    }
    scene.addChild(keys);

    const coffeeMug = new Graphics();
    coffeeMug.rect(deskX + deskW - 30, deskY - 12, 12, 14);
    coffeeMug.fill({ color: 0x92400e });
    scene.addChild(coffeeMug);

    const mugHandle = new Graphics();
    mugHandle.rect(deskX + deskW - 18, deskY - 8, 4, 8);
    mugHandle.fill({ color: 0x92400e });
    scene.addChild(mugHandle);

    const coffeeSteam = new Graphics();
    for (let i = 0; i < 3; i++) {
      coffeeSteam.ellipse(deskX + deskW - 26 + i * 4, deskY - 16 - i * 3, 2, 3);
      coffeeSteam.fill({ color: 0xffffff, alpha: 0.08 });
    }
    scene.addChild(coffeeSteam);

    const chair = new Graphics();
    const chX = deskX + deskW + 35;
    const chY = deskY + deskH + 8;
    chair.roundRect(chX - 18, chY, 36, 6, 3);
    chair.fill({ color: 0x1e293b });
    scene.addChild(chair);

    const chairBack = new Graphics();
    chairBack.roundRect(chX - 15, chY - 22, 30, 22, 4);
    chairBack.fill({ color: 0x1e293b });
    scene.addChild(chairBack);

    const chairCushion = new Graphics();
    chairCushion.rect(chX - 15, chY - 1, 30, 4);
    chairCushion.fill({ color: 0x334155 });
    scene.addChild(chairCushion);

    const chairLeg1 = new Graphics();
    chairLeg1.rect(chX - 15, chY + 6, 3, 12);
    chairLeg1.fill({ color: 0x475569 });
    scene.addChild(chairLeg1);

    const chairLeg2 = new Graphics();
    chairLeg2.rect(chX + 12, chY + 6, 3, 12);
    chairLeg2.fill({ color: 0x475569 });
    scene.addChild(chairLeg2);

    const plantX = width * 0.82;
    const plantY = height * 0.58;
    const pot = new Graphics();
    pot.moveTo(plantX - 14, plantY);
    pot.lineTo(plantX + 14, plantY);
    pot.lineTo(plantX + 10, plantY + 24);
    pot.lineTo(plantX - 10, plantY + 24);
    pot.closePath();
    pot.fill({ color: 0x78350f });
    scene.addChild(pot);

    const potRim = new Graphics();
    potRim.rect(plantX - 15, plantY - 2, 30, 4);
    potRim.fill({ color: 0x92400e });
    scene.addChild(potRim);

    for (let i = 0; i < 7; i++) {
      const leaf = new Graphics();
      const angle = (i / 7) * Math.PI * 2 + Math.random() * 0.3;
      const lx = plantX + Math.cos(angle) * (6 + Math.random() * 4);
      const ly = plantY - 8 + Math.sin(angle) * 3;
      leaf.ellipse(lx, ly, 7 + Math.random() * 3, 3 + Math.random() * 2);
      leaf.fill({ color: [0x15803d, 0x166534, 0x22c55e][i % 3], alpha: 0.7 + Math.random() * 0.2 });
      leaf.rotation = angle + Math.random() * 0.2;
      scene.addChild(leaf);
    }

    const stem = new Graphics();
    stem.rect(plantX - 1, plantY - 14, 2, 14);
    stem.fill({ color: 0x166534 });
    scene.addChild(stem);

    const bookshelfX = width * 0.88;
    const bookshelfY = height * 0.1;
    const shelfW = width * 0.1;
    const shelfH = height * 0.38;
    const shelfBg = new Graphics();
    shelfBg.rect(bookshelfX, bookshelfY, shelfW, shelfH);
    shelfBg.fill({ color: 0x451a03 });
    scene.addChild(shelfBg);

    for (let i = 0; i < 5; i++) {
      const shelfLine = new Graphics();
      shelfLine.rect(bookshelfX, bookshelfY + i * (shelfH / 5), shelfW, 2);
      shelfLine.fill({ color: 0x78350f });
      scene.addChild(shelfLine);

      const bookColors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899, 0x14b8a6, 0x84cc16];
      for (let j = 0; j < 4; j++) {
        const book = new Graphics();
        const bx = bookshelfX + 2 + j * (shelfW / 4);
        const by = bookshelfY + i * (shelfH / 5) + 3;
        const bh = shelfH / 5 - 5;
        book.rect(bx, by, shelfW / 4 - 2, bh);
        book.fill({ color: bookColors[(i + j) % bookColors.length], alpha: 0.6 + Math.random() * 0.3 });
        scene.addChild(book);

        const bookSpine = new Graphics();
        bookSpine.rect(bx, by, 1, bh);
        bookSpine.fill({ color: 0xffffff, alpha: 0.1 });
        scene.addChild(bookSpine);
      }
    }

    const whiteboardX = width * 0.55;
    const whiteboardY = height * 0.05;
    const whiteboardW = width * 0.22;
    const whiteboardH = height * 0.28;
    const whiteboard = new Graphics();
    whiteboard.rect(whiteboardX, whiteboardY, whiteboardW, whiteboardH);
    whiteboard.fill({ color: 0x1e293b });
    whiteboard.stroke({ width: 3, color: 0x475569 });
    scene.addChild(whiteboard);

    const whiteboardLines = new Graphics();
    for (let i = 0; i < 4; i++) {
      const ly = whiteboardY + 25 + i * 30;
      whiteboardLines.rect(whiteboardX + 10, ly, whiteboardW * (0.4 + Math.random() * 0.4), 2);
      whiteboardLines.fill({ color: [0x22d3ee, 0x3b82f6, 0x10b981, 0xf59e0b][i], alpha: 0.3 });
    }
    scene.addChild(whiteboardLines);

    const marker = new Graphics();
    marker.rect(whiteboardX + whiteboardW - 15, whiteboardY + 5, 4, 12);
    marker.fill({ color: 0xef4444 });
    marker.rect(whiteboardX + whiteboardW - 11, whiteboardY + 5, 4, 12);
    marker.fill({ color: 0x3b82f6 });
    scene.addChild(marker);

    return scene;
  }

  createSpeechBubble(text: string, maxWidth: number = 350): Container {
    const container = new Container();

    const textObj = new Text({
      text,
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 13,
        fontFamily: 'monospace',
        wordWrap: true,
        wordWrapWidth: maxWidth - 28,
        lineHeight: 20,
        leading: 2,
      }),
    });

    const pad = 14;
    const bubbleW = Math.min(maxWidth, textObj.width + pad * 2);
    const bubbleH = Math.max(48, textObj.height + pad * 2);

    textObj.x = pad;
    textObj.y = pad;

    const shadow = new Graphics();
    shadow.roundRect(3, 3, bubbleW, bubbleH + 14, 14);
    shadow.fill({ color: 0x000000, alpha: 0.3 });
    container.addChild(shadow);

    const bg = new Graphics();
    bg.roundRect(0, 0, bubbleW, bubbleH + 14, 14);
    drawGradientRect(bg, 0, 0, bubbleW, bubbleH + 14, 0x1e293b, 0x0f172a, 0.95);
    container.addChild(bg);

    const border = new Graphics();
    border.roundRect(0, 0, bubbleW, bubbleH + 14, 14);
    border.stroke({ width: 1.5, color: 0x22d3ee, alpha: 0.4 });
    container.addChild(border);

    const topAccent = new Graphics();
    topAccent.roundRect(0, 0, bubbleW, 3, 3);
    topAccent.fill({ color: 0x22d3ee, alpha: 0.5 });
    container.addChild(topAccent);

    const pointer = new Graphics();
    pointer.moveTo(bubbleW * 0.25, bubbleH + 14);
    pointer.lineTo(bubbleW * 0.33, bubbleH + 24);
    pointer.lineTo(bubbleW * 0.43, bubbleH + 14);
    pointer.closePath();
    pointer.fill({ color: 0x1e293b, alpha: 0.95 });
    container.addChild(pointer);

    const pointerBorder = new Graphics();
    pointerBorder.moveTo(bubbleW * 0.25, bubbleH + 14);
    pointerBorder.lineTo(bubbleW * 0.33, bubbleH + 24);
    pointerBorder.lineTo(bubbleW * 0.43, bubbleH + 14);
    pointerBorder.stroke({ width: 1.5, color: 0x22d3ee, alpha: 0.4 });
    container.addChild(pointerBorder);

    container.addChild(textObj);

    return container;
  }

  createLandmarkSprite(type: LandmarkAsset, label: string): Container {
    const container = new Container();
    const color = LANDMARK_COLORS[type] || 0x64748b;

    const glow = new Graphics();
    drawGlow(glow, 0, 0, 24, color);
    container.addChild(glow);

    const base = new Graphics();
    base.roundRect(-24, -24, 48, 48, 6);
    drawGradientRect(base, -24, -24, 48, 48, color, 0x000000, 0.8);
    container.addChild(base);

    const innerGlow = new Graphics();
    innerGlow.roundRect(-20, -20, 40, 40, 5);
    innerGlow.fill({ color, alpha: 0.12 });
    container.addChild(innerGlow);

    const icon = new Graphics();
    icon.circle(0, -2, 8);
    icon.fill({ color, alpha: 0.9 });
    container.addChild(icon);

    const iconInner = new Graphics();
    iconInner.circle(0, -2, 4);
    iconInner.fill({ color: 0xffffff, alpha: 0.5 });
    container.addChild(iconInner);

    const labelText = new Text({
      text: label.slice(0, 14),
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 9,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    labelText.anchor.set(0.5, 0);
    labelText.y = 28;
    container.addChild(labelText);

    const labelBg = new Graphics();
    labelBg.roundRect(-labelText.width / 2 - 4, 28, labelText.width + 8, 13, 3);
    labelBg.fill({ color: 0x000000, alpha: 0.5 });
    container.addChild(labelBg);
    container.addChild(labelText);

    return container;
  }

  createTechBlock(tech: string, width: number, height: number, color: number): Container {
    const container = new Container();

    const glow = new Graphics();
    drawGlow(glow, width / 2, height / 2, Math.max(width, height) / 2, color);
    container.addChild(glow);

    const block = new Graphics();
    block.roundRect(0, 0, width, height, 6);
    drawGradientRect(block, 0, 0, width, height, color, 0x000000, 0.85);
    container.addChild(block);

    const shine = new Graphics();
    shine.roundRect(2, 2, width - 4, height / 2 - 2, 5);
    shine.fill({ color: 0xffffff, alpha: 0.08 });
    container.addChild(shine);

    const border = new Graphics();
    border.roundRect(0, 0, width, height, 6);
    border.stroke({ width: 1.5, color, alpha: 0.5 });
    container.addChild(border);

    const label = new Text({
      text: tech,
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 10,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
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
        fontSize: 13,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
  }

  createRoomTile(width: number, height: number, color: number, label: string): Container {
    const container = new Container();

    const bg = new Graphics();
    drawGradientRect(bg, 0, 0, width, height, color, 0x000000, 0.7);
    container.addChild(bg);

    const floorTile = new Graphics();
    for (let i = 1; i < 4; i++) {
      floorTile.rect(0, height * (i / 4), width, 1);
      floorTile.fill({ color: 0xffffff, alpha: 0.03 });
    }
    container.addChild(floorTile);

    const border = new Graphics();
    border.rect(0, 0, width, height);
    border.stroke({ width: 2, color, alpha: 0.4 });
    container.addChild(border);

    const borderInner = new Graphics();
    borderInner.rect(3, 3, width - 6, height - 6);
    borderInner.stroke({ width: 1, color: 0xffffff, alpha: 0.05 });
    container.addChild(borderInner);

    const name = new Text({
      text: label,
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 11,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    name.anchor.set(0.5, 0.5);
    name.x = width / 2;
    name.y = height / 2;
    container.addChild(name);

    return container;
  }

  createLaserEffect(startX: number, startY: number, endX: number, endY: number): Container {
    const container = new Container();

    const glow = new Graphics();
    glow.moveTo(startX, startY);
    glow.lineTo(endX, endY);
    glow.stroke({ width: 10, color: 0x22d3ee, alpha: 0.1 });
    container.addChild(glow);

    const laser = new Graphics();
    laser.moveTo(startX, startY);
    laser.lineTo(endX, endY);
    laser.stroke({ width: 2.5, color: 0x22d3ee, alpha: 0.7 });
    container.addChild(laser);

    const core = new Graphics();
    core.moveTo(startX, startY);
    core.lineTo(endX, endY);
    core.stroke({ width: 1, color: 0xffffff, alpha: 0.5 });
    container.addChild(core);

    return container;
  }

  createTerminalScreen(width: number, height: number): Container {
    const container = new Container();

    const bg = new Graphics();
    drawGradientRect(bg, 0, 0, width, height, 0x0a0a0a, 0x050505);
    container.addChild(bg);

    const grid = new Graphics();
    for (let x = 0; x < width; x += 30) {
      grid.rect(x, 0, 1, height);
      grid.fill({ color: 0x22d3ee, alpha: 0.015 });
    }
    for (let y = 0; y < height; y += 30) {
      grid.rect(0, y, width, 1);
      grid.fill({ color: 0x22d3ee, alpha: 0.015 });
    }
    container.addChild(grid);

    const border = new Graphics();
    border.rect(0, 0, width, height);
    border.stroke({ width: 2, color: 0x22d3ee, alpha: 0.25 });
    container.addChild(border);

    return container;
  }

  createClickMarker(x: number, y: number): Container {
    const container = new Container();

    const ring = new Graphics();
    ring.circle(0, 0, 8);
    ring.fill({ color: 0x22d3ee, alpha: 0.2 });
    ring.stroke({ width: 1.5, color: 0x22d3ee, alpha: 0.6 });
    container.addChild(ring);

    for (let i = 1; i <= 2; i++) {
      const outer = new Graphics();
      outer.circle(0, 0, 8 + i * 4);
      outer.fill({ color: 0x22d3ee, alpha: 0.04 });
      container.addChild(outer);
    }

    const pulse = new Graphics();
    pulse.circle(0, 0, 3);
    pulse.fill({ color: 0x22d3ee, alpha: 0.8 });
    container.addChild(pulse);

    container.x = x;
    container.y = y;
    return container;
  }

  createAmbientParticles(width: number, height: number, ticker: Ticker): Container {
    const container = new Container();

    const count = 15;
    const particles: { x: number; y: number; speed: number; size: number; alpha: number; phase: number }[] = [];

    for (let i = 0; i < count; i++) {
      const p = new Graphics();
      const size = 1 + Math.random() * 2;
      const px = Math.random() * width;
      const py = Math.random() * height;
      p.circle(0, 0, size);
      p.fill({ color: 0xffffff, alpha: 0.3 + Math.random() * 0.4 });
      p.x = px;
      p.y = py;
      container.addChild(p);

      particles.push({
        x: px,
        y: py,
        speed: 0.2 + Math.random() * 0.5,
        size,
        alpha: 0.3 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const update = () => {
      const time = Date.now() / 1000;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speed * 0.3;
        p.x += Math.sin(time + p.phase) * 0.2;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const child = container.children[i];
        if (child instanceof Graphics) {
          child.x = p.x;
          child.y = p.y;
          child.alpha = p.alpha + Math.sin(time * 0.5 + p.phase) * 0.15;
        }
      }
    };

    ticker.add(update);

    const cleanup = () => ticker.remove(update);

    container.on('removed', cleanup);

    return container;
  }

  createAvatarIdleAnimation(avatar: Container, ticker: Ticker, amplitude: number = 1.5, speed: number = 1.5): () => void {
    let time = 0;
    const baseY = avatar.y;

    const update = () => {
      time += ticker.deltaMS / 1000;
      avatar.y = baseY + Math.sin(time * speed) * amplitude;
      avatar.rotation = Math.sin(time * speed * 0.8) * 0.03;
    };

    ticker.add(update);
    return () => ticker.remove(update);
  }

  createUrbanSkyline(width: number, height: number, groundY: number): Container {
    const skyline = new Container();

    const sky = new Graphics();
    drawGradientRect(sky, 0, 0, width, groundY, 0x0f172a, 0x1e293b);
    skyline.addChild(sky);

    const moon = new Graphics();
    moon.circle(width * 0.8, height * 0.1, 20);
    moon.fill({ color: 0x94a3b8, alpha: 0.4 });
    skyline.addChild(moon);

    const moonGlow = new Graphics();
    moonGlow.circle(width * 0.8, height * 0.1, 30);
    moonGlow.fill({ color: 0x94a3b8, alpha: 0.08 });
    skyline.addChild(moonGlow);

    const stars = new Graphics();
    for (let i = 0; i < 30; i++) {
      const sx = Math.random() * width;
      const sy = Math.random() * groundY * 0.6;
      stars.circle(sx, sy, 0.5 + Math.random());
      stars.fill({ color: 0xffffff, alpha: 0.2 + Math.random() * 0.5 });
    }
    skyline.addChild(stars);

    const buildings: { x: number; w: number; h: number; color: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const bw = 30 + Math.random() * 50;
      const bh = 40 + Math.random() * 120;
      const bx = i * (width / 18) - bw / 2 + Math.random() * 10;
      const gray = 0x1e293b + Math.round(Math.random() * 0x111111);
      buildings.push({ x: bx, w: bw, h: bh, color: gray });
    }

    buildings.sort((a, b) => a.h - b.h);

    for (const b of buildings) {
      const building = new Graphics();
      building.rect(b.x, groundY - b.h, b.w, b.h);
      building.fill({ color: b.color, alpha: 0.6 + Math.random() * 0.3 });
      skyline.addChild(building);

      const roof = new Graphics();
      building.rect(b.x, groundY - b.h, b.w, 2);
      building.fill({ color: 0xffffff, alpha: 0.05 });
      skyline.addChild(roof);

      for (let wy = 0; wy < b.h - 10; wy += 12) {
        for (let wx = 0; wx < b.w - 6; wx += 10) {
          if (Math.random() > 0.4) {
            const win = new Graphics();
            win.rect(b.x + 4 + wx, groundY - b.h + 4 + wy, 4, 5);
            win.fill({
              color: Math.random() > 0.5 ? 0xfbbf24 : 0x22d3ee,
              alpha: 0.1 + Math.random() * 0.3,
            });
            skyline.addChild(win);
          }
        }
      }
    }

    return skyline;
  }

  createCompanyBuilding(companyName: string, color: number, width: number, height: number): Container {
    const c = new Container();

    const body = new Graphics();
    body.rect(-width / 2, -height, width, height);
    drawGradientRect(body, -width / 2, -height, width, height, color, 0x000000, 0.7);
    c.addChild(body);

    const top = new Graphics();
    top.rect(-width / 2 - 3, -height - 6, width + 6, 8);
    top.fill({ color, alpha: 0.8 });
    c.addChild(top);

    const antenna = new Graphics();
    antenna.rect(-1, -height - 18, 2, 12);
    antenna.fill({ color: 0xffffff, alpha: 0.3 });
    c.addChild(antenna);

    const antennaLight = new Graphics();
    antennaLight.circle(0, -height - 18, 2);
    antennaLight.fill({ color: 0xef4444, alpha: 0.8 });
    c.addChild(antennaLight);

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const win = new Graphics();
        win.rect(-width / 2 + 6 + col * 14, -height + 10 + row * 18, 8, 10);
        win.fill({ color: 0xfbbf24, alpha: 0.2 + Math.random() * 0.3 });
        c.addChild(win);
      }
    }

    const door = new Graphics();
    door.rect(-5, -14, 10, 14);
    door.fill({ color: 0x000000, alpha: 0.4 });
    c.addChild(door);

    const label = new Text({
      text: companyName.slice(0, 10),
      style: new TextStyle({
        fill: 0xffffff,
        fontSize: 8,
        fontFamily: 'monospace',
        fontWeight: 'bold',
      }),
    });
    label.anchor.set(0.5, 0.5);
    label.y = -height / 2;
    c.addChild(label);

    return c;
  }

  createSkillIcon(type: string, size: number = 28): Container {
    const c = new Container();
    const s = size / 28;

    const bg = new Graphics();
    bg.circle(0, 0, size / 2 + 2);
    bg.fill({ color: 0x1e293b, alpha: 0.9 });
    bg.stroke({ width: 1.5, color: 0x22d3ee, alpha: 0.5 });
    c.addChild(bg);

    const glow = new Graphics();
    drawGlow(glow, 0, 0, size / 2, 0x22d3ee);
    c.addChild(glow);

    const icon = new Graphics();

    switch (type) {
      case 'robot':
        icon.roundRect(-5 * s, -6 * s, 10 * s, 10 * s, 2 * s);
        icon.fill({ color: 0x8b5cf6 });
        icon.circle(-3 * s, -2 * s, 1.5 * s);
        icon.fill({ color: 0xffffff });
        icon.circle(3 * s, -2 * s, 1.5 * s);
        icon.fill({ color: 0xffffff });
        icon.rect(-3 * s, 2 * s, 6 * s, 1 * s);
        icon.fill({ color: 0xffffff, alpha: 0.7 });
        break;
      case 'heart':
        icon.moveTo(0, 4 * s);
        icon.lineTo(-6 * s, -1 * s);
        icon.lineTo(-3 * s, -6 * s);
        icon.lineTo(0, -3 * s);
        icon.lineTo(3 * s, -6 * s);
        icon.lineTo(6 * s, -1 * s);
        icon.closePath();
        icon.fill({ color: 0xef4444 });
        break;
      case 'money':
        icon.circle(0, 0, 5 * s);
        icon.fill({ color: 0xf59e0b });
        icon.rect(-2 * s, -3 * s, 4 * s, 6 * s);
        icon.fill({ color: 0xffffff, alpha: 0.8 });
        break;
      case 'shield':
        icon.moveTo(0, -6 * s);
        icon.lineTo(6 * s, -3 * s);
        icon.lineTo(6 * s, 2 * s);
        icon.lineTo(0, 6 * s);
        icon.lineTo(-6 * s, 2 * s);
        icon.lineTo(-6 * s, -3 * s);
        icon.closePath();
        icon.fill({ color: 0x10b981 });
        icon.rect(-2 * s, -1 * s, 4 * s, 5 * s);
        icon.fill({ color: 0xffffff, alpha: 0.6 });
        break;
      case 'database':
        icon.ellipse(0, -3 * s, 5 * s, 2.5 * s);
        icon.fill({ color: 0x3b82f6 });
        icon.rect(-5 * s, -3 * s, 10 * s, 6 * s);
        icon.fill({ color: 0x3b82f6 });
        icon.ellipse(0, 3 * s, 5 * s, 2.5 * s);
        icon.fill({ color: 0x2563eb });
        break;
      case 'cloud':
        icon.ellipse(0, -1 * s, 6 * s, 4 * s);
        icon.fill({ color: 0x64748b });
        icon.ellipse(-3 * s, 1 * s, 4 * s, 3 * s);
        icon.fill({ color: 0x64748b });
        icon.ellipse(3 * s, 1 * s, 4 * s, 3 * s);
        icon.fill({ color: 0x64748b });
        break;
      case 'code':
        icon.rect(-6 * s, -1 * s, 12 * s, 2 * s);
        icon.fill({ color: 0x22d3ee });
        icon.rect(-4 * s, -4 * s, 2 * s, 8 * s);
        icon.fill({ color: 0x22d3ee });
        icon.rect(2 * s, -4 * s, 2 * s, 8 * s);
        icon.fill({ color: 0x22d3ee });
        break;
      case 'ai':
        icon.circle(0, 0, 5 * s);
        icon.fill({ color: 0xec4899 });
        icon.circle(0, -1 * s, 2 * s);
        icon.fill({ color: 0xffffff, alpha: 0.5 });
        icon.rect(-1 * s, 1 * s, 2 * s, 2 * s);
        icon.fill({ color: 0xffffff, alpha: 0.5 });
        break;
      case 'doc':
        icon.roundRect(-4 * s, -6 * s, 8 * s, 12 * s, 1 * s);
        icon.fill({ color: 0x64748b });
        icon.rect(-2 * s, -3 * s, 4 * s, 1 * s);
        icon.fill({ color: 0xffffff, alpha: 0.5 });
        icon.rect(-2 * s, -1 * s, 5 * s, 1 * s);
        icon.fill({ color: 0xffffff, alpha: 0.5 });
        icon.rect(-2 * s, 1 * s, 3 * s, 1 * s);
        icon.fill({ color: 0xffffff, alpha: 0.5 });
        break;
      case 'sync':
        icon.arc(0, 0, 5 * s, 0, Math.PI * 1.5);
        icon.stroke({ width: 2 * s, color: 0x10b981 });
        icon.moveTo(4 * s, -2 * s);
        icon.lineTo(2 * s, -4 * s);
        icon.lineTo(5 * s, -5 * s);
        icon.fill({ color: 0x10b981 });
        break;
      case 'cube':
        icon.rect(-4 * s, -5 * s, 8 * s, 10 * s);
        icon.fill({ color: 0x8b5cf6, alpha: 0.7 });
        icon.rect(-4 * s, -5 * s, 8 * s, 3 * s);
        icon.fill({ color: 0xa78bfa, alpha: 0.5 });
        break;
      case 'cart':
        icon.rect(-5 * s, -2 * s, 10 * s, 6 * s);
        icon.fill({ color: 0x3b82f6 });
        icon.circle(-3 * s, 5 * s, 2 * s);
        icon.fill({ color: 0x64748b });
        icon.circle(3 * s, 5 * s, 2 * s);
        icon.fill({ color: 0x64748b });
        icon.moveTo(-5 * s, -2 * s);
        icon.lineTo(-7 * s, -5 * s);
        icon.stroke({ width: 1.5 * s, color: 0x64748b });
        break;
      default:
        icon.circle(0, 0, 4 * s);
        icon.fill({ color: 0x22d3ee });
        break;
    }

    c.addChild(icon);
    return c;
  }

  createCollectEffect(x: number, y: number, color: number, ticker: Ticker): Container {
    const container = new Container();

    const particleCount = 6;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const speed = 1 + Math.random() * 2;
      const p = new Graphics();
      const size = 2 + Math.random() * 2;
      p.circle(0, 0, size);
      p.fill({ color, alpha: 0.8 });
      container.addChild(p);

      particles.push({
        x: 0, y: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        size,
        alpha: 0.8,
      });
    }

    let lifetime = 30;
    const update = () => {
      lifetime--;
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.05;
        pt.alpha = lifetime / 30;
        const child = container.children[i];
        if (child instanceof Graphics) {
          child.x = pt.x;
          child.y = pt.y;
          child.alpha = pt.alpha;
        }
      }
      if (lifetime <= 0) {
        ticker.remove(update);
        container.destroy({ children: true });
      }
    };

    container.x = x;
    container.y = y;
    ticker.add(update);
    return container;
  }
}

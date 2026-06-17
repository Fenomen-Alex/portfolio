import { Graphics, Container, Text, TextStyle, Ticker, Texture, Rectangle, AnimatedSprite } from 'pixi.js';
import { EngineCore } from './EngineCore';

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

  // sprites.png row height
  static SPRITE_ROW_H = Math.floor(1024 / 4);

  static getSpriteRow0Walk(index: 0 | 1 | 2 | 3): Texture {
    const idleW = Math.floor(1024 * 0.33);
    const walkW = Math.floor((1024 - idleW) / 4);
    return AssetManager.getSubTexture('/images/sprites.png', idleW + index * walkW, 80, walkW, AssetManager.SPRITE_ROW_H);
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

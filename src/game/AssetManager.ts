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

  static getBackgroundTexture(): Texture {
    return EngineCore.getTexture('/images/background.png');
  }

  static getSpriteFrames(): Texture[] {
    const framesData = [
      { x: 11, y: 122, w: 335, h: 524 },
      { x: 366, y: 122, w: 335, h: 524 },
      { x: 701, y: 122, w: 335, h: 524 },
      { x: 1056, y: 122, w: 335, h: 524 }
    ];

    return framesData.map(f => {
      return AssetManager.getSubTexture('/images/sprites.png', f.x, f.y, f.w, f.h);
    });
  }

  createAnimatedPlayer(): AnimatedSprite {
    const anim = new AnimatedSprite({
      textures: AssetManager.getSpriteFrames(),
      autoUpdate: true,
    });
    anim.anchor.set(0.5, 1);
    anim.animationSpeed = 0.12;
    
    const targetH = 75;
    anim.scale.set(targetH / 524); 
    
    anim.play();
    return anim;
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

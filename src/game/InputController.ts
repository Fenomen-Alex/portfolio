export interface InputState {
  isPressed: boolean;
  justPressed: boolean;
}

export class InputController {
  private keys: Set<string> = new Set();
  private justPressedKeys: Set<string> = new Set();
  private _isPointerDown = false;
  private _pointerJustPressed = false;
  private _pointerJustReleased = false;

  private onKeyDown: (e: KeyboardEvent) => void;
  private onKeyUp: (e: KeyboardEvent) => void;
  private onPointerDown: (e: PointerEvent) => void;
  private onPointerUp: (e: PointerEvent) => void;

  constructor(private canvas: HTMLCanvasElement) {
    this.onKeyDown = (e: KeyboardEvent) => {
      if (!this.keys.has(e.code)) {
        this.justPressedKeys.add(e.code);
      }
      this.keys.add(e.code);
    };

    this.onKeyUp = (e: KeyboardEvent) => {
      this.keys.delete(e.code);
    };

    this.onPointerDown = () => {
      this._pointerJustPressed = true;
      this._isPointerDown = true;
    };

    this.onPointerUp = () => {
      this._isPointerDown = false;
      this._pointerJustReleased = true;
    };

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointerup', this.onPointerUp);
  }

  isKeyDown(code: string): boolean {
    return this.keys.has(code);
  }

  wasKeyPressed(code: string): boolean {
    return this.justPressedKeys.has(code);
  }

  get isPointerDown(): boolean {
    return this._isPointerDown;
  }

  get pointerJustPressed(): boolean {
    return this._pointerJustPressed;
  }

  get pointerJustReleased(): boolean {
    return this._pointerJustReleased;
  }

  endFrame(): void {
    this.justPressedKeys.clear();
    this._pointerJustPressed = false;
    this._pointerJustReleased = false;
  }

  destroy(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    this.canvas.removeEventListener('pointerup', this.onPointerUp);
  }
}

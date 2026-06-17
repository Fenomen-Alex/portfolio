import { Component, createSignal, For, Show, onCleanup } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { Mode3RPGEngine } from '../game/Mode3RPGEngine';
import { CareerEra, ProjectDetails } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

type Dir = 'up' | 'down' | 'left' | 'right';

const btnClass = (active: boolean) =>
  `w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center select-none touch-none transition-colors ${
    active
      ? 'bg-cyan-500/40 border-2 border-cyan-400'
      : 'bg-slate-800/80 border border-slate-600/50 active:bg-cyan-500/20'
  }`;

const DirButton: Component<{
  dir: Dir;
  label: string;
  onStart: (dir: Dir) => void;
  onEnd: () => void;
}> = (props) => {
  let interval: ReturnType<typeof setInterval> | undefined;
  const start = (e: PointerEvent) => {
    e.preventDefault();
    props.onStart(props.dir);
    interval = setInterval(() => props.onStart(props.dir), 130);
  };
  const end = () => {
    if (interval) clearInterval(interval);
    interval = undefined;
    props.onEnd();
  };
  onCleanup(() => { if (interval) clearInterval(interval); });

  return (
    <button
      class={btnClass(false)}
      onPointerDown={start}
      onPointerUp={end}
      onPointerLeave={end}
      onPointerCancel={end}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span class="text-lg sm:text-xl text-slate-300 pointer-events-none">{props.label}</span>
    </button>
  );
};

const VirtualJoystick: Component<{
  onMove: (dir: Dir) => void;
}> = (props) => {
  const [active, setActive] = createSignal<Dir | null>(null);

  const onStart = (dir: Dir) => {
    setActive(dir);
    props.onMove(dir);
  };
  const onEnd = () => setActive(null);

  return (
    <div class="absolute bottom-4 left-4 z-30 select-none touch-none">
      <div class="relative w-36 h-36 sm:w-40 sm:h-40">
        <div class="absolute top-0 left-1/2 -translate-x-1/2">
          <DirButton dir="up" label="▲" onStart={onStart} onEnd={onEnd} />
        </div>
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2">
          <DirButton dir="down" label="▼" onStart={onStart} onEnd={onEnd} />
        </div>
        <div class="absolute top-1/2 left-0 -translate-y-1/2">
          <DirButton dir="left" label="◀" onStart={onStart} onEnd={onEnd} />
        </div>
        <div class="absolute top-1/2 right-0 -translate-y-1/2">
          <DirButton dir="right" label="▶" onStart={onStart} onEnd={onEnd} />
        </div>
      </div>
    </div>
  );
};

const DeepDiveRPG: Component = () => {
  const [selected, setSelected] = createSignal<{ project: ProjectDetails; era: CareerEra } | null>(null);
  let rpgRef: Mode3RPGEngine | null = null;

  const onAccess = (era: CareerEra, project: ProjectDetails) => {
    setSelected({ project, era });
  };

  const moveDir = (dir: Dir) => {
    if (!rpgRef) return;
    switch (dir) {
      case 'left': rpgRef.moveLeft(); break;
      case 'right': rpgRef.moveRight(); break;
      case 'up': rpgRef.moveUp(); break;
      case 'down': rpgRef.moveDown(); break;
    }
  };

  const onEngineReady = (e: EngineCore, _canvas: HTMLCanvasElement): (() => void) => {
    const rpg = new Mode3RPGEngine(e, onAccess);
    rpgRef = rpg;
    rpg.start();

    const onKeyDown = (ev: KeyboardEvent) => {
      switch (ev.code) {
        case 'ArrowLeft':
        case 'KeyA':
          rpg.moveLeft();
          break;
        case 'ArrowRight':
        case 'KeyD':
          rpg.moveRight();
          break;
        case 'ArrowUp':
        case 'KeyW':
          rpg.moveUp();
          break;
        case 'ArrowDown':
        case 'KeyS':
          rpg.moveDown();
          break;
        case 'KeyE':
          rpg.interact();
          break;
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      rpgRef = null;
      rpg.stop();
      window.removeEventListener('keydown', onKeyDown);
    };
  };

  return (
    <div class="relative w-full h-full">
      <ViewportContainer onEngineReady={onEngineReady} />

      <div class="absolute bottom-24 left-1/2 -translate-x-1/2 bg-slate-900/80 px-4 py-2 rounded text-[10px] sm:text-xs font-mono text-slate-400 z-10 whitespace-nowrap">
        Click terminals to auto-navigate &bull; WASD / Arrows &bull; Touch D-pad
      </div>

      <VirtualJoystick onMove={moveDir} />

      <Show when={selected()}>
        {(m) => (
          <div class="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
            <div class="bg-slate-800 rounded-lg p-6 w-[min(32rem,calc(100vw-2rem))] max-h-[70vh] overflow-y-auto border border-cyan-700/30">
              <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold font-mono text-cyan-400">{m().era.companyName}</h2>
                <button
                  class="px-3 py-1 bg-red-600 rounded hover:bg-red-700 transition-colors text-sm font-mono"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
              <h3 class="text-sm font-mono text-white mb-1">{m().project.title}</h3>
              <p class="text-xs text-slate-400 font-mono mb-3">
                {m().project.role} | {m().project.duration}
              </p>

              <div class="flex flex-wrap gap-1 mb-3">
                <For each={m().project.techStack}>
                  {(tech) => (
                    <span class="text-[10px] bg-slate-700 px-2 py-0.5 rounded font-mono text-cyan-300 border border-cyan-900/50">
                      {tech}
                    </span>
                  )}
                </For>
              </div>

              <p class="text-xs text-slate-400 font-mono mb-2 italic">{m().era.summary}</p>

              <ul class="text-xs text-slate-300 font-mono list-disc list-inside space-y-1 leading-relaxed">
                <For each={m().project.achievements}>
                  {(a) => <li>{a}</li>}
                </For>
              </ul>
            </div>
          </div>
        )}
      </Show>
    </div>
  );
};

export default DeepDiveRPG;

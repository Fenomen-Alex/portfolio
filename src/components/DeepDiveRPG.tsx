import { Component, createSignal, For, Show } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { Mode3RPGEngine } from '../game/Mode3RPGEngine';
import { CareerEra, ProjectDetails } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

const DeepDiveRPG: Component = () => {
  const [selected, setSelected] = createSignal<{ project: ProjectDetails; era: CareerEra } | null>(null);

  const onAccess = (era: CareerEra, project: ProjectDetails) => {
    setSelected({ project, era });
  };

  const onEngineReady = (e: EngineCore, _canvas: HTMLCanvasElement): (() => void) => {
    const rpg = new Mode3RPGEngine(e, onAccess);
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
      rpg.stop();
      window.removeEventListener('keydown', onKeyDown);
    };
  };

  return (
    <div class="relative w-full h-full">
      <ViewportContainer onEngineReady={onEngineReady} />

      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/80 px-4 py-2 rounded text-xs font-mono text-slate-400 z-10">
        WASD / Arrows to move | E to interact | Click terminals
      </div>

      <Show when={selected()}>
        {(m) => (
          <div class="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
            <div class="bg-slate-800 rounded-lg p-6 max-w-lg mx-4 max-h-[70vh] overflow-y-auto border border-cyan-700/30">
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

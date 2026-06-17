import { Component, createSignal, For, Show } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { Mode3RPGEngine } from '../game/Mode3RPGEngine';
import { CareerEra } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

const DeepDiveRPG: Component = () => {
  const [selectedEra, setSelectedEra] = createSignal<CareerEra | null>(null);

  const onAccess = (era: CareerEra) => {
    setSelectedEra(era);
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
        case 'Space':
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

      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/80 px-4 py-2 rounded text-xs font-mono text-slate-400 z-10">
        WASD / Arrows / Click to move | E to interact
      </div>

      <Show when={selectedEra()}>
        {(era) => (
          <div class="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
            <div class="bg-slate-800 rounded-lg p-6 max-w-lg mx-4 max-h-[70vh] overflow-y-auto">
              <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold font-mono text-cyan-400">{era().companyName}</h2>
                <button
                  class="px-3 py-1 bg-red-600 rounded hover:bg-red-700 transition-colors text-sm font-mono"
                  onClick={() => setSelectedEra(null)}
                >
                  Close
                </button>
              </div>
              <p class="text-sm text-slate-400 mb-1 font-mono">{era().roleTitle}</p>
              <p class="text-xs text-slate-500 mb-3 font-mono">{era().timeframe}</p>
              <div class="flex flex-wrap gap-1 mb-4">
                <For each={era().globalInfrastructure}>
                  {(infra) => (
                    <span class="text-xs bg-slate-700 px-2 py-0.5 rounded font-mono">{infra}</span>
                  )}
                </For>
              </div>
              <For each={era().projects}>
                {(project) => (
                  <div class="mb-4 border-l-2 border-cyan-700 pl-3">
                    <h3 class="font-semibold font-mono text-sm">{project.title}</h3>
                    <p class="text-xs text-slate-300 font-mono">
                      {project.role} | {project.duration}
                    </p>
                    <p class="text-xs text-slate-400 mt-1 font-mono leading-relaxed">
                      {project.achievements.join(' | ')}
                    </p>
                    <div class="flex flex-wrap gap-1 mt-1">
                      <For each={project.techStack}>
                        {(tech) => (
                          <span class="text-[10px] bg-slate-700 px-1.5 py-0.5 rounded font-mono text-slate-400">
                            {tech}
                          </span>
                        )}
                      </For>
                    </div>
                  </div>
                )}
              </For>
            </div>
          </div>
        )}
      </Show>
    </div>
  );
};

export default DeepDiveRPG;

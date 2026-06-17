import { Component, createSignal, For, Show, onCleanup } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { InputController } from '../game/InputController';
import { Mode3RPG } from '../game/Mode3RPG';
import { useGlobalStore } from '../store/GlobalStore';
import { CareerEra } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

const DeepDiveRPG: Component = () => {
  const store = useGlobalStore();
  const [selectedEra, setSelectedEra] = createSignal<CareerEra | null>(null);

  const onTrigger = (era: CareerEra) => {
    setSelectedEra(era);
  };

  const onEngineReady = (e: EngineCore, canvas: HTMLCanvasElement) => {
    const input = new InputController(canvas);
    const rpg = new Mode3RPG(e, input, onTrigger);
    rpg.start();
    onCleanup(() => rpg.stop());
  };

  return (
    <div class="relative w-full h-full">
      <div class="absolute top-2 left-2 bg-slate-900/80 px-3 py-1 rounded text-sm z-10">
        Arrow keys / WASD to move
      </div>

      <ViewportContainer onEngineReady={onEngineReady} />

      <Show when={selectedEra()}>
        {(era) => (
          <div class="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
            <div class="bg-slate-800 rounded-lg p-6 max-w-lg mx-4 max-h-[70vh] overflow-y-auto">
              <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold text-blue-400">{era().employer}</h2>
                <button
                  class="px-3 py-1 bg-red-600 rounded hover:bg-red-700 transition-colors text-sm"
                  onClick={() => setSelectedEra(null)}
                >
                  Close
                </button>
              </div>
              <p class="text-sm text-slate-400 mb-2">{era().timeframe}</p>
              <div class="flex flex-wrap gap-1 mb-4">
                <For each={era().coreCompetencies}>
                  {(skill) => (
                    <span class="text-xs bg-slate-700 px-2 py-0.5 rounded">{skill}</span>
                  )}
                </For>
              </div>
              <For each={era().projects}>
                {(project) => (
                  <div class="mb-4 border-l-2 border-blue-600 pl-3">
                    <h3 class="font-semibold">{project.title}</h3>
                    <p class="text-sm text-slate-300">{project.role}</p>
                    <p class="text-xs text-slate-400 mt-1">{project.narrative}</p>
                    <div class="flex flex-wrap gap-1 mt-1">
                      <For each={project.techStack}>
                        {(tech) => (
                          <span class="text-xs bg-slate-700 px-1.5 py-0.5 rounded text-slate-400">{tech}</span>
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

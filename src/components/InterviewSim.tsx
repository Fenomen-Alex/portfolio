import { Component, createSignal, For, Show } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { Mode2NovelEngine } from '../game/Mode2NovelEngine';
import { CareerEra, ProjectDetails } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

const InterviewSim: Component = () => {
  const [details, setDetails] = createSignal<{ project: ProjectDetails; era: CareerEra } | null>(null);

  const onDisplay = (project: ProjectDetails, era: CareerEra) => {
    setDetails({ project, era });
  };

  const onEngineReady = (e: EngineCore, _canvas: HTMLCanvasElement): (() => void) => {
    const vn = new Mode2NovelEngine(e, onDisplay);
    vn.start();
    return () => vn.stop();
  };

  return (
    <div class="relative w-full h-full">
      <ViewportContainer onEngineReady={onEngineReady} />

      <Show when={details()}>
        {(m) => (
          <div class="absolute top-16 right-3 w-[min(20rem,calc(100vw-1.5rem))] max-h-[60vh] overflow-y-auto z-20 pointer-events-auto">
            <div class="metric-card-item bg-slate-900/95 border border-cyan-700 rounded-lg p-4">
              <h3 class="font-semibold text-sm font-mono text-cyan-400">{m().project.title}</h3>
              <p class="text-xs text-slate-300 font-mono mt-1">
                {m().project.role} | {m().project.duration}
              </p>
              <div class="flex flex-wrap gap-1 mt-2">
                <For each={m().project.techStack}>
                  {(tech) => (
                    <span class="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded font-mono text-cyan-300">
                      {tech}
                    </span>
                  )}
                </For>
              </div>
              <ul class="mt-2 text-xs text-slate-400 font-mono list-disc list-inside leading-relaxed">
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

export default InterviewSim;

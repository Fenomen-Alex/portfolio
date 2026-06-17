import { Component, createSignal, For, Show, onCleanup } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { InputController } from '../game/InputController';
import { Mode2VisualNovel, DialogueChoice } from '../game/Mode2VisualNovel';
import { useGlobalStore } from '../store/GlobalStore';
import { CareerEra, ProjectRecord } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

const InterviewSim: Component = () => {
  const [metrics, setMetrics] = createSignal<{ project: ProjectRecord; era: CareerEra } | null>(null);
  const [choices, setChoices] = createSignal<DialogueChoice[]>([]);
  let vnInstance: Mode2VisualNovel | null = null;

  const onChoice = (project: ProjectRecord, era: CareerEra) => {
    setMetrics({ project, era });
  };

  const onChoicesChange = (newChoices: DialogueChoice[]) => {
    setChoices(newChoices);
  };

  const selectChoice = (choice: DialogueChoice) => {
    setMetrics(null);
    vnInstance?.handleChoice(choice);
  };

  const onEngineReady = (e: EngineCore, canvas: HTMLCanvasElement) => {
    const input = new InputController(canvas);
    const vn = new Mode2VisualNovel(e, input, onChoice, onChoicesChange);
    vn.start();
    vnInstance = vn;
    onCleanup(() => vn.stop());
  };

  return (
    <div class="relative w-full h-full">
      <div class="absolute top-2 left-2 bg-slate-900/80 px-3 py-1 rounded text-sm z-10">
        AI Recruiter
      </div>

      <ViewportContainer onEngineReady={onEngineReady} />

      <Show when={choices().length > 0}>
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-10 flex flex-col gap-2">
          <For each={choices()}>
            {(choice) => (
              <button
                class="dialogue-choice-btn w-full text-left bg-slate-800 hover:bg-slate-700 border border-slate-600 px-4 py-2 rounded text-sm transition-colors"
                onClick={() => selectChoice(choice)}
              >
                {choice.label}
              </button>
            )}
          </For>
        </div>
      </Show>

      <Show when={metrics()}>
        {(m) => (
          <div class="absolute top-14 right-2 w-72 max-h-[60vh] overflow-y-auto z-10">
            <div class="metric-card-item bg-slate-900/90 border border-slate-700 rounded-lg p-3">
              <h3 class="font-semibold text-sm text-blue-400">{m().project.title}</h3>
              <p class="text-xs text-slate-300">{m().project.role} - {m().project.duration}</p>
              <div class="flex flex-wrap gap-1 mt-1">
                <For each={m().project.techStack}>
                  {(tech) => (
                    <span class="text-xs bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">{tech}</span>
                  )}
                </For>
              </div>
              <ul class="mt-1 text-xs text-slate-400 list-disc list-inside">
                <For each={m().project.metrics}>
                  {(metric) => <li>{metric}</li>}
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

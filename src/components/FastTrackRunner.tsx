import { Component, createSignal, For, onCleanup } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { InputController } from '../game/InputController';
import { Mode1Runner } from '../game/Mode1Runner';
import { useGlobalStore } from '../store/GlobalStore';
import { ProjectRecord } from '../store/careerData';
import ViewportContainer from './ViewportContainer';

const FastTrackRunner: Component = () => {
  const store = useGlobalStore();
  const [engine, setEngine] = createSignal<EngineCore | null>(null);
  const [mode, setMode] = createSignal<Mode1Runner | null>(null);
  const [hudXp, setHudXp] = createSignal(0);

  const onEngineReady = (e: EngineCore, canvas: HTMLCanvasElement) => {
    const input = new InputController(canvas);
    const runner = new Mode1Runner(
      e,
      input,
      (project: ProjectRecord) => {
        store.addNotification(`Collided with: ${project.title} (${project.role})`, 'info');
      },
      (score: number) => setHudXp(score),
    );
    runner.start();
    setEngine(e);
    setMode(runner);

    onCleanup(() => runner.stop());
  };

  return (
    <div class="relative w-full h-full">
      <div
        id="hud-xp-display"
        class="absolute top-2 left-2 bg-slate-900/80 px-3 py-1 rounded text-sm z-10"
      >
        XP: {hudXp()}
      </div>

      <div class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/80 px-4 py-2 rounded text-xs z-10 text-slate-400">
        Press SPACE or tap to jump
      </div>

      <div class="absolute top-2 right-2 flex flex-col gap-1 z-10">
        <For each={store.notifications}>
          {(n) => (
            <div class="bg-slate-800 border border-slate-600 px-3 py-2 rounded text-sm max-w-xs animate-pulse">
              {n.message}
            </div>
          )}
        </For>
      </div>

      <ViewportContainer onEngineReady={onEngineReady} />
    </div>
  );
};

export default FastTrackRunner;

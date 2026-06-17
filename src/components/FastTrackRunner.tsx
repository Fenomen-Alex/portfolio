import { Component, createSignal, Show } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { Mode1RunnerEngine } from '../game/Mode1RunnerEngine';
import { CareerEra, ProjectDetails } from '../store/careerData';
import ViewportContainer from './ViewportContainer';
import HUDOverlay from './HUDOverlay';
import { setActiveRoute } from '../App';

const FastTrackRunner: Component = () => {
  const [hudXp, setHudXp] = createSignal(0);
  const [milestone, setMilestone] = createSignal<{ era: CareerEra; project: ProjectDetails } | null>(null);
  const [gameComplete, setGameComplete] = createSignal(false);

  const onEngineReady = (e: EngineCore, canvas: HTMLCanvasElement): (() => void) => {
    const runner = new Mode1RunnerEngine(
      e,
      (era, project) => {
        setMilestone({ era, project });
        setHudXp((prev) => prev + 10);
      },
      (score) => setHudXp(score),
      () => setGameComplete(true),
    );
    runner.start();

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.code === 'Space' || ev.code === 'ArrowUp') {
        ev.preventDefault();
        runner.jump();
      }
    };
    const onPointerDown = () => runner.jump();

    window.addEventListener('keydown', onKeyDown);
    canvas.addEventListener('pointerdown', onPointerDown);

    return () => {
      runner.stop();
      window.removeEventListener('keydown', onKeyDown);
      canvas.removeEventListener('pointerdown', onPointerDown);
    };
  };

  return (
    <div class="relative w-full h-full">
      <HUDOverlay xp={hudXp()} title="Fast Track">
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/80 px-4 py-2 rounded text-xs font-mono text-slate-400 pointer-events-auto">
          SPACE / Tap to jump
        </div>

        <Show when={milestone()}>
          {(m) => (
            <div class="absolute top-16 left-4 bg-slate-900/90 border border-cyan-700 rounded-lg p-4 max-w-sm w-[min(24rem,calc(100vw-2rem))] pointer-events-auto">
              <div class="font-bold text-cyan-400 font-mono text-sm">{m().era.companyName}</div>
              <div class="text-xs text-slate-300 font-mono mt-1">{m().era.roleTitle}</div>
              <div class="text-xs text-slate-400 font-mono mt-1">{m().era.timeframe}</div>
              <div class="text-xs text-slate-400 font-mono mt-2">{m().project.achievements[0]}</div>
            </div>
          )}
        </Show>
      </HUDOverlay>

      <Show when={gameComplete()}>
        <div class="absolute inset-0 flex items-center justify-center bg-black/70 z-50">
          <div class="bg-slate-800 rounded-lg p-8 w-[min(28rem,calc(100vw-2rem))] mx-4 text-center">
            <div class="text-4xl mb-4">🎉</div>
            <h2 class="text-2xl font-bold font-mono text-cyan-400 mb-2">Career Complete!</h2>
            <p class="text-slate-300 font-mono text-sm mb-6">
              You collected all milestones across your career track.
            </p>
            <div class="text-3xl font-mono text-cyan-300 mb-6">{hudXp()} XP</div>
            <button
              class="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-mono text-sm transition-colors"
              onClick={() => setActiveRoute('portal')}
            >
              Back to Menu
            </button>
          </div>
        </div>
      </Show>

      <ViewportContainer onEngineReady={onEngineReady} />
    </div>
  );
};

export default FastTrackRunner;

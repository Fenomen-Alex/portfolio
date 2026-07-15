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
      <HUDOverlay xp={hudXp()} title="Cyber Track // Runner">
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md border border-slate-700/50 px-6 py-2 rounded-full text-xs font-mono text-slate-300 tracking-widest pointer-events-auto uppercase shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          [ SPACE ] or [ TAP ] to jump
        </div>

        <Show when={milestone()}>
          {(m) => (
            <div class="absolute top-20 left-4 bg-slate-900/60 backdrop-blur-xl border border-cyan-500/40 rounded-xl p-5 max-w-sm w-[min(24rem,calc(100vw-2rem))] pointer-events-auto shadow-[0_4px_30px_rgba(34,211,238,0.15)]">
              <div class="font-bold text-cyan-300 font-mono text-sm tracking-wide mb-1 drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]">{m().era.companyName}</div>
              <div class="text-[11px] text-fuchsia-300 font-mono tracking-wider uppercase mb-3 opacity-90">{m().era.roleTitle} // {m().era.timeframe}</div>
              <div class="text-xs text-slate-300 font-sans leading-relaxed border-t border-slate-700/50 pt-3">{m().project.achievements[0]}</div>
            </div>
          )}
        </Show>
      </HUDOverlay>

      <Show when={gameComplete()}>
        <div class="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-50">
          <div class="bg-slate-900/90 border-t-2 border-fuchsia-500 rounded-2xl p-10 w-[min(28rem,calc(100vw-2rem))] mx-4 text-center shadow-[0_10px_40px_rgba(217,70,239,0.2)]">
            <div class="text-5xl mb-6">🏁</div>
            <h2 class="text-3xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-2 tracking-tight">RUN COMPLETE</h2>
            <p class="text-slate-400 font-sans text-sm mb-8 leading-relaxed">
              All milestones acquired. Your career track synchronization is 100%.
            </p>
            <div class="text-4xl font-mono text-cyan-300 mb-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
              {String(hudXp()).padStart(5, '0')} <span class="text-sm text-slate-500">PTS</span>
            </div>
            <button
              class="px-8 py-3 bg-fuchsia-600/20 hover:bg-fuchsia-600/40 border border-fuchsia-500/50 text-fuchsia-200 rounded-full font-mono text-sm tracking-widest transition-all hover:shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:-translate-y-0.5 active:translate-y-0"
              onClick={() => setActiveRoute('portal')}
            >
              RETURN TO NEXUS
            </button>
          </div>
        </div>
      </Show>

      <ViewportContainer onEngineReady={onEngineReady} />
    </div>
  );
};

export default FastTrackRunner;

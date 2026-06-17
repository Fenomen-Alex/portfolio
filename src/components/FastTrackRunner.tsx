import { Component, createSignal } from 'solid-js';
import { EngineCore } from '../game/EngineCore';
import { Mode1RunnerEngine } from '../game/Mode1RunnerEngine';
import { CareerEra, ProjectDetails } from '../store/careerData';
import ViewportContainer from './ViewportContainer';
import HUDOverlay from './HUDOverlay';

const FastTrackRunner: Component = () => {
  const [hudXp, setHudXp] = createSignal(0);
  const [milestone, setMilestone] = createSignal<{ era: CareerEra; project: ProjectDetails } | null>(null);

  const onEngineReady = (e: EngineCore, canvas: HTMLCanvasElement): (() => void) => {
    const runner = new Mode1RunnerEngine(
      e,
      (era, project) => {
        setMilestone({ era, project });
        setHudXp((prev) => prev + 10);
      },
      (score) => setHudXp(score),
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

        {milestone() && (
          <div class="absolute top-16 left-4 bg-slate-900/90 border border-cyan-700 rounded-lg p-4 max-w-sm pointer-events-auto">
            <div class="font-bold text-cyan-400 font-mono text-sm">{milestone()?.era.companyName}</div>
            <div class="text-xs text-slate-300 font-mono mt-1">{milestone()?.era.roleTitle}</div>
            <div class="text-xs text-slate-400 font-mono mt-1">{milestone()?.era.timeframe}</div>
            <div class="text-xs text-slate-400 font-mono mt-2">{milestone()?.project.achievements[0]}</div>
          </div>
        )}
      </HUDOverlay>

      <ViewportContainer onEngineReady={onEngineReady} />
    </div>
  );
};

export default FastTrackRunner;

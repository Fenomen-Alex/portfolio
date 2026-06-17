import { Component, createEffect, createSignal, onCleanup, createUniqueId } from 'solid-js';
import { EngineCore } from '../game/EngineCore';

type Props = {
  onEngineReady: (engine: EngineCore, canvas: HTMLCanvasElement) => void;
};

const ViewportContainer: Component<Props> = (props) => {
  const containerId = createUniqueId();
  const [containerEl, setContainerEl] = createSignal<HTMLElement | null>(null);

  createEffect(() => {
    const el = document.getElementById(containerId);
    if (!el) return;
    setContainerEl(el);
  });

  createEffect(async () => {
    const el = containerEl();
    if (!el) return;

    const canvas = document.createElement('canvas');
    el.appendChild(canvas);

    const engine = new EngineCore();
    await engine.initialize(canvas, el);
    props.onEngineReady(engine, canvas);

    onCleanup(() => {
      engine.destroy();
      canvas.remove();
    });
  });

  return (
    <div
      id={containerId}
      class="w-full h-full relative"
    />
  );
};

export default ViewportContainer;

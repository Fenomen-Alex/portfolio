import { Component, onCleanup, onMount } from 'solid-js';
import { EngineCore } from '../game/EngineCore';

type Props = {
  onEngineReady: (engine: EngineCore, canvas: HTMLCanvasElement) => (() => void) | void;
};

const ViewportContainer: Component<Props> = (props) => {
  let containerEl: HTMLDivElement | undefined;
  let cleanup: (() => void) | undefined;

  onMount(() => {
    const el = containerEl;
    if (!el) return;

    const canvas = document.createElement('canvas');
    el.appendChild(canvas);

    const engine = new EngineCore();
    // eslint-disable-next-line solid/reactivity
    EngineCore.preloadImages().then(() => {
      return engine.boot(canvas, el);
    }).then(() => {
      const ret = props.onEngineReady(engine, canvas);
      if (typeof ret === 'function') {
        cleanup = ret;
      }
    });

    onCleanup(() => {
      if (cleanup) cleanup();
      engine.teardown();
      canvas.remove();
    });
  });

  return <div ref={containerEl} class="w-full h-full relative" />;
};

export default ViewportContainer;

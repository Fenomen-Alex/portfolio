import { Component, For, JSX, Show } from 'solid-js';
import { useGlobalStore } from '../store/GlobalStore';

type Props = {
  xp: number;
  title?: string;
  children?: JSX.Element;
};

const HUDOverlay: Component<Props> = (props) => {
  const store = useGlobalStore();

  return (
    <div class="absolute inset-0 pointer-events-none z-10">
      <div id="hud-metric-panel" class="absolute top-4 left-4 bg-slate-900/40 backdrop-blur-md border-l-2 border-cyan-400 px-4 py-2 rounded-r-lg font-mono flex flex-col items-start justify-center shadow-[0_0_15px_rgba(34,211,238,0.2)]">
        <div class="text-cyan-300 font-bold tracking-widest text-lg drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
          SCORE: {String(props.xp).padStart(5, '0')}
        </div>
        <Show when={props.title}>
          <div class="text-slate-400 text-[10px] tracking-widest uppercase mt-0.5">{props.title}</div>
        </Show>
      </div>

      <Show when={store.notifications.length > 0}>
        <div class="absolute top-4 right-4 flex flex-col gap-2 pointer-events-auto max-w-xs">
          <For each={store.notifications}>
            {(n) => (
              <div class="bg-slate-900/60 backdrop-blur-md border border-fuchsia-500/30 px-4 py-2 rounded shadow-[0_0_10px_rgba(217,70,239,0.15)] text-xs font-mono text-fuchsia-200">
                {n.message}
              </div>
            )}
          </For>
        </div>
      </Show>

      {props.children}
    </div>
  );
};

export default HUDOverlay;

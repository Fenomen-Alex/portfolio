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
    <div class="absolute top-0 left-0 right-0 pointer-events-none z-10">
      <div id="hud-metric-panel" class="inline-block top-2 left-2 bg-slate-900/80 border border-slate-700 px-3 py-1.5 rounded font-mono text-xs m-2">
        <div class="text-cyan-400">
          XP: {props.xp}
        </div>
        <Show when={props.title}>
          <div class="text-slate-400 text-[10px]">{props.title}</div>
        </Show>
      </div>

      <Show when={store.notifications.length > 0}>
        <div class="absolute top-2 right-2 flex flex-col gap-1 pointer-events-auto max-w-xs">
          <For each={store.notifications}>
            {(n) => (
              <div class="bg-slate-800 border border-slate-600 px-3 py-2 rounded text-xs font-mono text-slate-200">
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

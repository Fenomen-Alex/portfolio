import { Component, For } from 'solid-js';

type Route = 'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume';

const NAV_ITEMS: { route: Route; label: string }[] = [
  { route: 'portal', label: 'Menu' },
  { route: 'runner', label: 'Fast Track' },
  { route: 'novel', label: 'Interview' },
  { route: 'rpg', label: 'Deep Dive' },
  { route: 'text-resume', label: 'Resume' },
];

type Props = {
  active: string;
  onNavigate: (route: Route) => void;
};

const NavigationHeader: Component<Props> = (props) => (
  <header class="fixed top-0 left-0 right-0 h-16 bg-slate-900/90 backdrop-blur border-b border-slate-800 flex items-center px-4 space-x-2 z-50 overflow-x-auto">
    <For each={NAV_ITEMS}>
      {(item) => (
        <button
          class={`px-4 py-1.5 rounded text-sm font-mono transition-colors ${
            props.active === item.route
              ? 'bg-cyan-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
          onClick={[props.onNavigate, item.route]}
        >
          {item.label}
        </button>
      )}
    </For>
  </header>
);

export default NavigationHeader;

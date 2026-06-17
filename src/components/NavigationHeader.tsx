import { Component, For, createSignal, Show } from 'solid-js';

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

const NavigationHeader: Component<Props> = (props) => {
  const [open, setOpen] = createSignal(false);

  const navigate = (route: Route) => {
    setOpen(false);
    props.onNavigate(route);
  };

  return (
    <header class="fixed top-0 left-0 right-0 h-16 bg-slate-900/90 backdrop-blur border-b border-slate-800 flex items-center px-4 z-50">
      <span class="text-cyan-400 font-mono font-bold text-sm sm:text-base mr-auto sm:mr-0 truncate">
        {NAV_ITEMS.find((i) => i.route === props.active)?.label || 'Portfolio'}
      </span>

      <nav class="hidden sm:flex items-center space-x-2 ml-auto">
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
      </nav>

      <button
        class="sm:hidden flex flex-col items-center justify-center w-10 h-10 rounded ml-2 hover:bg-slate-800 transition-colors"
        onClick={() => setOpen(!open())}
        aria-label="Toggle navigation menu"
      >
        <span class={`block w-5 h-0.5 bg-slate-300 rounded transition-all duration-200 ${open() ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
        <span class={`block w-5 h-0.5 bg-slate-300 rounded my-[3px] transition-all duration-200 ${open() ? 'opacity-0' : ''}`} />
        <span class={`block w-5 h-0.5 bg-slate-300 rounded transition-all duration-200 ${open() ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
      </button>

      <Show when={open()}>
        <div
          class="fixed inset-0 top-16 z-40 bg-black/50 sm:hidden"
          onClick={() => setOpen(false)}
        />
        <div class="fixed top-16 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-800 sm:hidden shadow-xl">
          <div class="flex flex-col py-2">
            <For each={NAV_ITEMS}>
              {(item) => (
                <button
                  class={`w-full text-left px-6 py-3 font-mono text-sm transition-colors ${
                    props.active === item.route
                      ? 'bg-cyan-600/20 text-cyan-400 border-l-2 border-cyan-400'
                      : 'text-slate-300 hover:bg-slate-800/50'
                  }`}
                  onClick={() => navigate(item.route)}
                >
                  {item.label}
                </button>
              )}
            </For>
          </div>
        </div>
      </Show>
    </header>
  );
};

export default NavigationHeader;

import { Component, For, createSignal, Show } from 'solid-js';

type Route = 'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume';

const NAV_ITEMS: { route: Route; label: string }[] = [
  { route: 'portal', label: 'NEXUS' },
  { route: 'runner', label: 'CYBER TRACK' },
  { route: 'novel', label: 'INTERVIEW' },
  { route: 'rpg', label: 'DEEP DIVE' },
  { route: 'text-resume', label: 'TEXT DB' },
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
    <header class="fixed top-0 left-0 right-0 h-16 bg-slate-950/60 backdrop-blur-md border-b border-cyan-500/30 flex items-center px-6 z-50 shadow-[0_0_20px_rgba(34,211,238,0.1)]">
      <div class="flex items-center">
        <div class="w-3 h-3 bg-fuchsia-500 rounded-full mr-3 shadow-[0_0_10px_rgba(217,70,239,0.8)] animate-pulse" />
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 font-mono font-bold text-sm sm:text-base tracking-widest uppercase">
          SYSTEM_UI // {NAV_ITEMS.find((i) => i.route === props.active)?.label || 'NEXUS'}
        </span>
      </div>

      <nav class="hidden sm:flex items-center space-x-4 ml-auto">
        <For each={NAV_ITEMS}>
          {(item) => (
            <button
              class={`relative px-4 py-1.5 rounded-full text-xs font-mono tracking-widest transition-all overflow-hidden group ${
                props.active === item.route
                  ? 'text-cyan-300'
                  : 'text-slate-400 hover:text-fuchsia-300'
              }`}
              onClick={[props.onNavigate, item.route]}
            >
              {props.active === item.route && (
                <div class="absolute inset-0 bg-cyan-500/20 border border-cyan-400/50 rounded-full pointer-events-none shadow-[0_0_15px_rgba(34,211,238,0.3)]" />
              )}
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
        <div class="fixed top-16 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur border-b border-cyan-500/30 sm:hidden shadow-xl">
          <div class="flex flex-col py-2">
            <For each={NAV_ITEMS}>
              {(item) => (
                <button
                  class={`w-full text-left px-6 py-3 font-mono text-sm transition-colors ${
                    props.active === item.route
                      ? 'bg-cyan-500/10 text-cyan-400 border-l-2 border-cyan-400'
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

import { Component } from 'solid-js';

type Route = 'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume';

type Props = {
  onSelect: (route: Route) => void;
};

const ModeSelector: Component<Props> = (props) => (
  <div class="flex flex-col items-center justify-center h-full space-y-6 px-4">
    <div class="text-center mb-2">
      <h1 class="text-3xl font-bold font-mono text-cyan-400">Select Experience Mode</h1>
      <p class="text-slate-400 text-sm mt-2 font-mono">Choose how you want to explore my career</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full">
      <button
        class="flex flex-col items-center p-6 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-600 rounded-lg transition-all group"
        onClick={() => props.onSelect('runner')}
      >
        <span class="text-2xl mb-2">🏃</span>
        <span class="font-semibold font-mono text-sm">Fast Track</span>
        <span class="text-xs text-slate-400 mt-1">Endless runner</span>
      </button>

      <button
        class="flex flex-col items-center p-6 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-600 rounded-lg transition-all group"
        onClick={() => props.onSelect('novel')}
      >
        <span class="text-2xl mb-2">💬</span>
        <span class="font-semibold font-mono text-sm">Interview</span>
        <span class="text-xs text-slate-400 mt-1">Dialogue sim</span>
      </button>

      <button
        class="flex flex-col items-center p-6 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-600 rounded-lg transition-all group"
        onClick={() => props.onSelect('rpg')}
      >
        <span class="text-2xl mb-2">🗺️</span>
        <span class="font-semibold font-mono text-sm">Deep Dive RPG</span>
        <span class="text-xs text-slate-400 mt-1">Explore the office</span>
      </button>
    </div>

    <button
      class="px-6 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded font-mono text-sm transition-colors"
      onClick={() => props.onSelect('text-resume')}
    >
      Plain Text CV
    </button>
  </div>
);

export default ModeSelector;

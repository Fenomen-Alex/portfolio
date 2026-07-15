import { Component } from 'solid-js';

type Route = 'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume';

type Props = {
  onSelect: (route: Route) => void;
};

const ModeSelector: Component<Props> = (props) => (
  <div class="relative flex flex-col items-center justify-center h-full px-4 overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
    {/* Background ambient light */}
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-4xl max-h-4xl bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />

    <div class="relative z-10 text-center mb-12">
      <h1 class="text-4xl md:text-5xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 tracking-tight drop-shadow-sm mb-4">
        SELECT EXPERIENCE
      </h1>
      <p class="text-cyan-200/60 text-sm font-mono tracking-widest uppercase">
        Initialize exploration protocol
      </p>
    </div>

    <div class="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
      <button
        class="group relative flex flex-col items-center p-8 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 hover:border-cyan-400/80 rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:-translate-y-1 overflow-hidden"
        onClick={() => props.onSelect('runner')}
      >
        <div class="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span class="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">🏃</span>
        <span class="font-bold font-mono text-lg text-slate-200 group-hover:text-cyan-300 transition-colors tracking-wide">CYBER TRACK</span>
        <span class="text-xs text-slate-500 group-hover:text-cyan-200/70 mt-2 font-sans text-center leading-relaxed">High-speed endless runner.<br/>Collect career milestones.</span>
      </button>

      <button
        class="group relative flex flex-col items-center p-8 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 hover:border-fuchsia-400/80 rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,70,239,0.2)] hover:-translate-y-1 overflow-hidden"
        onClick={() => props.onSelect('novel')}
      >
        <div class="absolute inset-0 bg-gradient-to-b from-fuchsia-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span class="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">💬</span>
        <span class="font-bold font-mono text-lg text-slate-200 group-hover:text-fuchsia-300 transition-colors tracking-wide">INTERVIEW SIM</span>
        <span class="text-xs text-slate-500 group-hover:text-fuchsia-200/70 mt-2 font-sans text-center leading-relaxed">Visual novel dialogue.<br/>Answer tech questions.</span>
      </button>

      <button
        class="group relative flex flex-col items-center p-8 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 hover:border-emerald-400/80 rounded-2xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.2)] hover:-translate-y-1 overflow-hidden"
        onClick={() => props.onSelect('rpg')}
      >
        <div class="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span class="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">🗺️</span>
        <span class="font-bold font-mono text-lg text-slate-200 group-hover:text-emerald-300 transition-colors tracking-wide">DEEP DIVE RPG</span>
        <span class="text-xs text-slate-500 group-hover:text-emerald-200/70 mt-2 font-sans text-center leading-relaxed">Top-down office exploration.<br/>Find hidden projects.</span>
      </button>
    </div>

    <button
      class="relative z-10 mt-12 px-8 py-3 bg-transparent hover:bg-slate-800/50 border border-slate-700 hover:border-slate-500 rounded-full font-mono text-sm text-slate-400 hover:text-slate-200 transition-all tracking-widest uppercase"
      onClick={() => props.onSelect('text-resume')}
    >
      View Standard CV
    </button>
  </div>
);

export default ModeSelector;

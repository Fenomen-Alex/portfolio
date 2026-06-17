import { Component, createSignal, Switch, Match } from 'solid-js';
import { GlobalStoreProvider } from './store/GlobalStore';
import NavigationHeader from './components/NavigationHeader';
import ModeSelector from './components/ModeSelector';
import FastTrackRunner from './components/FastTrackRunner';
import InterviewSim from './components/InterviewSim';
import DeepDiveRPG from './components/DeepDiveRPG';
import ResumeModal from './components/ResumeModal';

export const [activeRoute, setActiveRoute] = createSignal<'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume'>('portal');

const App: Component = () => {
  return (
    <GlobalStoreProvider>
      <div class="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-50 font-sans select-none antialiased">
        <NavigationHeader active={activeRoute()} onNavigate={setActiveRoute} />

        <div class="w-full h-full pt-16">
          <Switch>
            <Match when={activeRoute() === 'portal'}>
              <ModeSelector onSelect={setActiveRoute} />
            </Match>
            <Match when={activeRoute() === 'runner'}>
              <FastTrackRunner />
            </Match>
            <Match when={activeRoute() === 'novel'}>
              <InterviewSim />
            </Match>
            <Match when={activeRoute() === 'rpg'}>
              <DeepDiveRPG />
            </Match>
            <Match when={activeRoute() === 'text-resume'}>
              <ResumeModal onClose={() => setActiveRoute('portal')} />
            </Match>
          </Switch>
        </div>
      </div>
    </GlobalStoreProvider>
  );
};

export default App;

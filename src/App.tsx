import { Component, createSignal, Switch, Match } from 'solid-js';
import { GlobalStoreProvider } from './store/GlobalStore';
import NavigationHeader from './components/NavigationHeader';
import ModeSelector from './components/ModeSelector';
import FastTrackRunner from './components/FastTrackRunner';
import InterviewSim from './components/InterviewSim';
import DeepDiveRPG from './components/DeepDiveRPG';
import ResumeModal from './components/ResumeModal';

export const [activeScreen, setActiveScreen] = createSignal<'menu' | 'runner' | 'interview' | 'rpg' | 'resume'>('menu');

const App: Component = () => {
  return (
    <GlobalStoreProvider>
      <div class="relative w-screen h-screen overflow-hidden bg-slate-950 text-slate-50 font-sans select-none">
        <NavigationHeader currentScreen={activeScreen()} onNavigate={setActiveScreen} />
        <main class="w-full h-full pt-16">
          <Switch>
            <Match when={activeScreen() === 'menu'}>
              <ModeSelector onSelect={setActiveScreen} />
            </Match>
            <Match when={activeScreen() === 'runner'}>
              <FastTrackRunner />
            </Match>
            <Match when={activeScreen() === 'interview'}>
              <InterviewSim />
            </Match>
            <Match when={activeScreen() === 'rpg'}>
              <DeepDiveRPG />
            </Match>
            <Match when={activeScreen() === 'resume'}>
              <ResumeModal onClose={() => setActiveScreen('menu')} />
            </Match>
          </Switch>
        </main>
      </div>
    </GlobalStoreProvider>
  );
};

export default App;

const App: Component = () => {
  return (
    <p class="text-4xl text-green-700 text-center py-20">Hello tailwind!</p>
  );
};

export default App;

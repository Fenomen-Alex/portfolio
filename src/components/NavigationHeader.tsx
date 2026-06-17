import { Component } from 'solid-js';

type Props = {
  currentScreen: string;
  onNavigate: (screen: 'menu' | 'runner' | 'interview' | 'rpg' | 'resume') => void;
};

const NavigationHeader: Component<Props> = (props) => (
  <header class="fixed top-0 left-0 right-0 h-16 bg-slate-800 flex items-center px-4 space-x-4">
    <button class="text-white" onClick={[props.onNavigate, 'menu']}>Menu</button>
    <button class="text-white" onClick={[props.onNavigate, 'runner']}>Runner</button>
    <button class="text-white" onClick={[props.onNavigate, 'interview']}>Interview</button>
    <button class="text-white" onClick={[props.onNavigate, 'rpg']}>RPG</button>
    <button class="text-white" onClick={[props.onNavigate, 'resume']}>Resume</button>
  </header>
);

export default NavigationHeader;

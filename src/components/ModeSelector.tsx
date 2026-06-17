import { Component } from 'solid-js';

type Props = {
  onSelect: (screen: 'runner' | 'interview' | 'rpg' | 'resume') => void;
};

const ModeSelector: Component<Props> = (props) => (
  <div class="flex flex-col items-center justify-center h-full space-y-4">
    <button class="px-4 py-2 bg-blue-600 text-white rounded" onClick={[props.onSelect, 'runner']}>Fast Track Runner</button>
    <button class="px-4 py-2 bg-blue-600 text-white rounded" onClick={[props.onSelect, 'interview']}>Interview Simulation</button>
    <button class="px-4 py-2 bg-blue-600 text-white rounded" onClick={[props.onSelect, 'rpg']}>Deep Dive RPG</button>
    <button class="px-4 py-2 bg-blue-600 text-white rounded" onClick={[props.onSelect, 'resume']}>Resume</button>
  </div>
);

export default ModeSelector;

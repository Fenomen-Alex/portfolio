import { createSignal, createContext, useContext, Component, JSX } from 'solid-js';
import { CAREER_DATA_MATRIX } from './careerData';

type Screen = 'menu' | 'runner' | 'interview' | 'rpg' | 'resume';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'milestone';
}

interface GlobalStoreValue {
  careerData: typeof CAREER_DATA_MATRIX;
  notifications: Notification[];
  addNotification: (msg: string, type: Notification['type']) => void;
  dismissNotification: (id: string) => void;
  xp: () => number;
  addXp: (amount: number) => void;
  activeScreen: () => Screen;
  setActiveScreen: (s: Screen) => void;
}

const GlobalStoreContext = createContext<GlobalStoreValue>();

export function GlobalStoreProvider(props: { children: JSX.Element }) {
  const [notifications, setNotifications] = createSignal<Notification[]>([]);
  const [xp, setXp] = createSignal(0);
  const [activeScreen, setActiveScreen] = createSignal<Screen>('menu');

  const addNotification = (message: string, type: Notification['type']) => {
    const id = crypto.randomUUID();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => dismissNotification(id), 4000);
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addXp = (amount: number) => {
    setXp(prev => prev + amount);
  };

  const store: GlobalStoreValue = {
    careerData: CAREER_DATA_MATRIX,
    notifications: notifications(),
    addNotification,
    dismissNotification,
    xp,
    addXp,
    activeScreen,
    setActiveScreen,
  };

  return (
    <GlobalStoreContext.Provider value={store}>
      {props.children}
    </GlobalStoreContext.Provider>
  );
}

export function useGlobalStore(): GlobalStoreValue {
  const ctx = useContext(GlobalStoreContext);
  if (!ctx) throw new Error('useGlobalStore must be used within a GlobalStoreProvider');
  return ctx;
}

import { createSignal, createContext, useContext, JSX } from 'solid-js';
import { STRATEGIC_CAREER_DATA } from './careerData';

type Route = 'portal' | 'runner' | 'novel' | 'rpg' | 'text-resume';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'milestone';
}

interface GlobalStoreValue {
  careerData: typeof STRATEGIC_CAREER_DATA;
  notifications: Notification[];
  addNotification: (msg: string, type: Notification['type']) => void;
  dismissNotification: (id: string) => void;
  xp: () => number;
  addXp: (amount: number) => void;
  activeRoute: () => Route;
  setActiveRoute: (s: Route) => void;
}

const GlobalStoreContext = createContext<GlobalStoreValue>();

export function GlobalStoreProvider(props: { children: JSX.Element }) {
  const [notifications, setNotifications] = createSignal<Notification[]>([]);
  const [xp, setXp] = createSignal(0);
  const [activeRoute, setActiveRoute] = createSignal<Route>('portal');

  const addNotification = (message: string, type: Notification['type']) => {
    const id = crypto.randomUUID();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismissNotification(id), 4000);
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const addXp = (amount: number) => {
    setXp((prev) => prev + amount);
  };

  const store: GlobalStoreValue = {
    careerData: STRATEGIC_CAREER_DATA,
    // eslint-disable-next-line solid/reactivity
    notifications: notifications(),
    addNotification,
    dismissNotification,
    xp,
    addXp,
    activeRoute,
    setActiveRoute,
  };

  return <GlobalStoreContext.Provider value={store}>{props.children}</GlobalStoreContext.Provider>;
}

export function useGlobalStore(): GlobalStoreValue {
  const ctx = useContext(GlobalStoreContext);
  if (!ctx) throw new Error('useGlobalStore must be used within a GlobalStoreProvider');
  return ctx;
}

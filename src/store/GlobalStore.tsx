import { createSignal, createContext, useContext, JSX } from 'solid-js';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'milestone';
}

interface GlobalStoreValue {
  notifications: Notification[];
  addNotification: (msg: string, type: Notification['type']) => void;
  dismissNotification: (id: string) => void;
}

const GlobalStoreContext = createContext<GlobalStoreValue>();

export function GlobalStoreProvider(props: { children: JSX.Element }) {
  const [notifications, setNotifications] = createSignal<Notification[]>([]);

  const addNotification = (message: string, type: Notification['type']) => {
    const id = crypto.randomUUID();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismissNotification(id), 4000);
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const store: GlobalStoreValue = {
    // eslint-disable-next-line solid/reactivity
    notifications: notifications(),
    addNotification,
    dismissNotification,
  };

  return <GlobalStoreContext.Provider value={store}>{props.children}</GlobalStoreContext.Provider>;
}

export function useGlobalStore(): GlobalStoreValue {
  const ctx = useContext(GlobalStoreContext);
  if (!ctx) throw new Error('useGlobalStore must be used within a GlobalStoreProvider');
  return ctx;
}

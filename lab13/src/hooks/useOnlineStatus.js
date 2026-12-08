import { useEffect, useState } from 'react';

// Returns true when the browser is online, false when it is offline.
// Listens to the browser's online/offline events (with cleanup).
// Used in App to show the red "You are offline" banner.
export function useOnlineStatus() {
  const [online, setOnline] = useState(() => navigator.onLine);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  return online;
}

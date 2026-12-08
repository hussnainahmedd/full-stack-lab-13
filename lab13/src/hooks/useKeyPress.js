import { useEffect, useRef } from 'react';

// Calls handler whenever the given key is pressed on the keyboard.
// The handler is kept in a ref, so it is always the latest one without
// re-adding the listener. Used in App: pressing "n" focuses the new-task input.
export function useKeyPress(key, handler) {
  const savedHandler = useRef(handler);

  // Always remember the latest handler (so it never uses old state)
  useEffect(() => {
    savedHandler.current = handler;
  });

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === key && !event.metaKey && !event.ctrlKey && !event.altKey) {
        savedHandler.current(event);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [key]);
}

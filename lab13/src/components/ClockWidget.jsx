import { useEffect, useState } from 'react';

// Shows the current time (hh:mm:ss) and updates every second.
// A fresh new Date() is made on every tick, so the time is never an old value.
function ClockWidget() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    // Cleanup: stop the timer when the widget is removed
    return () => {
      clearInterval(id);
      console.log('Clock stopped');
    };
  }, []);

  return (
    <p className="clock" aria-live="off">
      {now.toLocaleTimeString('en-GB')}
    </p>
  );
}

export default ClockWidget;

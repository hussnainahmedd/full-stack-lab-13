import { useEffect, useRef, useState } from 'react';
import BackToTop from './components/BackToTop';
import ClockWidget from './components/ClockWidget';
import LargeTaskList from './components/LargeTaskList';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import ThemeToggle from './components/ThemeToggle';
import { useTasks } from './context/tasksContext';
import { useKeyPress } from './hooks/useKeyPress';
import { useOnlineStatus } from './hooks/useOnlineStatus';

function App() {
  const { tasks } = useTasks();
  const [showClock, setShowClock] = useState(true);
  const online = useOnlineStatus();

  // The ref for the new-task input: TaskForm uses it, and the "n" shortcut focuses it
  const newTaskInputRef = useRef(null);

  // Press "n" to focus the new-task input (but not while typing in another field)
  useKeyPress('n', () => {
    const active = document.activeElement;
    if (active && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) return;
    newTaskInputRef.current?.focus();
  });

  // Document title: "Planner (n)" where n is the number of unfinished tasks
  const pending = tasks.filter((task) => !task.done).length;
  useEffect(() => {
    document.title = pending === 0 ? 'Planner' : `Planner (${pending})`;
  }, [pending]);

  return (
    <>
      <header className="header">
        <h1>Study Planner</h1>
        <div className="header-actions">
          <ThemeToggle />
        </div>
      </header>

      {!online && <div className="offline-banner">You are offline</div>}

      <main className="main">
        <section className="clock-section">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showClock}
              onChange={(event) => setShowClock(event.target.checked)}
            />
            Show clock
          </label>
          {showClock && <ClockWidget />}
        </section>

        <TaskStats />
        <TaskForm inputRef={newTaskInputRef} />
        <TaskList />
        <LargeTaskList />
      </main>

      <footer className="footer">
        Study Planner — Lab 13: React Hooks, Custom Hooks and Context API
      </footer>

      <BackToTop />
    </>
  );
}

export default App;

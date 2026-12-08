import { useEffect, useMemo, useReducer } from 'react';
import { TasksContext } from './tasksContext';
import { tasksReducer } from './tasksReducer';

const STORAGE_KEY = 'study-planner-tasks';

// Starter tasks, shown only on the very first visit (nothing saved yet)
const SEED_TASKS = [
  { id: 'seed-1', title: 'Read Lab 13 manual', priority: 'high', done: true, createdAt: 1 },
  { id: 'seed-2', title: 'Build the Study Planner', priority: 'high', done: false, createdAt: 2 },
  { id: 'seed-3', title: 'Prepare for the viva', priority: 'medium', done: false, createdAt: 3 },
];

// Lazy initializer: runs once, reads the saved tasks from the browser storage
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : SEED_TASKS;
  } catch {
    return SEED_TASKS; // storage blocked or the saved text is not valid JSON
  }
}

// 3. The provider owns the state (useReducer) and shares it with every component below it
function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, [], loadTasks);

  // Save the tasks every time they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // storage full or blocked: ignore, the app still works
    }
  }, [tasks]);

  // dispatch never changes, so these action functions are created only once
  // and stay stable, which is what React.memo on TaskItem needs.
  // The id and createdAt are made HERE (in the action), never inside the reducer,
  // because a reducer must be pure.
  const actions = useMemo(
    () => ({
      addTask: (title, priority) => {
        const task = {
          id: `task-${Date.now()}`,
          title,
          priority,
          done: false,
          createdAt: Date.now(),
        };
        dispatch({ type: 'add', task });
      },
      toggleTask: (id) => dispatch({ type: 'toggle', id }),
      removeTask: (id) => dispatch({ type: 'remove', id }),
      editTask: (id, title, priority) => dispatch({ type: 'edit', id, title, priority }),
      clearCompleted: () => dispatch({ type: 'clearCompleted' }),
    }),
    [],
  );

  // useMemo keeps the SAME object between renders, so consumers re-render only when tasks really change
  const value = useMemo(() => ({ tasks, ...actions }), [tasks, actions]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export default TasksProvider;

# Study Planner — Lab 13

CS-301L Full Stack Web Development (Lab), Air University, Islamabad.

A React study planner built with function components, Hooks and the Context API only.
No state libraries and no UI libraries. Tasks are managed with useReducer + Context,
saved in localStorage, and the app has a live clock, a 5,000-task useMemo demo,
custom hooks, a light/dark theme and toasts. No API is used in this lab.

## How to run

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Check the reducer by itself:

```bash
node scripts/reducer-check.js
```

## Hooks used

| Hook | File | Purpose |
| --- | --- | --- |
| `useState` | `src/components/*`, `src/hooks/useLocalStorage.js`, `src/hooks/useDebounce.js` | Local component state (form text, clock time, filters, toasts) |
| `useEffect` | `src/App.jsx`, `src/components/ClockWidget.jsx`, `src/components/BackToTop.jsx`, `src/context/*`, `src/hooks/*` | Timers, listeners, document title, saving to localStorage |
| `useRef` | `src/components/TaskForm.jsx`, `src/hooks/useKeyPress.js`, `src/context/ToastProvider.jsx` | Focusing the input, holding the last added title, the latest key handler, toast timers |
| `useMemo` | `src/components/LargeTaskList.jsx`, `src/context/TasksProvider.jsx`, `src/context/ThemeProvider.jsx`, `src/context/ToastProvider.jsx` | Filtering/sorting 5,000 tasks, memoizing context values |
| `useCallback` | `src/context/ThemeProvider.jsx`, `src/context/ToastProvider.jsx` | Stable toggleTheme and showToast / dismiss functions |
| `useReducer` | `src/context/TasksProvider.jsx` | Task state through tasksReducer |
| `useContext` | `src/context/tasksContext.js`, `src/context/themeContext.js`, `src/context/toastContext.js` | Reading the three contexts through useTasks / useTheme / useToast |
| `useLocalStorage` | `src/hooks/useLocalStorage.js` | Like useState, but the value is saved as JSON in localStorage. Used for the theme (ThemeProvider) and for the last priority filter (LargeTaskList). |
| `useDebounce` | `src/hooks/useDebounce.js` | Returns the value after it stops changing for `delay` ms. Used for the search box in LargeTaskList, so filtering waits until typing pauses. |
| `useOnlineStatus` | `src/hooks/useOnlineStatus.js` | Returns true/false from navigator.onLine and the online/offline events. Used in App to show the red "You are offline" banner. |
| `useKeyPress` | `src/hooks/useKeyPress.js` | Calls a handler whenever a given key is pressed. Used in App: pressing "n" focuses the new-task input. |

## Component tree (with providers)

```text
main.jsx
|-- ThemeProvider                  (Context: theme, toggleTheme)
|     |-- ToastProvider            (Context: showToast only)
|           |-- TasksProvider      (Context: tasks + add/toggle/remove/edit/clearCompleted)
|                 |-- App          state: showClock, pending count (for the tab title)
|                       |-- ThemeToggle        (uses useTheme)
|                       |-- ClockWidget        (setInterval + cleanup, prints "Clock stopped")
|                       |-- TaskStats          (uses useTasks; totals calculated)
|                       |-- TaskForm           (uses useTasks; input focused on open + after add)
|                       |-- TaskList           (uses useTasks)
|                       |     |-- TaskItem     (memo; edit form with Save / Cancel)
|                       |-- LargeTaskList      (5,000 tasks, useMemo filter + sort)
|                       |-- BackToTop          (scroll listener + cleanup)
```

## Task 2: why the "Last added" value is a ref and not state

In TaskForm the title of the most recently added task is kept in `lastAddedRef`, a ref, and copied
into state only when a task is added. A ref is the right place because the value only needs to
survive renders — it must not cause a render by itself. If it were state, every change to it would
re-render the form, even though nothing on screen needs the new value until the next add. The
visible "Last added: ..." line is separate state, updated once per add from the ref. Rule of thumb:
state is for values the screen shows and must react to; a ref is for a value the code needs to
remember quietly between renders.

## Task 4: one sentence per hook

- `useLocalStorage(key, initial)` solves repeating localStorage read/write code: it behaves like
  useState but persists the value as JSON; ThemeProvider uses it for the theme and LargeTaskList
  uses it for the last priority filter.
- `useDebounce(value, delay)` solves filtering on every keystroke: it returns the value only after
  it stops changing for `delay` ms; LargeTaskList uses it for the search box and shows
  "Searching..." while the typed and debounced values differ.
- `useOnlineStatus()` solves knowing whether the browser is online: it returns true/false from
  navigator.onLine and the online/offline events; App uses it for the offline banner.
- `useKeyPress(key, handler)` solves keyboard shortcuts without re-adding listeners: it calls the
  latest handler whenever the key is pressed; App uses it so "n" focuses the new-task input.

## Task 5: Highlight-updates experiment (what to observe)

In React DevTools, open the Components tab, turn on "Highlight updates when components render",
then click the theme toggle in the header. What you should see: the header flashes (it reads the
theme), but the TaskItem rows do NOT flash. The theme is an unrelated value for them: TaskItem is
wrapped in React.memo, its props (the task object and the context actions) do not change when the
theme changes, and the context actions are stable because the provider memoizes them. If a
TaskItem did flash, it would mean it received a new prop — for example a handler recreated on
every render — which is exactly what the memoized context value prevents.

## Screenshots

Evidence for every task is in `screenshots/` (`task1.png`, `task2.png`, ...).

## Reflection questions

1. **Why can Hooks not be called inside conditions or loops? What does React rely on?**
   React remembers hooks by the order they are called during a render. If a hook call is skipped
   by a condition or runs a different number of times in a loop, the order changes and React gives
   the wrong saved value to the wrong hook. So every hook must run in the same order on every render.

2. **What is the cleanup function of useEffect, and when does it run? Give an example of a bug
   that appears without it.**
   The cleanup is the function an effect returns; it undoes what the setup did. It runs before the
   effect runs again and when the component is removed. Without clearInterval in the ClockWidget
   cleanup, hiding the clock would leave the timer running and updating state of a removed
   component; without removing a scroll listener, every mount would add another listener.

3. **What is the difference between useRef and useState? When would you choose a ref?**
   useState holds a value the screen shows: changing it re-renders the component. useRef holds a
   value that survives renders without causing one, or a handle to a DOM element. Choose a ref for
   things like timer ids, the last added title, or an input to focus — values the code needs but
   the screen does not need to react to.

4. **When are useMemo and useCallback not worth using? Why does React.memo sometimes not
   prevent a re-render?**
   They are not worth it for cheap work: the comparison itself costs more than re-running a small
   calculation, and useCallback only helps when the function is passed to a memoized child or used
   in a dependency array. React.memo fails when a prop is a new object, array or function on every
   render (for example an inline arrow function), because memo compares by reference and sees a
   different value each time.

5. **When do you prefer useReducer to useState? Why must a reducer be pure?**
   Prefer useReducer when one piece of state has several related updates (add, toggle, remove,
   edit, clear) or when the next state depends on the previous one in a complicated way; it keeps
   all update logic in one place. A reducer must be pure because React may call it more than once
   (for example in StrictMode) and must get the same result; it must never mutate its input, call
   impure code like Date.now(), or produce a different result on the second call.

6. **What is prop drilling, and how does Context solve it? Why do all consumers re-render when
   the context value changes, and how do you limit this?**
   Prop drilling is passing data through many components that do not need it, just to reach a deep
   child. Context lets any component below the provider read the value directly with a hook, so no
   intermediate component carries it. All consumers re-render because React notifies every
   component that read the context when the provider's value changes. To limit it, split contexts
   (theme, toast and tasks are separate here), memoize the value with useMemo so its identity only
   changes when the data changes, and wrap children in React.memo with stable props.

# Full Stack Lab 13 — React Hooks, Custom Hooks and Context API

CS-301L Full Stack Web Development (Lab), Air University, Islamabad. Total 20 marks.

## Folders

- `lab13/` — the graded project: **Study Planner** (Vite + React, JavaScript).
  Tasks are managed with `useReducer` + Context, saved in `localStorage`, with a live
  clock, a 5,000-task `useMemo` demo, custom hooks (`useLocalStorage`, `useDebounce`,
  `useOnlineStatus`, `useKeyPress`), a light/dark theme and toasts. No API is used.
  See `lab13/README.md` for the full write-up and screenshots.
- `lab13-react/` — the manual's reference CourseHub application, kept untouched.

## How to run the graded project

```bash
cd lab13
npm install
npm run dev      # open http://localhost:5173
```

Check the reducer by itself:

```bash
cd lab13
node scripts/reducer-check.js
```

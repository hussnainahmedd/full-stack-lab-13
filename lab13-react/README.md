# Lab 13: CourseHub (CS-301L)

React application for Lab 13: Hooks, custom hooks and the Context API.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`. No internet connection is needed
(the courses are in `src/data/courses.js`). Only `examples/FetchHookDemo.jsx` calls an API.

## Where each hook is used

| Hook | File | Purpose |
| --- | --- | --- |
| `useState` | `App.jsx` | search text, category, sort |
| `useEffect` | `App.jsx`, `context/ThemeProvider.jsx`, hooks | focus + `/` shortcut, `data-theme`, timers, listeners |
| `useRef` | `App.jsx`, `CartMenu.jsx`, `ToastProvider.jsx`, `useInterval.js` | DOM element, timers, latest callback |
| `useMemo` | `App.jsx`, providers | filter + sort, stable context values |
| `useCallback` / `memo` | `CourseGrid.jsx`, `CourseCard.jsx` | cards do not re-render when the cart changes |
| `useReducer` | `context/CartProvider.jsx` | shopping cart |
| `useId` | `components/ui/TextField.jsx`, `SelectField.jsx` | label / input ids |
| `useContext` | `context/*Context.js` | `useTheme`, `useCart`, `useToast` |

## Custom hooks (`src/hooks`)

`useToggle`, `useLocalStorage`, `useDebounce`, `useOnClickOutside`, `useInterval`, `useCountdown`,
`useDocumentTitle`, `usePrevious`, `useWindowSize`, `useFetch`.

## Contexts (`src/context`)

`ThemeProvider` (light/dark, remembered), `CartProvider` (useReducer + localStorage),
`ToastProvider` (notifications). Each has a `xxxContext.js` file with `createContext` and the custom hook.

## Examples (`src/examples`)

One small component for each hook. Render `ExamplesPage` from `main.jsx` to see them all
(see section 1.3 of the Lab 13 manual).

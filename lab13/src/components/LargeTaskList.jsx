import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateTasks } from '../utils/generateTasks';
import Button from './ui/Button';
import Card from './ui/Card';

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

// Generated ONCE at module level, never inside the component:
// a normal variable inside the component would regenerate 5,000 tasks on every render.
const ALL_TASKS = generateTasks(5000);

// The useMemo demo: 5,000 fake tasks with search, priority filter and sort.
// The filtering and sorting run inside useMemo, so they only run again when
// the search text, the filter or the sort changes — not on every render.
function LargeTaskList() {
  const [query, setQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useLocalStorage('planner-last-filter', 'all');
  const [sort, setSort] = useState('title');
  const [darkBackground, setDarkBackground] = useState(false); // unrelated state, for the useMemo proof

  // The search waits until the user stops typing for 300 ms
  const debouncedQuery = useDebounce(query, 300);
  const isSearching = query !== debouncedQuery;

  const { shown, total } = useMemo(() => {
    console.log('filtering...'); // proof: this prints only when the memo runs again
    const text = debouncedQuery.trim().toLowerCase();
    const filtered = ALL_TASKS.filter((task) => {
      const matchesText = text === '' || task.title.toLowerCase().includes(text);
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      return matchesText && matchesPriority;
    });
    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'priority') return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      return a.title.localeCompare(b.title);
    });
    return { shown: sorted.slice(0, 50), total: sorted.length };
  }, [debouncedQuery, priorityFilter, sort]);

  return (
    <Card title="All tasks (5,000-task demo)">
      <div className="filter-bar">
        <label className="field">
          Search tasks
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title..." />
        </label>
        <label className="field">
          Priority
          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <label className="field">
          Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="title">Title</option>
            <option value="priority">Priority</option>
          </select>
        </label>
      </div>

      <p className="muted" aria-live="polite">
        {isSearching ? 'Searching...' : `Showing ${shown.length} of ${total} matches (first 50)`}
      </p>

      <Button variant="secondary" size="sm" onClick={() => setDarkBackground((current) => !current)}>
        Toggle dark background (unrelated state)
      </Button>

      <ul className={`demo-list ${darkBackground ? 'demo-list-dark' : ''}`}>
        {shown.map((task) => (
          <li key={task.id}>
            {task.title} <span className={`tag tag-${task.priority}`}>{task.priority}</span>
          </li>
        ))}
      </ul>
      {total === 0 && <p className="muted">No tasks match your search.</p>}
    </Card>
  );
}

export default LargeTaskList;

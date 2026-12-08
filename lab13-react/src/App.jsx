import { useEffect, useMemo, useRef, useState } from 'react';
import CourseGrid from './components/CourseGrid';
import FilterBar from './components/FilterBar';
import Header from './components/Header';
import SaleBanner from './components/SaleBanner';
import { courses } from './data/courses';
import { useDebounce } from './hooks/useDebounce';
import { filterAndSort } from './utils/courseFilters';

function App() {
  // useState: the values the user controls
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('popular');

  // Custom hook: the filter uses the search text only after the user stops typing for 300 ms
  const debouncedQuery = useDebounce(query, 300);

  // useRef: a handle to the search <input> DOM element
  const searchRef = useRef(null);

  // useEffect: focus the search box when the page opens, and when the user presses "/"
  useEffect(() => {
    searchRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === '/' && document.activeElement !== searchRef.current) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // useMemo: filtering and sorting run again only when one of the three inputs changes
  const visibleCourses = useMemo(
    () => filterAndSort(courses, debouncedQuery, category, sort),
    [debouncedQuery, category, sort],
  );

  const isSearching = query !== debouncedQuery;

  return (
    <>
      <Header />
      <SaleBanner />
      <main className="main">
        <FilterBar
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          searchRef={searchRef}
        />
        <p className="muted" aria-live="polite">
          {isSearching ? 'Searching...' : `Showing ${visibleCourses.length} of ${courses.length} courses`}
        </p>
        <CourseGrid courses={visibleCourses} />
      </main>
    </>
  );
}

export default App;

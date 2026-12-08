import { useEffect, useRef, useState } from 'react';
import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import Button from './ui/Button';
import Card from './ui/Card';

// The form for adding a task. It reads addTask from the context (no props for the data).
// inputRef comes from App so the "n" shortcut can focus this input too.
function TaskForm({ inputRef }) {
  const { addTask } = useTasks();
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  // "Last added" lives in a ref: changing it does NOT re-render the form.
  // It is copied into state only when a task is added, so the text below updates once per add.
  const lastAddedRef = useRef('');
  const [lastAdded, setLastAdded] = useState('');

  // Focus the input when the page opens
  useEffect(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  const handleSubmit = (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    if (title.trim() === '') return; // empty or whitespace-only: do not add
    const text = title.trim();
    addTask(text, priority);
    lastAddedRef.current = text; // store in the ref ...
    setLastAdded(lastAddedRef.current); // ... and copy it to state once, on demand
    showToast(`Added: ${text}`);
    setTitle('');
    setPriority('medium');
    inputRef.current?.focus(); // focus again after adding, ready for the next task
  };

  return (
    <Card title="Add a task">
      <form onSubmit={handleSubmit} className="task-form">
        <label className="field">
          New task
          <input
            ref={inputRef}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What do you need to study?"
          />
        </label>
        <label className="field">
          Priority
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <Button type="submit">Add</Button>
      </form>
      {lastAdded !== '' && (
        <p className="muted">Last added: {lastAdded}</p>
      )}
      <p className="muted">Tip: press &ldquo;n&rdquo; anywhere to focus this input.</p>
    </Card>
  );
}

export default TaskForm;

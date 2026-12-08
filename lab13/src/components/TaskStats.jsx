import { useTasks } from '../context/tasksContext';

// Statistics about the tasks. Everything is CALCULATED while rendering, never stored.
function TaskStats() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const done = tasks.filter((task) => task.done).length;
  const pending = total - done;
  const byPriority = {
    low: tasks.filter((task) => task.priority === 'low').length,
    medium: tasks.filter((task) => task.priority === 'medium').length,
    high: tasks.filter((task) => task.priority === 'high').length,
  };

  return (
    <section className="stats" aria-label="Task statistics">
      <div className="stat">
        <strong>{total}</strong>
        <span>Total</span>
      </div>
      <div className="stat">
        <strong>{done}</strong>
        <span>Done</span>
      </div>
      <div className="stat">
        <strong>{pending}</strong>
        <span>Pending</span>
      </div>
      <div className="stat">
        <strong>{byPriority.high}</strong>
        <span>High priority</span>
      </div>
      <div className="stat">
        <strong>{byPriority.medium}</strong>
        <span>Medium priority</span>
      </div>
      <div className="stat">
        <strong>{byPriority.low}</strong>
        <span>Low priority</span>
      </div>
    </section>
  );
}

export default TaskStats;

import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import Button from './ui/Button';
import Card from './ui/Card';
import TaskItem from './TaskItem';

// The real task list. It reads tasks and the stable actions from the context (no props for the data).
function TaskList() {
  const { tasks, toggleTask, removeTask, editTask, clearCompleted } = useTasks();
  const { showToast } = useToast();

  const completed = tasks.filter((task) => task.done).length;

  const handleClearCompleted = () => {
    clearCompleted();
    showToast('Cleared completed tasks');
  };

  return (
    <Card
      title="My tasks"
      footer={
        <Button variant="secondary" size="sm" disabled={completed === 0} onClick={handleClearCompleted}>
          Clear completed
        </Button>
      }
    >
      {tasks.length === 0 ? (
        <p className="muted">No tasks yet. Add your first task above.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onRemove={removeTask}
              onEdit={editTask}
            />
          ))}
        </ul>
      )}
    </Card>
  );
}

export default TaskList;

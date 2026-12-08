import { memo, useState } from 'react';
import { useToast } from '../context/toastContext';
import Button from './ui/Button';

// memo: React skips re-rendering this item when its props are the same as last time.
// The handlers (onToggle, onRemove, onEdit) come from the context and never change,
// so toggling one task does not re-render the other items.
const TaskItem = memo(function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editPriority, setEditPriority] = useState(task.priority);

  const handleToggle = () => {
    onToggle(task.id);
    showToast(task.done ? `Reopened: ${task.title}` : `Completed: ${task.title}`);
  };

  const handleDelete = () => {
    onRemove(task.id);
    showToast(`Deleted: ${task.title}`);
  };

  const handleSave = (event) => {
    event.preventDefault();
    if (editTitle.trim() === '') return;
    onEdit(task.id, editTitle.trim(), editPriority);
    showToast(`Updated: ${editTitle.trim()}`);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditPriority(task.priority);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="task-item">
        <form onSubmit={handleSave} className="task-form">
          <input
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            placeholder="Task title"
          />
          <select value={editPriority} onChange={(event) => setEditPriority(event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <Button type="submit" size="sm">
            Save
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={handleCancel}>
            Cancel
          </Button>
        </form>
      </li>
    );
  }

  return (
    <li className="task-item">
      <label className="task-label">
        <input type="checkbox" checked={task.done} onChange={handleToggle} />
        <span className={task.done ? 'done' : ''}>{task.title}</span>
      </label>
      <span className={`tag tag-${task.priority}`}>{task.priority}</span>
      <Button variant="secondary" size="sm" onClick={() => setIsEditing(true)}>
        Edit
      </Button>
      <Button variant="danger" size="sm" onClick={handleDelete}>
        Delete
      </Button>
    </li>
  );
});

export default TaskItem;

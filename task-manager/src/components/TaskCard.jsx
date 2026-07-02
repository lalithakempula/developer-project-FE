import { formatTaskDate } from "../utils/tasks.js";

function TaskCard({ task, onToggleStatus, onDeleteTask }) {
  return (
    <article className={`task-card ${task.completed ? "completed" : ""}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleStatus(task.id)}
          aria-label={`Mark ${task.title} as ${task.completed ? "pending" : "complete"}`}
        />
      </label>

      <div className="task-main">
        <h3>{task.title}</h3>
        <p>{formatTaskDate(task.createdAt)}</p>
      </div>

      <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
      <span className={`status ${task.completed ? "done" : "pending"}`}>
        {task.completed ? "Completed" : "Pending"}
      </span>

      <div className="task-actions">
        <button type="button" className="complete-action" onClick={() => onToggleStatus(task.id)}>
          OK
        </button>
        <button type="button" className="delete-action" onClick={() => onDeleteTask(task.id)}>
          X
        </button>
      </div>
    </article>
  );
}

export default TaskCard;

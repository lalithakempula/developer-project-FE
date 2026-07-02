import EmptyState from "./EmptyState.jsx";
import TaskCard from "./TaskCard.jsx";

function TaskList({ tasks, onToggleStatus, onDeleteTask }) {
  return (
    <section className="panel task-list-panel">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;

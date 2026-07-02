import DashboardStats from "../components/DashboardStats.jsx";
import TaskList from "../components/TaskList.jsx";

function Tasks({ tasks, visibleTasks, onToggleStatus, onDeleteTask }) {
  return (
    <main className="app-shell">
      <DashboardStats tasks={tasks} />
      <TaskList
        tasks={visibleTasks}
        onToggleStatus={onToggleStatus}
        onDeleteTask={onDeleteTask}
      />
    </main>
  );
}

export default Tasks;

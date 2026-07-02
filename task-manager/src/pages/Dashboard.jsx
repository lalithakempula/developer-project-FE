import DashboardStats from "../components/DashboardStats.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";

function Dashboard({ tasks, visibleTasks, onAddTask, onToggleStatus, onDeleteTask }) {
  return (
    <main className="app-shell">
      <DashboardStats tasks={tasks} />
      <TaskForm onAddTask={onAddTask} compact />
      <TaskList
        tasks={visibleTasks}
        onToggleStatus={onToggleStatus}
        onDeleteTask={onDeleteTask}
      />
      <footer>@ 2026 Task Manager. All rights reserved.</footer>
    </main>
  );
}

export default Dashboard;

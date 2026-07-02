import TaskForm from "../components/TaskForm.jsx";

function AddTask({ onAddTask }) {
  return (
    <main className="app-shell narrow">
      <TaskForm onAddTask={onAddTask} />
    </main>
  );
}

export default AddTask;

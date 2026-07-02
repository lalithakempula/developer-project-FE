import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import Tasks from "./pages/Tasks.jsx";
import AddTask from "./pages/AddTask.jsx";
import { createTask, defaultTasks, getStoredTasks, saveTasks } from "./utils/tasks.js";
import { validateTaskTitle } from "./utils/validation.js";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("isLoggedIn") === "true"
  );
  const [tasks, setTasks] = useState(getStoredTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (!localStorage.getItem("tasks")) {
      saveTasks(defaultTasks);
      setTasks(defaultTasks);
    }
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "completed" && task.completed) ||
        (filter === "pending" && !task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, searchTerm, filter]);

  const login = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  const addTask = ({ title, priority }) => {
    const validation = validateTaskTitle(title, tasks);
    if (!validation.success) {
      return validation.error;
    }

    setTasks((currentTasks) => [createTask(title.trim(), priority), ...currentTasks]);
    return "";
  };

  const toggleTaskStatus = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  };

  return (
    <>
      {isLoggedIn && (
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filter={filter}
          onFilterChange={setFilter}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((value) => !value)}
          onLogout={logout}
        />
      )}

      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login onLogin={login} />
          }
        />
        <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} />}>
          <Route
            path="/dashboard"
            element={
              <Dashboard
                tasks={tasks}
                visibleTasks={visibleTasks}
                onAddTask={addTask}
                onToggleStatus={toggleTaskStatus}
                onDeleteTask={deleteTask}
              />
            }
          />
          <Route
            path="/tasks"
            element={
              <Tasks
                tasks={tasks}
                visibleTasks={visibleTasks}
                onToggleStatus={toggleTaskStatus}
                onDeleteTask={deleteTask}
              />
            }
          />
          <Route path="/add-task" element={<AddTask onAddTask={addTask} />} />
        </Route>
        <Route path="*" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </>
  );
}

export default App;

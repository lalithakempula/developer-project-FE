import { useState } from "react";

function TaskForm({ onAddTask, compact = false }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccessMessage("");

    if (!priority) {
      setError("Please select a priority");
      return;
    }

    const validationError = onAddTask({ title, priority });

    if (validationError) {
      setError(validationError);
      return;
    }

    setTitle("");
    setPriority("");
    setError("");
    setSuccessMessage("Task added successfully");
  };

  return (
    <section className={`panel add-panel ${compact ? "compact" : ""}`}>
      <h2>Add New Task</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength="100"
        />

        <div className="form-row">
          <select
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-label="Select priority"
          >
            <option value="">Select Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <button type="submit">+ Add Task</button>
        </div>

        {error && <p className="form-message error">{error}</p>}
        {successMessage && <p className="form-message success">{successMessage}</p>}
      </form>
    </section>
  );
}

export default TaskForm;

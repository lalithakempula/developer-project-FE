const taskKey = "tasks";

export const defaultTasks = [
  {
    id: "task-1",
    title: "Complete React project",
    priority: "High",
    completed: false,
    createdAt: "2026-06-28T09:30:00.000Z"
  },
  {
    id: "task-2",
    title: "Study JavaScript concepts",
    priority: "Medium",
    completed: false,
    createdAt: "2026-06-27T11:15:00.000Z"
  },
  {
    id: "task-3",
    title: "Review CSS layouts",
    priority: "Low",
    completed: true,
    createdAt: "2026-06-26T14:20:00.000Z"
  },
  {
    id: "task-4",
    title: "Read a book",
    priority: "Low",
    completed: false,
    createdAt: "2026-06-25T16:10:00.000Z"
  },
  {
    id: "task-5",
    title: "Prepare for interview",
    priority: "High",
    completed: false,
    createdAt: "2026-06-24T10:40:00.000Z"
  },
  {
    id: "task-6",
    title: "Buy groceries",
    priority: "Medium",
    completed: false,
    createdAt: "2026-06-23T18:00:00.000Z"
  },
  {
    id: "task-7",
    title: "Practice React Router",
    priority: "High",
    completed: true,
    createdAt: "2026-06-22T13:45:00.000Z"
  },
  {
    id: "task-8",
    title: "Revise Zod validation",
    priority: "Medium",
    completed: true,
    createdAt: "2026-06-21T08:25:00.000Z"
  },
  {
    id: "task-9",
    title: "Clean project folder",
    priority: "Low",
    completed: true,
    createdAt: "2026-06-20T12:35:00.000Z"
  },
  {
    id: "task-10",
    title: "Update README file",
    priority: "Medium",
    completed: true,
    createdAt: "2026-06-19T15:50:00.000Z"
  },
  {
    id: "task-11",
    title: "Check mobile design",
    priority: "High",
    completed: true,
    createdAt: "2026-06-18T17:05:00.000Z"
  },
  {
    id: "task-12",
    title: "Submit assignment link",
    priority: "Medium",
    completed: false,
    createdAt: "2026-06-17T09:05:00.000Z"
  }
];

export function getStoredTasks() {
  const storedTasks = localStorage.getItem(taskKey);
  if (!storedTasks) {
    return defaultTasks;
  }

  try {
    return JSON.parse(storedTasks);
  } catch {
    return defaultTasks;
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(taskKey, JSON.stringify(tasks));
}

export function createTask(title, priority) {
  return {
    id: crypto.randomUUID(),
    title,
    priority,
    completed: false,
    createdAt: new Date().toISOString()
  };
}

export function formatTaskDate(dateValue) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(dateValue));
}

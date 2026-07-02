import { z } from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title cannot be empty")
    .min(3, "Task title must be at least 3 characters")
    .max(100, "Task title cannot exceed 100 characters")
});

export function validateTaskTitle(title, tasks) {
  const result = taskSchema.safeParse({ title });

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0].message
    };
  }

  const duplicateTask = tasks.some(
    (task) => task.title.toLowerCase() === title.trim().toLowerCase()
  );

  if (duplicateTask) {
    return {
      success: false,
      error: "Task already exists"
    };
  }

  return {
    success: true,
    error: ""
  };
}

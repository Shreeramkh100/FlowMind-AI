export const TaskStatusEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  BLOCKED: "blocked",
  DONE: "done",
} as const;

// Derive TaskStatus type
export type TaskStatus = (typeof TaskStatusEnum)[keyof typeof TaskStatusEnum];

export const AvailableTaskStatuses: TaskStatus[] = Object.values(TaskStatusEnum);

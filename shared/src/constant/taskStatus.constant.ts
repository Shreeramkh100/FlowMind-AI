export const TaskStatusEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONE: "done",
} as const;

// Derive TaskStatus type
export type TaskStatus = (typeof TaskStatusEnum)[keyof typeof TaskStatusEnum];

export const AvailableTaskStatuses: TaskStatus[] = Object.values(TaskStatusEnum);

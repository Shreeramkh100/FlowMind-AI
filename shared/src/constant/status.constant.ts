export const StatusEnum = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  BLOCKED: "blocked",
  DONE: "done",
} as const;

// Derive Status type
export type Status = (typeof StatusEnum)[keyof typeof StatusEnum];

export const AvailableStatuses: Status[] = Object.values(StatusEnum);

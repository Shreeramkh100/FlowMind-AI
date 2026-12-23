import mongoose from "mongoose";
import Task from "../../../../models/task.models.js";
import Subtask from "../../../../models/subtask.models.js";
import { TaskStatusEnum, type TaskStatus } from "@flowmind/shared";

const updateTaskStatus = async (taskId: string) => {
  const taskObjectId = new mongoose.Types.ObjectId(taskId);

  const subtasks = await Subtask.find({ task: taskObjectId }).select("status").lean();

  const statuses = subtasks.map((subtask) => subtask.status);

  let status: TaskStatus = TaskStatusEnum.TODO;

  if (statuses.length === 0 || statuses.every((status) => status === TaskStatusEnum.TODO)) {
    status = TaskStatusEnum.TODO;
  } else if (statuses.every((status) => status === TaskStatusEnum.DONE)) {
    status = TaskStatusEnum.DONE;
  } else if (statuses.includes(TaskStatusEnum.BLOCKED)) {
    status = TaskStatusEnum.BLOCKED;
  } else {
    status = TaskStatusEnum.IN_PROGRESS;
  }

  await Task.findByIdAndUpdate(taskObjectId, { status });
};

export { updateTaskStatus };

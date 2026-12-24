import mongoose from "mongoose";
import Task from "../../../models/task.models.js";
import Subtask from "../../../models/subtask.models.js";
import { calculateStatus } from "../../../utils/calculateStatus.utils.js";

const updateTaskStatus = async (taskId: mongoose.Types.ObjectId) => {
  const subtasks = await Subtask.find({ task: taskId }).select("status").lean();

  const statuses = subtasks.map((subtask) => subtask.status);

  const taskStatus = calculateStatus(statuses);

  await Task.findByIdAndUpdate(taskId, { status: taskStatus });
};

export { updateTaskStatus };

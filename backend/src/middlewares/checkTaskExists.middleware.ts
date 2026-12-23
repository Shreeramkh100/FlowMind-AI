import mongoose from "mongoose";
import ApiError from "../utils/apiError.utils.js";
import Task from "../models/task.models.js";
import asyncHandler from "../utils/asyncHandler.utils.js";

const checkTaskExists = asyncHandler(async (req, res, next) => {
  const { projectId, taskId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const taskObjectId = new mongoose.Types.ObjectId(taskId);

  const task = await Task.exists({
    _id: taskObjectId,
    project: projectObjectId,
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  next();
});

export default checkTaskExists;

import mongoose from "mongoose";
import asyncHandler from "../../../../utils/asyncHandler.utils.js";
import ApiResponse from "../../../../utils/apiResponse.utils.js";
import ApiError from "../../../../utils/apiError.utils.js";
import Subtask from "../../../../models/subtask.models.js";
import ProjectMember from "../../../../models/projectMember.models.js";
import { StatusEnum } from "@flowmind/shared";
import { updateTaskStatus } from "../task.services.js";

const getAllSubTasks = asyncHandler(async (req, res) => {
  const { taskId } = req.params;

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  const taskObjectId = new mongoose.Types.ObjectId(taskId);

  const data = await Subtask.aggregate([
    {
      $match: {
        task: taskObjectId,
      },
    },
    {
      $project: {
        task: 0,
        __v: 0,
      },
    },
  ]);

  return res.status(200).json(new ApiResponse(200, "Subtasks fetched successfully", data));
});

const createSubtask = asyncHandler(async (req, res) => {
  const user = req.user;
  const { name, description, assignedTo } = req.body;
  const { taskId, projectId } = req.params;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const taskObjectId = new mongoose.Types.ObjectId(taskId);
  const assignedToObjectId = assignedTo ? new mongoose.Types.ObjectId(assignedTo) : null;

  if (assignedToObjectId) {
    const isProjectMember = await ProjectMember.exists({
      user: assignedToObjectId,
      project: projectObjectId,
    });

    if (!isProjectMember) {
      throw new ApiError(400, "Assignee is not a project member");
    }
  }

  await Subtask.create({
    task: taskObjectId,
    name: name,
    description: description,
    status: StatusEnum.TODO,
    createdBy: user._id,
    assignedTo: assignedToObjectId,
    assignedBy: assignedToObjectId ? user._id : null,
  });

  // Recalculate the parent task status based on its subtasks
  await updateTaskStatus(taskObjectId);

  return res.status(201).json(new ApiResponse(201, "Subtask created successfully"));
});

const getSubtask = asyncHandler(async (req, res) => {
  const { taskId, subtaskId } = req.params;

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }
  if (typeof subtaskId !== "string") {
    throw new ApiError(400, "Invalid subtask ID");
  }

  const taskObjectId = new mongoose.Types.ObjectId(taskId);
  const subtaskObjectId = new mongoose.Types.ObjectId(subtaskId);

  const data = await Subtask.aggregate([
    {
      $match: {
        task: taskObjectId,
        _id: subtaskObjectId,
      },
    },
    {
      $project: {
        task: 0,
        __v: 0,
      },
    },
  ]);

  if (data.length === 0) {
    throw new ApiError(404, "Subtask not found");
  }

  return res.status(200).json(new ApiResponse(200, "Subtask fetched successfully", data));
});

const updateSubtask = asyncHandler(async (req, res) => {
  const user = req.user;
  // const { name, description, status, assignedTo } = req.body;
  const updates = { ...req.body }; //Recieves only values sent from UI
  const { projectId, taskId, subtaskId } = req.params;
  const shouldUpdateTaskStatus = updates.status !== undefined;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }
  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }
  if (typeof subtaskId !== "string") {
    throw new ApiError(400, "Invalid subtask ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const taskObjectId = new mongoose.Types.ObjectId(taskId);
  const subtaskObjectId = new mongoose.Types.ObjectId(subtaskId);

  if (updates.assignedTo !== undefined) {
    const assignedToObjectId = updates.assignedTo ? new mongoose.Types.ObjectId(updates.assignedTo) : null;

    if (assignedToObjectId) {
      const isProjectMember = await ProjectMember.exists({
        user: assignedToObjectId,
        project: projectObjectId,
      });

      if (!isProjectMember) {
        throw new ApiError(400, "Assignee is not a project member");
      }
    }

    updates.assignedTo = assignedToObjectId;
    updates.assignedBy = assignedToObjectId ? user._id : null;
  }

  const subtask = await Subtask.findOneAndUpdate(
    { _id: subtaskObjectId, task: taskObjectId },
    { $set: updates },
    { returnDocument: "after", runValidators: true },
  );

  if (!subtask) {
    throw new ApiError(404, "Subtask not found");
  }

  // Recalculate the parent task status based on its subtasks
  if (shouldUpdateTaskStatus) {
    await updateTaskStatus(taskObjectId);
  }

  return res.status(200).json(new ApiResponse(200, "Subtask updated successfully"));
});

const deleteSubtask = asyncHandler(async (req, res) => {
  const { taskId, subtaskId } = req.params;

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }
  if (typeof subtaskId !== "string") {
    throw new ApiError(400, "Invalid subtask ID");
  }

  const taskObjectId = new mongoose.Types.ObjectId(taskId);
  const subtaskObjectId = new mongoose.Types.ObjectId(subtaskId);

  const subtask = await Subtask.findOneAndDelete({
    _id: subtaskObjectId,
    task: taskObjectId,
  });

  if (!subtask) {
    throw new ApiError(404, "Subtask not found");
  }

  // Recalculate the parent task status based on its subtasks
  await updateTaskStatus(taskObjectId);

  return res.status(200).json(new ApiResponse(200, "Subtask deleted successfully"));
});

export { getAllSubTasks, createSubtask, getSubtask, updateSubtask, deleteSubtask };

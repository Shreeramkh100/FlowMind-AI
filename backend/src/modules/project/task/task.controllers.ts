import mongoose from "mongoose";
import asyncHandler from "../../../utils/asyncHandler.utils.js";
import ApiResponse from "../../../utils/apiResponse.utils.js";
import ApiError from "../../../utils/apiError.utils.js";
import Task from "../../../models/task.models.js";
import Subtask from "../../../models/subtask.models.js";
import ProjectMember from "../../../models/projectMember.models.js";
import { StatusEnum } from "@flowmind/shared";

const getAllTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  const data = await Task.aggregate([
    {
      $match: {
        project: projectObjectId,
      },
    },
    {
      $project: {
        project: 0,
        __v: 0,
      },
    },
  ]);

  return res.status(200).json(new ApiResponse(200, "Tasks fetched successfully", data));
});

const createTask = asyncHandler(async (req, res) => {
  const user = req.user;
  const { name, description, assignedTo } = req.body;
  const { projectId } = req.params;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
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

  await Task.create({
    project: projectObjectId,
    name: name,
    description: description,
    status: StatusEnum.TODO,
    createdBy: user._id,
    assignedTo: assignedToObjectId,
    assignedBy: assignedToObjectId ? user._id : null,
  });

  return res.status(201).json(new ApiResponse(201, "Task created successfully"));
});

const getTask = asyncHandler(async (req, res) => {
  const { projectId, taskId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }
  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const taskObjectId = new mongoose.Types.ObjectId(taskId);

  const data = await Task.aggregate([
    {
      $match: {
        project: projectObjectId,
        _id: taskObjectId,
      },
    },
    {
      $project: {
        project: 0,
        __v: 0,
      },
    },
  ]);

  if (data.length === 0) {
    throw new ApiError(404, "Task not found");
  }

  return res.status(200).json(new ApiResponse(200, "Task fetched successfully", data));
});

//TODO: Implement Attachments
const updateTask = asyncHandler(async (req, res) => {
  const user = req.user;
  // const { name, description,assignedTo } = req.body;
  const updates = { ...req.body }; //Recieves only values sent from UI
  const { projectId, taskId } = req.params;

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

  const task = await Task.findOneAndUpdate(
    { _id: taskObjectId, project: projectObjectId },
    { $set: updates },
    { returnDocument: "after", runValidators: true },
  );

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  return res.status(200).json(new ApiResponse(200, "Task updated successfully"));
});

const deleteTaskandSubtasks = asyncHandler(async (req, res) => {
  const { projectId, taskId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const taskObjectId = new mongoose.Types.ObjectId(taskId);

  const task = await Task.findOneAndDelete({
    _id: taskObjectId,
    project: projectObjectId,
  });

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  // Delete all subtasks belonging to this task
  await Subtask.deleteMany({ task: taskObjectId });

  return res.status(200).json(new ApiResponse(200, "Task and subtasks deleted successfully"));
});

export { getAllTasks, createTask, getTask, updateTask, deleteTaskandSubtasks };

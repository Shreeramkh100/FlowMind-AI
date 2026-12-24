import mongoose from "mongoose";
import asyncHandler from "../../../utils/asyncHandler.utils.js";
import ApiResponse from "../../../utils/apiResponse.utils.js";
import ApiError from "../../../utils/apiError.utils.js";
import Task from "../../../models/task.models.js";
import Subtask from "../../../models/subtask.models.js";
import ProjectMember from "../../../models/projectMember.models.js";
import { StatusEnum } from "@flowmind/shared";
import { updateProjectStatus } from "../project.services.js";

const getAllTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  const data = await Task.find({ project: projectObjectId }).select("-project -__v").lean();

  return res
    .status(200)
    .json(new ApiResponse(200, data.length === 0 ? "No tasks found" : "Tasks fetched successfully", data));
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

  // Recalculate the parent project status based on its tasks
  await updateProjectStatus(projectObjectId);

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

  const data = await Task.findOne({
    _id: taskObjectId,
    project: projectObjectId,
  })
    .select("-project -__v")
    .lean();

  if (!data) {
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

const deleteTaskSubtasks = asyncHandler(async (req, res) => {
  const { projectId, taskId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  if (typeof taskId !== "string") {
    throw new ApiError(400, "Invalid task ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const taskObjectId = new mongoose.Types.ObjectId(taskId);

  // Delete all subtasks belonging to this task
  await Subtask.deleteMany({ task: taskObjectId });

  // Delete the task
  const deletedTask = await Task.deleteOne({
    _id: taskObjectId,
    project: projectObjectId,
  });

  if (deletedTask.deletedCount === 0) {
    throw new ApiError(404, "Task not found");
  }

  // Recalculate the parent project status based on its tasks
  await updateProjectStatus(projectObjectId);

  return res.status(200).json(new ApiResponse(200, "Task and subtasks deleted successfully"));
});

export { getAllTasks, createTask, getTask, updateTask, deleteTaskSubtasks };

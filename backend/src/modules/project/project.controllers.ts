import mongoose from "mongoose";
import ProjectMember from "../../models/projectMember.models.js";
import Project from "../../models/project.models.js";
import Task from "../../models/task.models.js";
import Note from "../../models/note.models.js";
import Subtask from "../../models/subtask.models.js";
import asyncHandler from "../../utils/asyncHandler.utils.js";
import ApiResponse from "../../utils/apiResponse.utils.js";
import ApiError from "../../utils/apiError.utils.js";
import { UserRolesEnum } from "@flowmind/shared";

const getAllProjects = asyncHandler(async (req, res) => {
  const user = req.user;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  const userObjectId = new mongoose.Types.ObjectId(user._id);

  const data = await ProjectMember.aggregate([
    // Step 1: Find all projects the current user is a member of
    {
      $match: { user: userObjectId },
    },
    // Step 2: Fetch the details of each project.
    // The "project" field in ProjectMember matches the "_id" field in Projects.
    {
      $lookup: {
        from: "projects",
        localField: "project",
        foreignField: "_id",
        as: "projectDetails", //Store matchind details in array
        pipeline: [
          // Step 3: Fetch all members belonging to each project.
          // The "_id" field in Projects matches the "project" field in ProjectMember.
          {
            $lookup: {
              from: "projectmembers",
              localField: "_id",
              foreignField: "project",
              as: "projectMembers",
            },
          },
          //Step4 :Add count of members
          {
            $addFields: { memberCount: { $size: "$projectMembers" } },
          },
        ],
      },
    },
    // Step 5: Convert the "projectDetails" array into a single object.
    {
      $unwind: "$projectDetails",
    },
    // Step 6: Select the required fields for the response.
    {
      $project: {
        role: 1,
        projectDetails: {
          _id: 1,
          name: 1,
          description: 1,
          createdBy: 1,
          createdAt: 1,
          updatedAt: 1,
          projectMembers: 1,
          memberCount: 1,
        },
      },
    },
  ]);

  if (data.length === 0) {
    return res.status(404).json(new ApiResponse(404, "Project not found or you are not a member"));
  }

  return res.status(200).json(new ApiResponse(200, "Projects fetched successfully", data));
});

const createProject = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const user = req.user;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  //Create Project
  const project = await Project.create({
    name: name,
    description: description,
    createdBy: user._id,
  });

  //User is set to Project Admin
  await ProjectMember.create({
    user: user._id,
    project: project._id,
    role: UserRolesEnum.PROJECT_ADMIN,
  });

  return res.status(201).json(new ApiResponse(201, "Project created successfully"));
});

const getProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const user = req.user;

  if (!user) {
    throw new ApiError(401, "Unauthorized access");
  }

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);
  const userObjectId = new mongoose.Types.ObjectId(user._id);

  const data = await ProjectMember.aggregate([
    {
      $match: {
        user: userObjectId,
        project: projectObjectId,
      },
    },
    {
      $lookup: {
        from: "projects",
        localField: "project",
        foreignField: "_id",
        as: "projectDetails",
      },
    },
    { $unwind: "$projectDetails" },
    {
      $project: {
        role: 1,
        user: 1,
        projectDetails: {
          _id: 1,
          name: 1,
          description: 1,
          createdBy: 1,
          createdAt: 1,
          updatedAt: 1,
        },
      },
    },
  ]);

  if (data.length === 0) {
    return res.status(404).json(new ApiResponse(404, "Project Id Invalid or you are not a member"));
  }

  return res.status(200).json(new ApiResponse(200, "Project fetched successfully", data));
});

const updateProject = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const { name, description } = req.body;

  const project = await Project.findById(projectId);

  if (!project) {
    throw new ApiError(404, "Project not found");
  }

  if (name) {
    project.name = name;
  }
  if (description) {
    project.description = description;
  }

  await project.save();

  return res.status(200).json(new ApiResponse(200, "Project updated successfully"));
});

const deleteProjectAndRelatedData = asyncHandler(async (req, res) => {
  const { projectId } = req.params;

  if (typeof projectId !== "string") {
    throw new ApiError(400, "Invalid project ID");
  }

  const projectObjectId = new mongoose.Types.ObjectId(projectId);

  const tasks = await Task.find({ project: projectObjectId }).select("_id").lean();

  const taskIds = tasks.map((task) => task._id);
  // Delete subtasks first
  await Subtask.deleteMany({ task: { $in: taskIds } });

  // Delete tasks
  await Task.deleteMany({ project: projectObjectId });

  // Delete notes
  await Note.deleteMany({ project: projectObjectId });

  // Delete project members
  await ProjectMember.deleteMany({ project: projectObjectId });

  // Delete project
  await Project.deleteOne({ _id: projectObjectId });

  return res.status(200).json(new ApiResponse(200, "Project and all associated data deleted successfully"));
});

export { getAllProjects, createProject, getProject, updateProject, deleteProjectAndRelatedData };
